import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

let issues = 0;
let warnings = 0;

function pass(msg) {
  console.log(`[PASS] ${msg}`);
}
function warn(msg) {
  warnings += 1;
  console.log(`[WARN] ${msg}`);
}
function fail(msg) {
  issues += 1;
  console.error(`[FAIL] ${msg}`);
}

function runGit(args) {
  return execFileSync('git', args, { cwd: ROOT_DIR, encoding: 'utf8' }).trim();
}

console.log('=== 1. Git Secret & .env / .dev.vars Protection Check ===');
try {
  const trackedSecrets = runGit(['ls-files', '.env*', '.dev.vars', '.dev.vars.local']);
  if (trackedSecrets) {
    fail(`Environment secret file is tracked by Git: ${trackedSecrets}`);
  } else {
    pass('No .env* or .dev.vars secret files are tracked by Git.');
  }

  for (const secretFile of ['.env', '.env.local', '.dev.vars']) {
    try {
      runGit(['check-ignore', secretFile]);
      pass(`${secretFile} is properly ignored by .gitignore.`);
    } catch {
      fail(`${secretFile} is NOT ignored by .gitignore!`);
    }
  }
} catch (err) {
  warn(`Could not run git ignore/ls-files check: ${err.message}`);
}

console.log('\n=== 2. Secret Pattern Scan (Tracked Files & Working Tree) ===');
const SECRET_PATTERNS = [
  { name: 'Google AI Studio API Key', regex: /AIza[0-9A-Za-z\-_]{30,}/g },
  { name: 'Google Vertex/Cloud AQ API Key', regex: /AQ\.Ab8[0-9A-Za-z\-_.]{15,}/g },
  { name: 'OpenAI Key', regex: /sk-[A-Za-z0-9]{20,}/g },
  { name: 'GitHub PAT', regex: /gh[pousr]_[A-Za-z0-9]{20,}/g },
  { name: 'Private Key Block', regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g }
];

const SCAN_EXTENSIONS = new Set(['.html', '.js', '.mjs', '.cjs', '.json', '.yml', '.yaml', '.md', '.css']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'assets']);

function walkFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.env')) continue;
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walkFiles(path.join(dir, entry.name), acc);
    } else if (SCAN_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      acc.push(path.join(dir, entry.name));
    }
  }
  return acc;
}

const filesToScan = walkFiles(ROOT_DIR);
let secretHits = 0;

for (const filePath of filesToScan) {
  const rel = path.relative(ROOT_DIR, filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  for (const { name, regex } of SECRET_PATTERNS) {
    regex.lastIndex = 0;
    if (regex.test(content)) {
      fail(`Potential ${name} found in ${rel}`);
      secretHits += 1;
    }
  }
}
if (secretHits === 0) {
  pass(`Scanned ${filesToScan.length} project files — 0 exposed secrets found.`);
}

console.log('\n=== 3. Static Code Security Hygiene Check ===');
const CODE_ANTI_PATTERNS = [
  { name: 'Dynamic eval()', regex: /\beval\s*\(/ },
  { name: 'Dynamic new Function()', regex: /\bnew\s+Function\s*\(/ },
  { name: 'document.write()', regex: /\bdocument\.write\s*\(/ },
  { name: 'Unsafe KaTeX trust: true', regex: /\btrust\s*:\s*true\b/ },
  { name: 'Wildcard CORS header', regex: /Access-Control-Allow-Origin['"]?\s*,\s*['"]\*['"]/ }
];

let codeHits = 0;
for (const filePath of filesToScan) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.html', '.js', '.mjs', '.cjs'].includes(ext)) continue;
  const rel = path.relative(ROOT_DIR, filePath);
  if (rel === path.join('scripts', 'security-check.mjs')) continue;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const { name, regex } of CODE_ANTI_PATTERNS) {
    if (regex.test(content)) {
      fail(`Insecure pattern (${name}) found in ${rel}`);
      codeHits += 1;
    }
  }
}
if (codeHits === 0) {
  pass('Static code hygiene checks passed (no eval, document.write, wildcard CORS, or unsafe KaTeX trust).');
}

console.log('\n=== 4. Optional Local CLI Scanners (gitleaks / semgrep) ===');
function tryOptionalCli(cmd, args, installHint) {
  const res = spawnSync(cmd, args, { cwd: ROOT_DIR, stdio: 'inherit', shell: false });
  if (res.error && res.error.code === 'ENOENT') {
    warn(`${cmd} is not installed locally (runs automatically in GitHub Actions). Install hint: ${installHint}`);
    return;
  }
  if (res.status !== 0) {
    fail(`${cmd} reported findings (exit code ${res.status}).`);
  } else {
    pass(`${cmd} completed with 0 findings.`);
  }
}

tryOptionalCli('gitleaks', ['detect', '--source', '.', '--no-banner'], 'winget install Gitleaks.Gitleaks');
tryOptionalCli('semgrep', ['scan', '--config', 'auto', '--exclude', 'node_modules', '--exclude', 'assets'], 'pip install semgrep');

console.log(`\n=== Security Summary: ${issues} error(s), ${warnings} warning(s) ===`);
process.exit(issues > 0 ? 1 : 0);
