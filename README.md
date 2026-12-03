# FEUP L.EIC — Interactive Resume Website

A clean, responsive, zero-dependency personal resume website built for an undergraduate **Informatics and Computing Engineering (L.EIC)** student at **FEUP — Faculdade de Engenharia da Universidade do Porto**.

Designed with a warm **Beige & Deep Autumn Orange** light theme, a **Slate & Autumn Orange** dark theme, interactive skill filtering, live certificate slot previews, and a print-ready PDF layout.

---

## Features

| Feature | Description |
| :--- | :--- |
| **Theme Switcher** | Toggle between **Light** (beige & deep autumn orange) and **Dark** (slate & autumn orange) modes, persisted via `localStorage` with `prefers-color-scheme` detection. |
| **Scroll Progress & Spy** | Top reading-progress indicator and sticky glassmorphic navbar with automatic active-section highlighting. |
| **Interactive Skills Grid** | Filter **17 technical skills** by domain, search in real time, and click or press `Enter`/`Space` on any card to expand details. |
| **3-Slot Certificates** | Three dedicated certificate placeholders with a **Customize / Preview** modal (`localStorage`-backed) for testing entries before hardcoding them. |
| **Animated Languages** | Proficiency bars for **Portuguese (Native)** and **English (Advanced · C1)** animated on scroll. |
| **Print / PDF Ready** | Dedicated `@media print` styles that hide interactive controls and format the page cleanly for saving as a PDF. |
| **Zero Dependencies** | Pure HTML5, CSS3, and vanilla JavaScript with inline SVG icons — works offline by opening `index.html` directly. |

---

## Sections & Skills Overview

1. **About (`#about`)** — Hero introduction, editable `[Your Name]` heading, and a `profile.json`-inspired Quick Profile summary card.
2. **Education (`#education`)** — Bachelor's in Informatics and Computing Engineering (L.EIC) at FEUP with an expandable **Core Focus Areas & Coursework** drawer.
3. **Technical Skills (`#skills`)** — 17 skills organized into 5 categories:
   - **Programming:** `C++`, `Java`, `Python`, `C`, `Haskell`, `Prolog`, `SQL`
   - **Web Development:** `HTML`, `CSS`, `JavaScript`, `AJAX`, `Laravel`
   - **Data Analysis:** `Pandas`
   - **Infrastructure:** `Virtual Machines`, `Docker`, `Networks`
   - **Cybersecurity:** `Cybersecurity`
4. **Certificates (`#certificates`)** — 3 numbered slots (`Certificate 01` – `Certificate 03`).
5. **Languages (`#languages`)** — Portuguese (`Native`) and English (`Advanced · C1`).
6. **Contacts (`#contacts`)** — Blank canvas section at the end ready for your contact details or form.

---

## Project Structure

```text
website/
├── index.html    # Semantic HTML5 structure and resume content
├── styles.css    # Theme tokens, responsive layout, animations, and print styles
├── script.js     # Theme toggle, scroll-spy, skill filters, and certificate modal
└── README.md     # Project documentation
```

---

## Getting Started

### Option 1: Open Directly
Open `index.html` in any modern web browser.

### Option 2: Run a Local Server
```bash
cd /home/tomas/Desktop/PersonalProjects/website
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## Customization

- **Name:** Replace `[Your Name]` inside `#about` in `index.html`.
- **Certificates:** Click **Customize / Preview** in the browser to test entries, or edit `.cert-slot` blocks (`data-slot="1"` to `"3"`) directly in `index.html`.
- **Contacts:** Add your email, LinkedIn, GitHub, or a contact form inside `.contacts-blank-canvas` in `#contacts`.
- **Colors:** Adjust the CSS custom properties in `:root` (light mode) and `[data-theme="dark"]` at the top of `styles.css`.
