# Virginia Borja — Interactive Resume 🌐

My personal resume as an interactive, trilingual website — built from scratch with vanilla HTML, CSS, and JavaScript. No frameworks, no build step: just open it and explore.

## 🔗 Live Site

**[virginiaborja.github.io/virginia_borja_resume](https://virginiaborja.github.io/virginia_borja_resume/)**

## ✨ Features

- **🌍 Trilingual** — switch the entire page between English, Portuguese, and Spanish with the EN | PT | ES control in the navbar; the choice is remembered between visits
- **🌗 Light & dark mode** — a professional sun/moon toggle that follows your system preference by default and remembers your choice
- **⌨️ Typewriter hero** — an animated tagline that cycles through my current roles (translated per language), over a gradient hero with floating color blobs and an animated photo ring
- **📊 At-a-glance cards** — Bachelor's, Master's, GPA (3.98 · Summa Cum Laude), and NCAA D2 tennis, always on one line in any language
- **🧭 Smart navigation** — sticky glass navbar with scroll-spy highlighting, smooth scrolling, and a mobile hamburger menu
- **🎞️ Scroll-reveal animations** — sections and cards fade in with a stagger (and respect `prefers-reduced-motion`)
- **📚 Interactive courses** — Undergraduate/Graduate tabs with expandable semester accordions
- **🏆 Numbered awards** — two side-by-side boxes listing 12 honors, each linking to the announcement article
- **📈 Language bars** — animated proficiency bars for Portuguese, English, and Spanish
- **📱 Fully responsive** — from wide desktop down to phones, plus print-friendly styles

## 🛠️ Built With

- **HTML5** — semantic, accessible markup with `data-i18n` translation keys
- **CSS3** — custom properties for theming, grid/flexbox layouts, keyframe animations, CSS counters for the awards numbering
- **Vanilla JavaScript** — theme + language switching (localStorage), an i18n dictionary for all three languages, IntersectionObserver reveals and scroll-spy, typewriter effect
- **Google Fonts** — Poppins & Inter

## 🚀 Running Locally

No installation needed:

```bash
git clone https://github.com/virginiaborja/virginia_borja_resume.git
cd virginia_borja_resume
```

Then open `index.html` in your browser — or serve it with any static server (e.g. `python -m http.server`).

## 📁 Project Structure

```
virginia_borja_resume/
├── index.html          # The whole page, tagged with data-i18n keys
├── css/
│   └── styles.css      # Theming (light/dark), layout, animations
├── js/
│   └── script.js       # i18n dictionaries (EN/PT/ES), theme, typewriter, interactions
└── images/
    └── myphoto.jpg     # Profile photo
```

## 👋 About Me

I'm Virginia Borja — Computer Science graduate (Summa Cum Laude) and M.S. student in Computer Science & AI at Palm Beach Atlantic University, AI & software developer, and NCAA D2 student-athlete. More of my work:

- [My web-developer page](https://virginiaborja.github.io/webdeveloper/)
- [My main site](https://virginiaborja.github.io/)

---

© 2026 Virginia Borja. All rights reserved.
