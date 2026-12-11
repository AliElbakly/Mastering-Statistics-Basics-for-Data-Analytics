import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequestPost, onRequestOptions, onRequest } from '../functions/api/chat.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const MAX_BODY_BYTES = 32 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8'
};

const BLOCKED_SEGMENTS = new Set([
  '.git',
  '.github',
  '.agents',
  '.wrangler',
  'node_modules',
  'functions',
  'scripts'
]);

function loadEnvFile(filename) {
  const filePath = path.join(ROOT_DIR, filename);
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && !(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile('.dev.vars');
loadEnvFile('.env.local');
loadEnvFile('.env');

function resolveSafeStaticPath(urlPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const normalized = decoded === '/' ? '/index.html' : decoded;
  const segments = normalized.split('/').filter(Boolean);

  for (const seg of segments) {
    const lower = seg.toLowerCase();
    if (
      seg === '.' ||
      seg === '..' ||
      lower.startsWith('.env') ||
      lower.startsWith('.dev.vars') ||
      BLOCKED_SEGMENTS.has(lower)
    ) {
      return null;
    }
  }

  const resolved = path.resolve(ROOT_DIR, `.${normalized}`);
  if (!resolved.startsWith(ROOT_DIR + path.sep) && resolved !== ROOT_DIR) {
    return null;
  }

  const ext = path.extname(resolved).toLowerCase();
  if (!MIME_TYPES[ext]) {
    return null;
  }

  return resolved;
}

async function readRequestBodyBuffer(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > MAX_BODY_BYTES + 1024) {
      break;
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}

async function dispatchPagesFunction(req, res, reqUrl) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) {
      headers.set(key, value.join(', '));
    } else if (typeof value === 'string') {
      headers.set(key, value);
    }
  }
  if (!headers.has('x-forwarded-for') && req.socket?.remoteAddress) {
    headers.set('x-forwarded-for', req.socket.remoteAddress);
  }

  const method = (req.method || 'GET').toUpperCase();
  const bodyBuf = method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
    ? undefined
    : await readRequestBodyBuffer(req);

  const webRequest = new Request(reqUrl.toString(), {
    method,
    headers,
    body: bodyBuf
  });

  const context = {
    request: webRequest,
    env: process.env
  };

  let webResponse;
  if (method === 'POST') {
    webResponse = await onRequestPost(context);
  } else if (method === 'OPTIONS') {
    webResponse = await onRequestOptions(context);
  } else {
    webResponse = await onRequest(context);
  }

  res.statusCode = webResponse.status;
  webResponse.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  const arrayBuf = await webResponse.arrayBuffer();
  res.end(Buffer.from(arrayBuf));
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${HOST}:${PORT}`);

  if (reqUrl.pathname === '/api/chat') {
    try {
      await dispatchPagesFunction(req, res, reqUrl);
    } catch {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({
          error: 'Internal server error.',
          errorAr: 'حدث خطأ داخلي في الخادم.',
          code: 'INTERNAL_ERROR'
        }));
      }
    }
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveSafeStaticPath(reqUrl.pathname);
  if (!filePath || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME_TYPES[ext]);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  const hasKey = Boolean((process.env.GEMINI_API_KEY || '').trim());
  console.log(`Data Analytic Notes dev server running at http://${HOST}:${PORT}`);
  console.log(`Cloudflare Pages Function endpoint ready at http://${HOST}:${PORT}/api/chat`);
  console.log(`GEMINI_API_KEY loaded: ${hasKey ? 'YES' : 'NO (set GEMINI_API_KEY in .dev.vars or .env.local)'}`);
});
