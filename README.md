<div align="center">

# 📊 Data Analytics Notes — Interactive Bilingual Study Notebook
### ملخصات تحليل البيانات التفاعلية (الرياضيات ومعادلات Excel)

**A single-file, zero-dependency interactive web notebook for mastering the foundations of Statistics for Data Analytics — with instant Arabic (RTL) / English (LTR) switching, dual eye-care themes, live calculation labs, and ready-to-use Excel formulas.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-10B981?style=for-the-badge&logo=githubpages&logoColor=white)](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](Data_Analytics_Notes_Bilingual.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](Data_Analytics_Notes_Bilingual.html)
[![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827)](Data_Analytics_Notes_Bilingual.html)
[![Bilingual](https://img.shields.io/badge/Bilingual-AR_%28RTL%29_%E2%86%94_EN_%28LTR%29-45B8A1?style=for-the-badge)](#-bilingual-rtl--ltr-engine)
[![Single File](https://img.shields.io/badge/Architecture-Single_File_%7C_Zero_Deps-2563EB?style=for-the-badge)](#-tech-stack--design-highlights)
[![Themes](https://img.shields.io/badge/Themes-Dark_Slate_%26_Warm_Paper-EAB308?style=for-the-badge)](#-visual-preview)

### 🌐 [Open Live Interactive Notebook on GitHub Pages →](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/)

[Live Demo](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/) •
[Visual Preview](#-visual-preview) •
[Key Features](#-key-features) •
[Topics Covered](#-topics-covered) •
[Quick Start](#-quick-start--how-to-use) •
[Project Structure](#-project-structure) •
[Tech Stack](#-tech-stack--design-highlights)

</div>

---

## 🎯 Overview & Why This Project?

**Data Analytics Notes** (`Data_Analytics_Notes_Bilingual.html`) is a self-contained interactive study guide covering **Module 01: Basics of Statistics** for aspiring data analysts, students, and self-learners.

### Why build an interactive notebook instead of static notes?
- **Visual Intuition Meets Real Math:** Beginners often struggle to connect textbook notation ($\Sigma$, $\bar{x}$, $s^2$, $\sigma$, $r$) with practical spreadsheet work. Every topic pairs plain-language intuition, worked step-by-step arithmetic, and copy-ready **Microsoft Excel** formulas side by side.
- **Hands-On Statistical Labs:** Instead of reading that "outliers pull the mean," you click **Add Extreme Outlier** and watch the mean jump from `6.0` to `14.0` while the median holds steady at `6.0` — or toggle between tightly clustered and widely spread datasets to see $(x - \bar{x})^2$, variance, and standard deviation recalculate live.
- **Native Arabic & English Bilingual Experience:** Many Arabic-speaking data learners study concepts in Arabic while working with English terminology and Excel formulas. A single click mirrors the entire layout between **Arabic (RTL)** and **English (LTR)** — including all interactive widgets, SVG labels, and exam explanations.
- **Calm, Distraction-Free Reading:** Inspired by physical spiral-bound dot-grid notebooks, the interface pairs warm cream paper cards (`#F6F2E6`) with your choice of **Dark Slate Eye-Care Mode** or **Warm Day Paper Mode** to reduce eye fatigue during long study sessions.

---

## 📸 Visual Preview

### 1. Hero, Quick Cheat Sheet & Dual Themes

| Dark Slate — Eye-Care Mode (Default Arabic RTL) | Warm Day Paper Mode (Light Theme, Arabic RTL) |
| :---: | :---: |
| ![Dark Slate Eye-Care Mode hero in Arabic RTL with live search, spiral Formula and Excel Cheat Sheet, and 6 topic cards](assets/screenshots/01-hero-arabic-dark.png) | ![Warm Day Paper Mode light theme in Arabic RTL showing cream canvas, spiral Formula Cheat Sheet, and topic cards](assets/screenshots/02-day-paper-mode.png) |
| *Default calm dark slate canvas (`#18232C`) with sticky navigation, live concept/formula search, quick-jump chips, spiral Formula & Excel Cheat Sheet, and 6 topic cards.* | *One-click `☀️ Warm Paper` toggle (`body.day-paper-mode`) transitions the surrounding workspace to a soft warm parchment palette (`#EAE4D3`) for daylight reading.* |

### 2. Full Bilingual Support (Arabic RTL ↔ English LTR)

![Full English LTR bilingual view in Dark Slate Eye-Care Mode showing mirrored hero layout, Plus Jakarta Sans typography, and English Formula Cheat Sheet](assets/screenshots/03-english-ltr-view.png)
*Clicking `🌐 English` switches `<html lang="en" dir="ltr">`, swaps typography from `Cairo` to `Plus Jakarta Sans`, mirrors the grid layout, and translates every heading, label, formula card, and interactive widget.*

### 3. Interactive Study Labs & Graded Exam

#### Topic 01 — Interactive Data Types Tree
![Topic 01 Interactive Data Types Tree spiral notebook card in Arabic RTL with Continuous data selected and Excel formulas highlighted](assets/screenshots/04-interactive-data-tree.png)
*Click the root node (`Data`), either main branch (`Qualitative` / `Quantitative`), or any of the four leaf types (`Nominal`, `Ordinal`, `Discrete`, `Continuous`) to reveal real-world examples and matching Excel functions (`=AVERAGE(D2:D50) | =STDEV.S(D2:D50)`).*

#### Topic 02 — Live Central Tendency Calculation Lab (Outlier Mode)
![Topic 02 Live Central Tendency Calculation Lab in English LTR with Add Extreme Outlier active showing highlighted sorted chips and Mean 14.0 vs Median 6.0](assets/screenshots/05-central-tendency-lab.png)
*Switch between **Odd Count (`n = 5`)**, **Even Count (`n = 6`)**, and **Add Extreme Outlier (`[4, 4, 6, 7, 49]`)**. Middle values are highlighted in teal (`6`), extreme outliers in coral (`49`), and each card displays live step-by-step arithmetic plus its Excel formula (`=AVERAGE`, `=MEDIAN`, `=MODE.SNGL`).*

#### Topic 06 — Comprehensive 10-Question Interactive Exam (Graded State)
![Topic 06 Comprehensive 10-Question Interactive Exam in English LTR graded state showing per-question feedback explanations and 9 out of 10 score banner](assets/screenshots/06-interactive-exam-graded.png)
*Includes a live progress counter, instant color-coded grading (green/red) with tailored explanations for every question, a tiered performance score banner (`9 / 10`), and a one-click reset button.*

---

## ✨ Key Features

### 🌐 Bilingual RTL / LTR Engine
- **Instant Toggle (`🌐 English` / `العربية`):** Dynamically updates `document.documentElement.lang` and `dir` (`rtl` ↔ `ltr`), switches font families (`Cairo` ↔ `Plus Jakarta Sans`), translates all `[data-i18n]` elements and search placeholders, and re-renders active interactive labs without losing your selected dataset or exam answers.
- **Bidirectional-Safe Formulas:** Mathematical expressions and Excel functions stay cleanly formatted in left-to-right monospace (`.mono`, `.math-pill`, `.excel-pill`) even inside Arabic RTL paragraphs.

### 🎨 Dual Eye-Care Themes & Spiral Notebook UI
- **Eye-Care Dark Slate (Default):** Deep slate navbar (`#111A21`) and slate canvas (`#18232C`) with subtle translucent borders and teal-mint (`#45B8A1`) accents.
- **Warm Day Paper Mode (`☀️ Warm Paper`):** Toggles `body.day-paper-mode` to a warm beige parchment canvas (`#EAE4D3`) and soft ivory cards (`#F6F2E6`).
- **Spiral-Bound Dot-Grid Cards:** Every chapter sits inside a cream paper card (`#F6F2E6`) styled with CSS-drawn spiral binder rings and an `18px × 18px` radial dot grid.

### 🔍 Live Concept & Formula Search + Quick Navigation
- **Instant Filtering:** Type any Arabic or English concept, Greek symbol, or Excel function (e.g., `STDEV.S`, `VAR.P`, `Median`, `Sigma`, `CORREL`) into the hero search bar to filter `.searchable-block` chapters in real time.
- **Multi-Entry Navigation:** Sticky top navbar, quick-jump hero topic chips, and a responsive 6-card **Browse by Topic** grid with smooth scrolling.

### 🧪 Five Hands-On Interactive Components
1. **Clickable Data Types Tree (Topic 01):** Explore 7 clickable nodes (`Data` → `Qualitative`/`Quantitative` → `Nominal`, `Ordinal`, `Discrete`, `Continuous`) with dynamic callout details and Excel formula suggestions.
2. **Central Tendency Calculation Lab (Topic 02):** Compare Odd (`[4, 4, 6, 7, 9]`), Even (`[4, 4, 6, 8, 9, 11]`), and Outlier (`[4, 4, 6, 7, 49]`) datasets with sorted chip highlights and step-by-step Mean, Median (both odd & even rules), and Mode breakdowns.
3. **Worked Dispersion & Variance Table (Topic 03):** Toggle between **Tightly Clustered** (`[8, 9, 10, 11, 12]`, $s^2 = 2.50$, $s = 1.58$, Range = `4`) and **Widely Spread** (`[2, 5, 10, 15, 18]`, $s^2 = 44.50$, $s = 6.67$, Range = `16`) to inspect every row of $x$, $\bar{x}$, $(x - \bar{x})$, and $(x - \bar{x})^2$, complete with Bessel's correction ($n - 1$ vs. $N$) explanation.
4. **Dynamic SVG Skewness Visualizer (Topic 04):** Toggle **Symmetric (Normal)**, **Right-Skewed (Positive)**, and **Left-Skewed (Negative)** distribution curves rendered via inline SVG with animated Mean and Median marker lines and `=SKEW()` interpretation.
5. **10-Question Bilingual Exam (Topic 06):** Tests even-$n$ median calculation, uppercase $\Sigma$ vs. lowercase $\sigma$, variance-to-standard-deviation conversion, `.S` vs. `.P` Excel functions, unit interpretation, data classification, zero spread ($s = 0$), `=CORREL()`, `=SKEW()`, and degrees of freedom ($n - 1$ vs. $N$).

---

## 📚 Topics Covered

### Curriculum Tree

```text
📊 Data Analytics Notes — Basics of Statistics (01)
├── 📌 Hero Quick Cheat Sheet
│   └── Mean (x̄ = Σx / n) • Median (Rank = (n+1)/2) • Variance (s²) • Std Dev (s = √s²)
├── 🌳 Topic 01: Data Types Tree (شجرة أنواع البيانات)
│   ├── Qualitative / الوصفية (=COUNTIF)
│   │   ├── Nominal / اسمية (Labels without order — City, Blood Type, Color)
│   │   └── Ordinal / ترتيبية (Ranked order — Ratings, Education Level • =MEDIAN)
│   └── Quantitative / الرقمية (=AVERAGE, =STDEV.S)
│       ├── Discrete / منفصلة (Countable integers — Customers, Units Sold • =SUM, =COUNT)
│       └── Continuous / متصلة (Measured decimals — Height, Weight, Temp • =AVERAGE, =STDEV.S)
├── 🧮 Topic 02: Measures of Central Tendency (مقاييس النزعة المركزية)
│   ├── Arithmetic Mean & Summation Symbol (Σ) • =AVERAGE()
│   ├── Median — Odd Count (n+1)/2 & Even Count Mid-Pair Average • =MEDIAN()
│   ├── Mode — Highest Frequency & #N/A case • =MODE.SNGL()
│   └── Outlier Impact Lab ([4, 4, 6, 7, 9] vs. [4, 4, 6, 8, 9, 11] vs. [4, 4, 6, 7, 49])
├── 📏 Topic 03: Variance, Standard Deviation & Range (التباين والانحراف المعياري)
│   ├── Step-by-Step Squared Deviations Table: x, x̄, (x - x̄), (x - x̄)²
│   ├── Sample (s², s — Bessel's n - 1) vs. Population (σ², σ — N)
│   ├── Excel Functions: =VAR.S(), =VAR.P(), =STDEV.S(), =STDEV.P()
│   └── Range (Max - Min) • =MAX() - MIN()
├── 🛝 Topic 04: Skewness — Distribution Shape & Tails (الالتواء والزحليقة)
│   ├── Symmetric / Normal (Mean = Median = Mode, SKEW ≈ 0)
│   ├── Right-Skewed / Positive (Mean > Median > Mode, SKEW > 0)
│   ├── Left-Skewed / Negative (Mean < Median < Mode, SKEW < 0)
│   └── Excel Function: =SKEW()
├── 🤝 Topic 05: Correlation & Causation (الارتباط ومعامله)
│   ├── Positive Correlation (0 < r ≤ +1) • Negative (-1 ≤ r < 0) • Zero (r ≈ 0)
│   ├── Excel Function: =CORREL(array1, array2)
│   └── Golden Rule: Correlation ≠ Causation (Confounding Variables)
└── 📝 Topic 06: Comprehensive Interactive Exam (الاختبار التفاعلي الشامل)
    └── 10 Bilingual Math & Applied MCQs + Instant Grading & Explanations
```

### Formula & Excel Quick Reference

| Concept | Math Formula | Excel Function |
| :--- | :--- | :--- |
| **Arithmetic Mean** | $\bar{x} = \frac{\Sigma x}{n}$ | `=AVERAGE(A2:A10)` |
| **Median** | Odd: $\text{Rank} = \frac{n+1}{2}$ \| Even: avg of middle two | `=MEDIAN(A2:A10)` |
| **Mode** | Most frequent value | `=MODE.SNGL(A2:A10)` |
| **Sample Variance** | $s^2 = \frac{\Sigma(x - \bar{x})^2}{n - 1}$ | `=VAR.S(A2:A10)` |
| **Population Variance** | $\sigma^2 = \frac{\Sigma(x - \mu)^2}{N}$ | `=VAR.P(A2:A10)` |
| **Sample Std Dev** | $s = \sqrt{s^2}$ | `=STDEV.S(A2:A10)` |
| **Population Std Dev** | $\sigma = \sqrt{\sigma^2}$ | `=STDEV.P(A2:A10)` |
| **Range** | $\text{Max} - \text{Min}$ | `=MAX(A2:A10) - MIN(A2:A10)` |
| **Skewness** | Asymmetry around the mean (`> 0` right, `< 0` left) | `=SKEW(A2:A50)` |
| **Pearson Correlation** | $-1 \le r \le +1$ | `=CORREL(A2:A20, B2:B20)` |

---

## 🚀 Quick Start / How to Use

No build tools, package managers, or backend servers are required.

### Option 1: Launch the Live Demo (Instant)
Open the hosted interactive notebook directly in your browser — no download needed:

👉 **[https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/](https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/)**

### Option 2: Clone & Open Locally
```bash
git clone https://github.com/AliElbakly/Mastering-Statistics-Basics-for-Data-Analytics.git
cd Mastering-Statistics-Basics-for-Data-Analytics
```

- **Open directly:** Double-click [`Data_Analytics_Notes_Bilingual.html`](Data_Analytics_Notes_Bilingual.html) (or [`index.html`](index.html), which redirects straight to the notebook) in Chrome, Edge, Firefox, or Safari.
- **Or serve over `localhost`:**

```bash
# Using Python 3
python -m http.server 8000
# Then visit: http://localhost:8000/

# Or using Node.js
npx serve .
```

Use the top navigation bar to switch between **🌐 English / العربية** and **🌙 Eye-Care Mode / ☀️ Warm Paper**.

### Option 3: GitHub Pages Deployment (Pre-Configured)
This repository is ready for automated static hosting via **GitHub Actions**:
- [`index.html`](index.html) provides an instant, accessible redirect to `./Data_Analytics_Notes_Bilingual.html` while keeping `Data_Analytics_Notes_Bilingual.html` as the single source of truth.
- [`.nojekyll`](.nojekyll) disables Jekyll processing so all HTML and screenshot assets are served cleanly.
- [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys automatically on every push to `main` (or manual `workflow_dispatch`) using official GitHub Pages Actions (`actions/checkout@v4`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`).
- In **Settings → Pages**, set **Source** to **GitHub Actions** to publish live at `https://alielbakly.github.io/Mastering-Statistics-Basics-for-Data-Analytics/`.

---

## 📁 Project Structure

```text
Mastering-Statistics-Basics-for-Data-Analytics/
├── .github/
│   └── workflows/
│       └── pages.yml                     # Automated GitHub Pages deployment workflow
├── .gitignore                            # Git ignore rules for local/OS/editor files
├── .nojekyll                             # Disables Jekyll processing on GitHub Pages
├── index.html                            # Instant accessible redirect to Data_Analytics_Notes_Bilingual.html
├── Data_Analytics_Notes_Bilingual.html   # Self-contained interactive bilingual web notebook (~1,941 lines)
├── README.md                             # Project documentation & visual showcase (this file)
└── assets/
    └── screenshots/
        ├── 01-hero-arabic-dark.png       # Default Dark Slate Eye-Care hero (Arabic RTL)
        ├── 02-day-paper-mode.png         # Warm Day Paper light theme (Arabic RTL)
        ├── 03-english-ltr-view.png       # Bilingual English LTR view (Dark Slate)
        ├── 04-interactive-data-tree.png  # Topic 01 Interactive Data Types Tree (Continuous selected)
        ├── 05-central-tendency-lab.png   # Topic 02 Central Tendency Lab (Extreme Outlier mode)
        └── 06-interactive-exam-graded.png# Topic 06 Graded 10-question exam (9/10 score banner)
```

---

## 🔧 Tech Stack & Design Highlights

| Layer | Details |
| :--- | :--- |
| **Markup** | Semantic **HTML5** with dynamic `lang="ar"/"en"` and `dir="rtl"/"ltr"` attributes |
| **Styling** | Pure **CSS3** — CSS Grid, Flexbox, CSS Custom Properties (`:root` + `body.day-paper-mode`), logical properties (`border-inline-start`, `margin-inline-start`), and responsive breakpoints (`1020px`, `920px`, `820px`, `740px`, `650px`, `600px`) |
| **Interactivity** | **Vanilla JavaScript (ES6+)** — zero external JS libraries; manages i18n dictionary, live search filtering, tree state, central tendency & dispersion calculators, SVG curve rendering, and exam grading |
| **Graphics** | Custom **Inline SVG** for Skewness curves + pure CSS spiral notebook rings and radial dot-grid background |
| **Typography** | Google Fonts: [`Cairo`](https://fonts.google.com/specimen/Cairo) (Arabic UI), [`Plus Jakarta Sans`](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (English UI), [`IBM Plex Mono`](https://fonts.google.com/specimen/IBM+Plex+Mono) (Math & Excel formulas), and [`Caveat`](https://fonts.google.com/specimen/Caveat) (handwritten notebook accents) — with clean offline fallbacks |
| **Color Palette** | Dark Slate `#18232C` • Deep Slate `#111A21` • Warm Paper `#EAE4D3` • Cream Notebook `#F6F2E6` • Teal Mint `#45B8A1` • Amber `#EAB308` • Coral `#E11D48` • Blue Ink `#2563EB` • Purple Ink `#7C3AED` |

---

<div align="center">

✦ **Data Analytics Notes** • *Designed with a calm Eye-Care palette, real math formulas, and Excel functions* ✦

</div>
