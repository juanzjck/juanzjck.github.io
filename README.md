# juanzjck.github.io

Portfolio of **Juan Pablo Salazar** — software engineer and M.S. student at Touro University, New York.

**Live:** https://juanzjck.github.io

A static site with no framework and no dependencies: hand-written HTML and CSS, plus one Node script that generates the project pages. Served by GitHub Pages from `master`.

## How it's built

| Path | What it is |
|---|---|
| `index.html` | Home page. Hand-written; the build never touches it. |
| `data/projects.js` | **Single source of truth** for every project: copy, role, dates, stack, links, images. |
| `build.js` | Generates the category pages (`work-cases.html`, `products.html`, `lab.html`, `games.html`) and one page per project in `projects/`. |
| `assets/site.css`, `assets/site.js` | Shared styles and the small amount of JS (mobile menu, scroll reveal, carousel). Nothing depends on JS to be readable. |
| `assets/img/` | Images: WebP screenshots (≤1600px), logos, favicons, and 1200×630 link previews in `og/`. |

## Editing

```bash
# 1. edit a project in data/projects.js
# 2. regenerate the pages
node build.js
# 3. preview
python3 -m http.server   # then open http://localhost:8000
```

Generated pages are committed, because GitHub Pages serves them as-is. Commit them together with the data change that produced them.

To add a project, append an entry to `data/projects.js`, put its screenshot in `assets/img/` as WebP, and run `node build.js`. The build reads each image's real size and writes `width`/`height` on the `<img>` tag.
