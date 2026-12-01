# Virginia Borja — Interactive Résumé

My résumé as a fast, accessible, trilingual website, built from scratch with vanilla HTML, CSS, and JavaScript. No frameworks, no build step.

**Live:** [virginiaborja.github.io/virginiaborja.resume](https://virginiaborja.github.io/virginiaborja.resume/)

I'm an M.S. Computer Science (AI) student at Palm Beach Atlantic University (B.S. in Computer Science, Summa Cum Laude, finished in three years) and captain of the NCAA D2 women's tennis team. **I'm looking for full-time Software Engineering, AI/ML, and Data roles starting July 2027.**

## Features

- **Trilingual:** the whole page switches between English, Portuguese, and Spanish (EN | PT | ES in the navbar), and the choice is remembered
- **Light & dark mode:** follows the system preference by default, with no flash of the wrong theme on load
- **Recruiter-first layout:** availability banner, at-a-glance cards (Bachelor's, Master's, GPA, NCAA), and Experience and Projects first
- **Six projects with dates and tech tags:** SheetSight, Professional Tennis Analytics Database, PBA Website Request Assistant, Solar System Simulation, PBA's Code-a-thon, Line of Credit Manager
- **Accessible:** skip link, visible keyboard focus, ARIA states on toggles and tabs, alt text, `prefers-reduced-motion` support
- **Fast:** retina-ready WebP photo (~10–17 KB) with JPEG fallback, inline SVG icons, no libraries
- **Shareable:** Open Graph / Twitter card image for link previews, SVG + PNG favicons
- **Responsive and printable:** from wide desktop to small phones, plus print styles

## Built With

- **HTML5:** semantic markup with `data-i18n` translation keys and an inline SVG icon sprite
- **CSS3:** custom-property theming, grid/flexbox, CSS counters for the awards numbering
- **Vanilla JavaScript:** i18n dictionaries, theme/language persistence, IntersectionObserver reveals and scroll-spy
- **Python + Pillow** (`tools/build_images.py`): generates the optimized photos, the link-preview image, and favicons

## Running Locally

```bash
git clone https://github.com/virginiaborja/virginiaborja.resume.git
cd virginiaborja.resume
python -m http.server
```

Then open <http://localhost:8000>.

## Updating Images

To replace the profile photo and regenerate every derived image (hero sizes, link preview, favicons):

```bash
py tools/build_images.py path/to/new-photo.jpg
```

## Project Structure

```
virginiaborja.resume/
├── index.html            # Page markup, tagged with data-i18n keys
├── css/styles.css        # Theming (light/dark), layout, responsive + print styles
├── js/script.js          # EN/PT/ES dictionaries, theme, typewriter, interactions
├── images/               # Photo (master + optimized sizes), og-image, favicons
├── files/                # Résumé PDF goes here (see files/README.md)
└── tools/build_images.py # Image pipeline
```

## More of My Work

- [GitHub](https://github.com/virginiaborja)
- [Web developer page](https://virginiaborja.github.io/webdeveloper/)

---

© 2026 Virginia Borja. All rights reserved.
