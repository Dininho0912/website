# Tomás Pereira da Silva — Interactive Resume Website

My personal, responsive, zero-dependency resume website built while studying **Informatics and Computing Engineering (L.EIC)** at **FEUP — Faculdade de Engenharia da Universidade do Porto**.

Designed with a warm **Beige & Deep Autumn Orange** light theme, a **Slate & Autumn Orange** dark theme, interactive skill filtering and search, animated language proficiency bars, and a print-ready PDF layout (incomplete).

---

## Features

| Feature | Description |
| :--- | :--- |
| **Theme Switcher** | Toggle between **Light** (beige & deep autumn orange) and **Dark** (slate & autumn orange) modes, persisted via `localStorage` with `prefers-color-scheme` detection. |
| **Scroll Progress & Spy** | Top reading-progress indicator and sticky glassmorphic navbar with automatic active-section highlighting. |
| **Interactive Skills Grid** | Filter   **20 technical skills** by domain, search in real time, and click or press `Enter`/`Space` on any card to expand details. |
| **Animated Languages** | Proficiency bars for **Portuguese (Native)** and **English (Advanced · C1)** animated on scroll. |
| **Print / PDF Ready** | Dedicated `@media print` styles that hide interactive controls and format my resume cleanly for saving as a PDF. |
| **Zero Dependencies** | Pure HTML5, CSS3, and vanilla JavaScript with inline SVG icons — works offline by opening `index.html` directly. |

---

## Sections & Content Overview

1. **About (`#about`)** — Personal introduction and summary, alongside a `profile.json`-inspired Quick Profile card with my location (`Amarante · Porto, Portugal`), degree, core tech stack, and languages.
2. **Education (`#education`)**
   - **Bachelor's in Informatics and Computing Engineering (L.EIC)** at **FEUP** (`Sep 2023 – Present · Expected Jul 2027`), including an expandable **Core Focus Areas & Coursework** drawer.
   - **Secondary School — Sciences and Technologies** at **Escola Secundária de Amarante** (`2020 – 2023`).
3. **Technical Skills (`#skills`)** — 20 technical skills organized into 5 categories, followed by my **Interpersonal & Soft Skills** and **Hobbies & Interests**:
   - **Programming:** `C++`, `Java`, `Python`, `C`, `Haskell`, `Prolog`, `SQL`
   - **Web & App Development:** `HTML`, `CSS`, `JavaScript`, `AJAX`, `Laravel`, `Flutter`
   - **Data Analysis:** `Pandas`
   - **Infrastructure:** `Virtual Machines (VirtualBox)`, `Docker`, `Networks`, `Linux`, `Git`
   - **Cybersecurity:** `Cybersecurity`
4. **Certificates & Awards (`#certificates`)**
   - **Cambridge Certificate for C1 Advanced English** (*Cambridge Assessment English*)
   - **Honorable Mention — "Honor Roll" Student** (*Escola Secundária de Amarante*, `2020 – 2023`)
   - **Level 2 Music Certificate** (*CCA — Centro Cultural de Amarante*)
5. **Languages (`#languages`)** — **Portuguese** (`Native`) and **English** (`Advanced · C1`).
6. **Contacts (`#contacts`)** — Direct links for Email (`tomaspilva3605@gmail.com`), Phone (`+351 910 802 246`), Location (`Amarante, Porto, Portugal`), LinkedIn, and GitHub (`github.com/Dininho0912`).

---

## Project Structure

```text
website/
├── index.html    # Semantic HTML5 structure and resume content
├── styles.css    # Theme tokens, responsive layout, animations, and print styles
├── script.js     # Theme toggle, scroll-spy, coursework drawer, and skill filters
└── README.md     # Project documentation
```

---

## Running Locally

### Option 1: Open Directly
Open `index.html` in any modern web browser.

### Option 2: Run a Local Server
```bash
cd /home/tomas/Desktop/PersonalProjects/website
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.
