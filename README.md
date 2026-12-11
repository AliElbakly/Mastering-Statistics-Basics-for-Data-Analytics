<div align="center">

# Data Analytics Notes — Interactive Bilingual Learning Platform
### منصة تعلم تحليل البيانات التفاعلية (الإحصاء • Excel • SQL • تنظيف البيانات)

**A self-contained, single-file interactive web learning platform for mastering Statistics for Data Analytics — redesigned with UI/UX Pro Max & Tailwind CSS, featuring a 4-track directory, 2 full interactive Statistics modules, live calculators, business case studies, instant Arabic (RTL) / English (LTR) mirroring, and WCAG AA dual themes.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0D9488?style=for-the-badge&logo=githubpages&logoColor=white)](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](Data_Analytics_Notes_Platform%20-%20Updated.html)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](#tech-stack--uiux-pro-max-design-system)
[![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=0F172A)](Data_Analytics_Notes_Platform%20-%20Updated.html)
[![Bilingual](https://img.shields.io/badge/Bilingual-AR_%28RTL%29_%E2%86%94_EN_%28LTR%29-2DD4BF?style=for-the-badge&logoColor=0F172A)](#bilingual-rtl--ltr-architecture)
[![Accessibility](https://img.shields.io/badge/Contrast-WCAG_AA_4.5%3A1%2B-2563EB?style=for-the-badge)](#accessibility--ux-engineering)

### [Open Live Interactive Platform on GitHub Pages →](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/)

[Live Demo](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/) •
[Visual Preview](#visual-preview) •
[Key Features](#key-features) •
[Curriculum & Modules](#curriculum--modules) •
[Quick Start](#quick-start--how-to-use) •
[Project Structure](#project-structure) •
[Tech Stack & Design System](#tech-stack--uiux-pro-max-design-system)

</div>

---

## Overview & Why This Platform?

**Data Analytics Notes** ([`Data_Analytics_Notes_Platform - Updated.html`](Data_Analytics_Notes_Platform%20-%20Updated.html)) is an interactive, bilingual study platform built for aspiring data analysts, students, and self-learners. Organized around a multi-track directory (**Statistics**, **Excel**, **SQL**, **Data Cleaning**), it currently ships **two complete, hands-on Statistics workspaces** covering Descriptive Statistics, Probability Distributions, and Statistical Estimation.

### Why an interactive platform instead of static notes?
- **Intuition, Real Math & Excel Together:** Every concept bridges plain-language intuition (everyday analogies), stacked mathematical notation ($\bar{x}$, $s^2$, $\sigma$, $CV$, $r$, $Z$, $SE$, $CI$), corporate business applications, and copy-ready **Microsoft Excel** formulas side by side.
- **Hands-On Simulators & Worked Worksheets:** Toggle **Low Spread** vs. **High Spread** datasets to see $(x_i - \bar{x})^2$, variance, standard deviation, and coefficient of variation ($CV$) recalculate live; drag sliders to compute **Z-Scores** with real-time outlier detection (`|Z| > 2`) and observe **Standard Error** shrink as sample size $n$ grows.
- **Full Arabic (RTL) & English (LTR) Symmetry:** One click mirrors the entire interface — including logical spiral notebook binding (`inset-inline-start`), directional SVG arrows (`.icon-dir`), typography (`Cairo` ↔ `Plus Jakarta Sans`), all calculators, business case tables, and graded exams without losing active state.
- **UI/UX Pro Max Craft:** Upgraded with Tailwind CSS, semantic design tokens, glassmorphic sticky navigation, custom inline SVG icons (zero raw UI emojis), and WCAG AA 4.5:1+ contrast across both **Dark Studio** and **Warm Day Paper** themes.

---

## Visual Preview

### 1. Multi-Track Directory & Dual Eye-Care Themes

| Dark Studio — Eye-Care Mode (Default Arabic RTL) | Warm Day Paper Mode (Light Theme, Arabic RTL) |
| :---: | :---: |
| ![Dark Studio Arabic RTL Track Directory with 4-track glassmorphic navbar, bento hero, live module counters, and Statistics module cards with SVG chart covers](assets/screenshots/01-directory-arabic-dark.png) | ![Warm Day Paper Mode light theme in Arabic RTL showing warm parchment canvas, crisp white cards, accessible teal accents, and dark SVG chart cover stages](assets/screenshots/02-day-paper-mode.png) |
| *Default Dark Studio canvas (`#0B131B`) with glassmorphic 4-track navbar, bento hero, live module status counters (`2` interactive ready / `3` total), and Statistics cards (`Module 01`, `Module 02`, upcoming `Module 03`).* | *One-click `Warm Paper` toggle (`body.day-paper-mode`) shifts to a warm parchment canvas (`#F3EEE2`), crisp `#FFFFFF` cards, WCAG-AA `#0F766E` teal accents, and high-contrast `#0F1B26` SVG chart stages.* |

### 2. Full Bilingual Support (Arabic RTL ↔ English LTR)

![English LTR Track Directory in Dark Studio theme showing full RTL-to-LTR layout mirroring, Plus Jakarta Sans typography, and English module descriptions](assets/screenshots/03-directory-english-ltr.png)
*Clicking `English` switches `<html lang="en" dir="ltr">`, swaps typography from `Cairo` to `Plus Jakarta Sans`, mirrors directional icons and logical spiral bindings, and translates every directory card, workspace lesson, simulator, case table, and exam.*

### 3. Interactive Module Workspaces & Graded Exams

#### Module 01 — Dispersion, CV & Correlation Lab (Arabic RTL, High Spread Mode)
![Module 01 Workspace section M01 03 in Arabic RTL showing the interactive Variance, Standard Deviation, and CV calculation table in High Spread mode alongside stacked Correlation formula and Excel pills](assets/screenshots/04-m1-dispersion-lab.png)
*Worked squared-deviation table toggled to `High Spread` (`[2, 5, 10, 15, 18]` → `s² = 44.50 | s = 6.67 | CV = 66.7%`), paired with stacked Correlation notation (`r = sxy / (sx · sy)`), `=COVARIANCE.S() | =CORREL()` Excel pills, and RTL right-bound spiral notebook styling.*

#### Module 02 — Interactive Z-Score Standardization Calculator (English LTR)
![Module 02 Workspace section M02 02 in English LTR showing the live Interactive Z-Score Calculator with sliders at x=94, mu=70, sigma=10 triggering an outlier alert Z=+2.40 alongside stacked standardization formula and Excel pill](assets/screenshots/05-m2-zscore-calculator.png)
*Real-time sliders for `Value (x)`, `Mean (μ)`, and `Std Dev (σ)` dynamically compute `Z = +2.40` and highlight unusual/outlier values (`|Z| > 2`), paired with simple intuition, corporate sales benchmarking, `=STANDARDIZE(...)`, and the CLT / Standard Error simulator below.*

#### Module 02 — 6-Question Interactive Exam (Graded State, English LTR)
![Module 02 6-Question Interactive Exam in English LTR graded state displaying icon plus color feedback for incorrect and correct answers with explanations and a 5 out of 6 score banner](assets/screenshots/06-m2-interactive-exam-graded.png)
*Each module ends with a 6-question bilingual applied exam featuring live progress counting, color + SVG icon feedback (`color-not-only`), per-question explanations, `Grade Exam` / `Retry Exam` controls, and a final score banner (`5 / 6`).*

---

## Key Features

### Multi-Track Directory & Workspace Navigation
- **4 Learning Tracks in Glassmorphic Sticky Navbar:** Switch seamlessly between **Statistics** (2 full interactive modules + 1 upcoming), **Excel** (2 upcoming modules), **SQL** (2 upcoming modules), and **Data Cleaning** (1 upcoming module).
- **Live Track Counters & SVG Module Covers:** The bento hero header dynamically summarizes ready vs. total modules per track, and each module card displays a custom inline SVG cover chart plus an `Interactive` or `Upcoming` status badge.
- **Dedicated Module Workspaces:** Clicking an active module card opens its full workspace with a sticky return bar (`Back to Modules Directory`), formula cheat sheet, quick-jump section chips, interactive labs, real business case table, and module exam.

### Bilingual RTL / LTR Architecture
- **Instant Language Toggle (`English` / `العربية`):** Updates `document.documentElement.lang` and `dir`, switches primary font (`Cairo` ↔ `Plus Jakarta Sans`), translates all `[data-i18n]` elements, and re-renders every active directory card, tree, table, simulator, case study, and exam while preserving user selections and graded scores.
- **Logical CSS Mirroring:** Spiral binding rings (`inset-inline-start`), callout accent borders (`border-inline-start`), and directional SVG arrows (`.icon-dir` with `scaleX(-1)` in RTL) mirror cleanly between Arabic and English.
- **Bidirectional-Safe Math & Code:** Stacked fractions (`.eq-block`, `.frac`, `.sqrt`), monospace numbers (`tabular-nums`), and Excel formula pills stay cleanly isolated left-to-right (`unicode-bidi: isolate`) inside RTL text.

### Hands-On Interactive Components
1. **9-Node Data Types & Measurement Levels Tree (Module 01):** Clickable hierarchy spanning `Root` → `Categorical/Qualitative` (`Nominal`, `Ordinal`) and `Numerical/Quantitative` (`Discrete`, `Continuous`, `Interval`, `Ratio`), revealing definitions, corporate examples, and Excel formulas.
2. **Interactive Dispersion & CV Worksheet (Module 01):** Switch between **Low Spread** (`[8, 9, 10, 11, 12]` → $s^2 = 2.50$, $s = 1.58$, $CV = 15.8\%$) and **High Spread** (`[2, 5, 10, 15, 18]` → $s^2 = 44.50$, $s = 6.67$, $CV = 66.7\%$) to inspect every row of $x_i$, $\bar{x}$, $(x_i - \bar{x})$, and $(x_i - \bar{x})^2$.
3. **Interactive Probability Distributions Tree (Module 02):** Explore **Normal / Gaussian** (`=NORM.DIST`), **Binomial** (`=BINOM.DIST`), and **Discrete Uniform** (`=RANDBETWEEN(1, 6)`) with custom SVG chart cards, intuitive explanations, and business applications.
4. **Live Z-Score Standardization Calculator (Module 02):** Interactive range sliders for $x$ (`40–160`), $\mu$ (`60–140`), and $\sigma$ (`5–30`) calculating $Z = (x - \mu)/\sigma$ in real time with automatic outlier highlighting when $|Z| > 2$.
5. **Interactive Standard Error Simulator (Module 02):** Drag sample size $n$ (`4–400`, step `4`, fixed $s = 20$) to see $SE = s / \sqrt{n}$ decrease as sample size increases.
6. **Two Real Business Case Studies & Two 6-Question Graded Exams:** **NileConnect Telecom** case + 6-question exam in Module 01, and **Delivery & Conversion** case + 6-question exam in Module 02.

---

## Curriculum & Modules

### Platform Roadmap & Content Tree

```text
Data Analytics Notes Platform
├── Track 01: Statistics for Data Analytics (2 Interactive Ready / 3 Total)
│   ├── Module 01: Basics of Descriptive Statistics [Interactive]
│   │   ├── Formula Sheet: Mean/Median, Interval Width, Variance/Std Dev/CV, Covariance & Correlation
│   │   ├── M01 • 01: Population (N, μ, σ) vs. Sample (n, x̄, s) & 9-Node Data Types Tree
│   │   │   ├── Categorical / Qualitative: Nominal (=COUNTIF), Ordinal (=MEDIAN)
│   │   │   └── Numerical / Quantitative: Discrete (=SUM, =COUNT), Continuous (=AVERAGE, =STDEV.S),
│   │   │       Interval (Arbitrary Zero), Ratio (True Zero, CV)
│   │   ├── M01 • 02: Frequency Tables & Visual Charts
│   │   │   └── Pie Chart • Bar Chart • Pareto Diagram (80/20) • Histogram (W = (L − S)/k, =FREQUENCY) • Crosstable & Scatter
│   │   ├── M01 • 03: Center, Dispersion (CV), Covariance & Correlation
│   │   │   └── Worked Low/High Spread Table (s², s, CV) • r = sxy / (sx · sy) (=COVARIANCE.S, =CORREL)
│   │   └── M01 • CASE & EXAM: NileConnect Telecom Case Study + 6-Question Applied Exam
│   ├── Module 02: Probability Distributions & Estimation [Interactive]
│   │   ├── Formula Sheet: Standardization (Z), Standard Error (SE), Confidence Interval (CI), Binomial
│   │   ├── M02 • 01: Probability Distributions Tree
│   │   │   └── Normal N(μ, σ²) (=NORM.DIST) • Binomial (=BINOM.DIST) • Discrete Uniform (=RANDBETWEEN)
│   │   ├── M02 • 02: Standardization & Live Z-Score Calculator
│   │   │   └── N(μ, σ²) → N(0, 1), Z = (x − μ)/σ, Outlier Detection (|Z| > 2), =STANDARDIZE()
│   │   ├── M02 • 03: Central Limit Theorem (CLT), Standard Error (SE) & Estimation
│   │   │   └── CLT (n ≥ 30) • Live SE Slider (s/√n) • Point vs. 95% CI (=CONFIDENCE.NORM) • Unbiased & Efficient Estimators
│   │   └── M02 • CASE & EXAM: Delivery & Conversion Case Study + 6-Question Applied Exam
│   └── Module 03: Hypothesis Testing & A/B Tests [Upcoming]
│       └── H0 vs. H1, p-values, and t-tests for business experimentation
├── Track 02: Microsoft Excel [Upcoming]
│   ├── Module 01: Lookup & Conditional Formulas (XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, AVERAGEIFS)
│   └── Module 02: Pivot Tables & Interactive Slicers
├── Track 03: SQL Databases [Upcoming]
│   ├── Module 01: SELECT, WHERE, GROUP BY & HAVING
│   └── Module 02: JOINS, CTEs & Window Functions
└── Track 04: Data Cleaning [Upcoming]
    └── Module 01: Missing Values, Duplicates & Outliers (Power Query, Z-Score, IQR)
```

### Formula & Excel Quick Reference

| Module | Concept | Math Formula | Excel Function |
| :--- | :--- | :--- | :--- |
| **M01** | **Mean & Median** | $\bar{x} = \frac{\Sigma x_i}{n}$, $\text{Rank} = \frac{n + 1}{2}$ | `=AVERAGE()` \| `=MEDIAN()` |
| **M01** | **Class Width & Rel. Frequency** | $W = \frac{L - S}{k}$, $\text{Rel Freq} = \frac{f}{\Sigma f}$ | `=FREQUENCY(data, bins)` |
| **M01** | **Sample Variance, Std Dev & CV** | $s^2 = \frac{\Sigma(x_i - \bar{x})^2}{n - 1}$, $s = \sqrt{s^2}$, $CV = \frac{s}{\bar{x}}$ | `=STDEV.S() / =AVERAGE()` |
| **M01** | **Covariance & Correlation** | $s_{xy} = \frac{\Sigma(x_i - \bar{x})(y_i - \bar{y})}{n - 1}$, $r = \frac{s_{xy}}{s_x \cdot s_y}$ | `=COVARIANCE.S()` \| `=CORREL()` |
| **M02** | **Normal Distribution** | $N(\mu, \sigma^2)$ | `=NORM.DIST(x, mean, std, TRUE)` |
| **M02** | **Binomial & Discrete Uniform** | $P(X=k) = C(n,k)\,p^k(1-p)^{n-k}$ | `=BINOM.DIST(k, n, p, FALSE)` \| `=RANDBETWEEN(1, 6)` |
| **M02** | **Standardization (Z-Score)** | $Z = \frac{x - \mu}{\sigma}$ ($N(\mu, \sigma^2) \rightarrow N(0, 1)$) | `=STANDARDIZE(x, mean, std)` |
| **M02** | **Standard Error (SE)** | $SE = \frac{\sigma}{\sqrt{n}}$ or $\frac{s}{\sqrt{n}}$ | `=STDEV.S(range)/SQRT(n)` |
| **M02** | **Confidence Interval (CI)** | $CI = \bar{x} \pm Z \cdot \frac{s}{\sqrt{n}}$ | `=CONFIDENCE.NORM(0.05, s, n)` |

---

## Quick Start / How to Use

No build tools, bundlers, package managers, or backend servers are required.

### Option 1: Launch the Live Demo (Instant)
Open the hosted interactive platform directly in your browser — no download needed:

**[https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/)**

### Option 2: Clone & Open Locally
```bash
git clone https://github.com/AliElbakly/Mastering-Statistics-Basics-for-Data-Analytics.git
cd Mastering-Statistics-Basics-for-Data-Analytics
```

- **Open directly:** Double-click [`Data_Analytics_Notes_Platform - Updated.html`](Data_Analytics_Notes_Platform%20-%20Updated.html) (or [`index.html`](index.html), which redirects straight to the platform) in Chrome, Edge, Firefox, or Safari.
- **Or serve over `localhost`:**

```bash
# Using Python 3
python -m http.server 8000
# Then visit: http://localhost:8000/

# Or using Node.js
npx serve .
```

Use the top navigation bar to switch tracks (**Statistics**, **Excel**, **SQL**, **Data Cleaning**), toggle **English / العربية**, and switch between **Eye-Care Mode** and **Warm Paper**.

### Option 3: GitHub Pages Deployment (Pre-Configured)
This repository is configured for automated static hosting via **GitHub Actions**:
- [`index.html`](index.html) provides an instant, accessible redirect (`meta refresh`, canonical link, and `window.location.replace`) to `./Data_Analytics_Notes_Platform%20-%20Updated.html`, styled to match the UI/UX Pro Max Dark Studio and Warm Day Paper themes.
- [`.nojekyll`](.nojekyll) disables Jekyll processing so all HTML and screenshot assets are served cleanly.
- [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys automatically on every push to `main` (or manual `workflow_dispatch`) using official GitHub Pages Actions (`actions/checkout@v4`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`).
- In **Settings → Pages**, set **Source** to **GitHub Actions** to publish live at `https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/`.

---

## Project Structure

```text
Mastering-Statistics-Basics-for-Data-Analytics/
├── .github/
│   └── workflows/
│       └── pages.yml                               # Automated GitHub Pages deployment workflow
├── .gitignore                                      # Git ignore rules for local/OS/temp files
├── .nojekyll                                       # Disables Jekyll processing on GitHub Pages
├── index.html                                      # Styled instant redirect to Data_Analytics_Notes_Platform - Updated.html
├── Data_Analytics_Notes_Platform - Updated.html    # Single-file interactive bilingual platform (2,623 lines)
├── README.md                                       # Project documentation & visual showcase (this file)
└── assets/
    └── screenshots/
        ├── 01-directory-arabic-dark.png            # Dark Studio Track Directory (Arabic RTL)
        ├── 02-day-paper-mode.png                   # Warm Day Paper light theme (Arabic RTL)
        ├── 03-directory-english-ltr.png            # English LTR Track Directory (Dark Studio)
        ├── 04-m1-dispersion-lab.png                # Module 01 Dispersion, CV & Correlation Lab (High Spread, Arabic RTL)
        ├── 05-m2-zscore-calculator.png             # Module 02 Live Z-Score Calculator (English LTR)
        └── 06-m2-interactive-exam-graded.png       # Module 02 Graded 6-Question Exam (5/6 score banner)
```

---

## Tech Stack & UI/UX Pro Max Design System

### Core Architecture

| Layer | Implementation Details |
| :--- | :--- |
| **Markup** | Semantic **HTML5** with dynamic `lang="ar"/"en"`, `dir="rtl"/"ltr"`, skip link, and ARIA landmarks/live regions |
| **Styling** | **Tailwind CSS CDN** + inline `tailwind.config` mapped to semantic CSS custom properties (`:root` + `body.day-paper-mode`), plus companion CSS for stacked math fractions (`.eq-block`, `.frac`, `.sqrt`), logical spiral binding, and custom range sliders |
| **Design Direction** | **UI/UX Pro Max** `inclusive-design` (Full RTL) + `bento-grid-showcase` / `data-dense-dashboard` across responsive `375px–1440px` layouts (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3` and 12-column workspace hero splits) |
| **Interactivity** | **Vanilla JavaScript (ES6+)** — zero external JS dependencies; manages track directory, module workspaces, bilingual i18n dictionary, 9-node data tree, dispersion/CV calculator, distribution tree, Z-Score & SE sliders, business case tables, and dual exam engines |
| **Iconography & Charts** | Uniform **Inline SVG** icons (`aria-hidden="true"`, directional `.icon-dir` auto-mirroring) + custom inline SVG chart covers and distribution illustrations (zero raw UI emojis) |
| **Typography** | [`Cairo`](https://fonts.google.com/specimen/Cairo) (`400–900`, Arabic RTL UI), [`Plus Jakarta Sans`](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (`400–800`, English LTR UI), and [`IBM Plex Mono`](https://fonts.google.com/specimen/IBM+Plex+Mono) (`500–700`, `tabular-nums` for equations, Excel pills, tables & KPIs) |

### Dual Theme Color Tokens (WCAG AA 4.5:1+ Verified)

| Role | Dark Studio (Default) | Warm Day Paper (`body.day-paper-mode`) |
| :--- | :--- | :--- |
| **Canvas Background** | `#0B131B` | `#F3EEE2` |
| **Sticky Glass Navbar** | `rgba(11, 19, 27, 0.90)` (`blur 14px`) | `rgba(243, 238, 226, 0.92)` (`blur 14px`) |
| **Card Surface / Hover** | `#13202C` / `#1A2B3B` | `#FFFFFF` / `#FFFDF8` |
| **SVG Chart Cover Stage** | `#0D1722` | `#0F1B26` |
| **Text (Primary / Secondary / Muted)** | `#F8FAFC` / `#CBD5E1` / `#94A3B8` | `#0F172A` / `#334155` / `#475569` |
| **Brand Teal & CTA** | `#0D9488` / CTA `#2DD4BF` (Ink `#0F172A`) | `#0F766E` / CTA `#0F766E` (Ink `#FFFFFF`) |
| **Semantic Accents** | Blue `#2563EB` • Amber `#D97706` • Violet `#7C3AED` • Success `#059669` • Danger `#DC2626` | Blue `#2563EB` • Amber `#D97706` • Violet `#7C3AED` • Success `#059669` • Danger `#DC2626` |
| **Spiral Notebook Paper** | `#FAF7F0` (Ink `#0F172A`, Dot `#DCD3BE`, Sheet `#FFFFFF`) | `#FAF7F0` (Ink `#0F172A`, Dot `#DCD3BE`, Sheet `#FFFFFF`) |

### Accessibility & UX Engineering
- **Keyboard Navigation & Focus Visibility:** Skip-to-main-content link (`.skip-link`), high-contrast 3px `:focus-visible` ring (`--focus-ring`), and `scroll-margin-top: 88px` so anchored sections are never obscured by the sticky navbar.
- **Reduced Motion Support:** `@media (prefers-reduced-motion: reduce)` disables CSS transitions/animations and switches programmatic scrolling to `auto`.
- **Semantic Interactive Controls:** Module cards, data tree nodes, and distribution cards use native `<button type="button">` with `aria-pressed` states; range sliders use explicit `<label for>`; live feedback banners use `aria-live="polite"`; graded exam items pair SVG icons with color (`color-not-only`).

---

<div align="center">

**Data Analytics Notes** • *Statistics • Excel • SQL • Data Cleaning*

</div>
