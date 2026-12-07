# virginiaborja.resume

Virginia Borja's résumé as a single-page, trilingual (EN/PT/ES) website with light and dark themes. Vanilla HTML, CSS and JavaScript; no frameworks and no build step.

- **Live:** https://virginiaborja.github.io/virginiaborja.resume/
- **Repo:** https://github.com/virginiaborja/virginiaborja.resume (branch `main`, deployed by GitHub Pages on push)
- **Sister repo:** `virginiaborja.github.io`, the landing page and web developer portfolio, at https://virginiaborja.github.io/. Its old `resume/` and `portfolio/` paths redirect here. The sites share the `theme` and `lang` localStorage keys, so theme and language carry across them.

## Structure

```
index.html                       The whole page; text is tagged with data-i18n keys
css/styles.css                   Theming (light/dark), layout, responsive and print styles
js/script.js                     I18N dictionaries (en, pt, es), theme, typewriter, tabs, interactions
images/                          Photo (master + optimized sizes), og-image, favicons
files/Virginia-Borja-Resume.pdf  Résumé PDF behind the "Download résumé (PDF)" button
files/README.md                  How to replace the PDF
tools/build_images.py            Photo -> optimized sizes, link-preview image, favicons (Python + Pillow)
```

Preview locally with `python -m http.server` from the repo root.

## How to add things

### Text and translations
- **Every visible text change needs English, Portuguese and Spanish.**
- Translations live in the `I18N` object in `js/script.js`, which has three dictionaries: `en`, `pt` and `es`. The English text is also written in `index.html` as the default. A text change therefore touches four places: the HTML, `I18N.en`, `I18N.pt` and `I18N.es`.
- New text needs a `data-i18n` key on its element and an entry with that key in all three dictionaries.
- Official names (companies, schools, project names, awards) stay in English.
- When an experience, project or skill changes here, check whether the same fact appears on the portfolio or landing page in `virginiaborja.github.io` and keep them consistent.

### Résumé PDF
- Replace `files/Virginia-Borja-Resume.pdf` with the new file. **Always keep that exact file name**: the download button and outside links point to it.

### Photo and images
- `py tools/build_images.py path/to/new-photo.jpg` regenerates the hero photo sizes, the link-preview image and the favicons.

## Rules

### Git
- Commit only as `virginiaborja <209005644+virginiaborja@users.noreply.github.com>`. Check `git config user.email` before the first commit of a session; the machine's global identity is a different account and must not be used.
- NEVER add `Co-Authored-By`, "Claude", "Generated with", or any other AI attribution to commit messages, PR descriptions, code comments or site content.
- Commit messages: one short imperative summary line, with a brief body when it helps.

### Content
- All external links open in a new tab (`target="_blank"` with `rel="noopener"`), including the PDF button.
- The PBA job title is "Web Designer & Developer", everywhere.
- The company is "Inter & Co".
- Describe the PBA request tool (PBA Website Request Assistant) without naming ChatGPT.
- The family business is "Pátio Virginia". Never use "Faraó Empreendimentos".
- Phone numbers appear only in this site's Contact section. Never add them to the portfolio or the landing page.
- Don't change website content unless the task asks for it.

### After pushing
Always wait for the GitHub Pages deployment to finish (`gh run list --limit 3`, or `gh api repos/virginiaborja/virginiaborja.resume/pages/builds/latest`), then confirm the change on the live site while logged out (a private window or a plain `curl`, with a cache-busting query string if needed). The work isn't done until the live site shows it.
