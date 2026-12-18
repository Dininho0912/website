# Tomás Pereira da Silva — Interactive Resume Website

My personal, responsive resume website built with **React + Vite** while studying **Informatics and Computing Engineering (L.EIC)** at **FEUP — Faculdade de Engenharia da Universidade do Porto**.

I designed it around four seasonal color palettes (**Autumn** as default, plus **Spring**, **Summer**, and **Winter**), each with **Light** and **Dark** modes, interactive skill filtering and search, animated language proficiency bars, and a print-ready PDF layout.

---

## Features

| Feature | Description |
| :--- | :--- |
| **React + Vite Architecture** | Modular component structure with centralized resume data (`src/data/resumeData.js`), ready for future animations (e.g., Framer Motion). |
| **Theme & Season Switcher** | Toggle between **Light** and **Dark** modes and switch across four golden-ratio seasonal palettes (**Autumn** default, **Spring**, **Summer**, **Winter**) from the header or footer picker, persisted via `localStorage` with `prefers-color-scheme` detection. |
| **Scroll Progress & Spy** | Gradient top reading-progress indicator (`--accent` to `--accent-secondary`) and sticky glassmorphic navbar with automatic active-section highlighting. |
| **Interactive Skills Grid** | Filter my **20 technical skills** by domain, search in real time, and click or press `Enter`/`Space` on any card to expand details. |
| **Animated Languages** | Proficiency bars for **Portuguese (Native)** and **English (Advanced · C1)** animated on scroll. |
| **Print / PDF Ready** | Dedicated `@media print` styles that hide interactive controls and format my resume cleanly for saving as a PDF. |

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
├── index.html                    # Vite HTML entry point
├── package.json                  # Scripts and React/Vite dependencies
├── vite.config.js                # Vite configuration
├── README.md                     # Project documentation
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root layout, theme/season state, scroll progress, and scroll-spy
    ├── styles.css                # Seasonal/theme tokens, responsive layout, animations, and print styles
    ├── data/
    │   └── resumeData.js         # Centralized resume content, seasons, and metadata
    └── components/
        ├── Header.jsx            # Scroll progress bar, sticky navigation, palette & theme controls
        ├── Hero.jsx              # About hero and Quick Profile card
        ├── Education.jsx         # FEUP & Secondary School cards with coursework drawer
        ├── Skills.jsx            # Filterable/searchable skills, soft skills, and hobbies
        ├── Certificates.jsx      # Certificates & Awards cards
        ├── Languages.jsx         # Animated language proficiency bars
        ├── Contacts.jsx          # Contact cards grid
        ├── Footer.jsx            # Footer, palette picker, and smooth Back-to-Top button
        ├── SeasonPicker.jsx      # Reusable seasonal palette switcher menu (header & footer)
        └── Icons.jsx             # Inline SVG icon components
```

---

## Running Locally

```bash
cd /home/tomas/Desktop/PersonalProjects/website
npm install
npm run dev
```

To build and preview the production bundle:

```bash
npm run build
npm run preview
```
