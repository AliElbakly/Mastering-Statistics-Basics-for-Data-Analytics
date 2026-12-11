# Data Analytic Notes

A personal, bilingual (**Arabic / English**) self-learning notebook where I document what I study so I can organize my notes, practice, and review them easily later.

As I learn new topics across **Statistics**, **Microsoft Excel**, **SQL**, and **Data Cleaning**, I add them here in a clean, interactive format built for quick revision.

**Live Site (GitHub Pages):** https://alielbakly.github.io/My-Analytic-Notes/

---

## Preview

![Data Analytic Notes Preview](assets/screenshots/01-directory-arabic-dark.png)

---

## What's Inside

- **Personal Study Tracks:** Organized space for my notes in Statistics, Excel, SQL, and Data Cleaning.
- **Bilingual Support:** Instant switching between **Arabic (RTL)** and **English (LTR)**.
- **Reading Modes:** **Dark Studio** and **Warm Day Paper** themes for comfortable long review sessions.
- **Interactive Review:** Hands-on labs and short self-check quizzes to reinforce what I study.
- **AI Study Tutor:** A built-in assistant powered by Gemini (`/api/chat`) to help review concepts while studying.

---

## Run Locally

```bash
npm install
```

To enable the AI Study Tutor locally, copy `.dev.vars.example` to `.dev.vars` (ignored by `.gitignore` and never committed) and add your key:

```env
GEMINI_API_KEY=your_key_here
```

Start the local server (serves the notes + Cloudflare Pages Function `/api/chat`):

```bash
npm run dev
# Or run with Cloudflare Wrangler:
npx wrangler pages dev .
```

Then open `http://127.0.0.1:3000` (or the Wrangler URL).

## Deployment

- **Cloudflare Pages (Full Site + AI Tutor):** Connect this repository to Cloudflare Pages (Framework preset: `None`, Build command: empty, Build output directory: `/`) and add `GEMINI_API_KEY` in **Settings → Environment Variables**. Cloudflare automatically deploys `functions/api/chat.js` at `/api/chat`.
- **GitHub Pages (Static Notes Only):** Serves the static notes automatically via `.github/workflows/pages.yml`.

## Security

Automated checks run via GitHub Actions (`.github/workflows/security.yml`) using **npm audit**, **Gitleaks**, and **Semgrep**. You can also run local checks anytime:

```bash
npm run security:check
```
