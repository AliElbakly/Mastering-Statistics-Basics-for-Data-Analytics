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

To enable the AI Study Tutor locally, create a `.env.local` file in the project root (ignored by `.gitignore` and never committed):

```env
GEMINI_API_KEY=YOUR_API_KEY_HERE
```

Start the local server (serves the notes + `/api/chat`):

```bash
npm run dev
```

Then open `http://127.0.0.1:3000`.

## Deployment

- **GitHub Pages:** Serves the static notes automatically via `.github/workflows/pages.yml`.
- **Vercel (for the AI Tutor):** Import this repository into Vercel and add `GEMINI_API_KEY` in **Project Settings → Environment Variables**.

## Security

Automated checks run via GitHub Actions (`.github/workflows/security.yml`) using **npm audit**, **Gitleaks**, and **Semgrep**. You can also run local checks anytime:

```bash
npm run security:check
```
