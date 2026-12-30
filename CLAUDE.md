# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal portfolio site for Juan Pablo Salazar, served by GitHub Pages from `master` at the repo root (`juanzjck.github.io`). No package.json, no dependencies, no test suite, no build toolchain beyond a single Node script.

**There is no CSS framework.** Every class in the markup is authored in `assets/site.css`. Google Fonts (Instrument Sans + IBM Plex Mono) and Font Awesome load from CDNs; nothing else does.

## Build

```bash
node build.js     # regenerate all category + project pages
```

The generator is idempotent; it overwrites its outputs every run. There is no dev server — open the HTML files directly, or serve the root with any static server (e.g. `python3 -m http.server`).

## Architecture

**`data/projects.js` is the single source of truth.** It exports `categories` and `projects`. Editing a project's copy, tech list, links, or images means editing this file and re-running `node build.js` — never editing generated HTML.

**`build.js` generates two page types from that data:**

- `404.html`, `sitemap.xml` and `robots.txt` at the root — the 404 page uses root-absolute links (GitHub Pages serves it at any missing path) and is `noindex`; the sitemap lists home, every category and every project.
- `<category>.html` at the root — one per entry in `categories` (`work-cases.html`, `products.html`, `lab.html`, `games.html`). Each lists the projects whose `category` matches its `slug`.
- `projects/<slug>.html` — one per project, with prev/next links derived from position within its category.

**SEO.** `head()` writes canonical, Open Graph/Twitter tags (with image alt), `theme-color`, and a JSON-LD block: `CollectionPage` + `BreadcrumbList` on category pages, `CreativeWork` + `BreadcrumbList` on project pages, all pointing at the `Person` (`#person`) declared in `index.html`'s hand-written JSON-LD. Meta descriptions go through `metaDescription()`, which trims to ~158 chars at a word boundary — the page copy itself is untouched.

Both are shared-chrome compositions: `head()`, `header()`, `footer()`, and `projectCard()` are the reusable pieces. Every one of them takes a `depth` argument (0 for root pages, 1 for `projects/`) used to build `../` prefixes — pass it correctly or asset and nav links break on detail pages.

**`index.html` is hand-written and NOT generated.** `build.js` touches it in exactly one way: it rewrites the `?v=<hash>` on its `assets/site.css` / `assets/site.js` URLs (content-hash cache-busting, because GitHub Pages caching can pair new HTML with a stale stylesheet). So **run `node build.js` after any change to `site.css` or `site.js`**, even if no data changed. It duplicates a handful of project cards by hand and links into `projects/*.html`; when a project slug changes, those links must be updated manually. Keep its header/footer markup in sync with the strings in `build.js` if the shared chrome changes.

**`assets/site.css` + `assets/site.js` are shared by every page**, generated and hand-written alike. `site.js` is DOM-guarded throughout (`getElementById` + `?.`) and handles the footer year, the mobile drawer, the `.will-animate` → `.is-in` scroll reveal, back-to-top, the hero particle field, the band parallax fallback, and the `#now` carousel controls. Nothing on the page depends on JS to be readable.

### Design system

The direction is a **control surface**: precise dark-blue UI, layered navy surfaces, one accent, and data that reads as instrumentation. It exists to make the case for judgment and seniority, not just output.

- **Dark blue theme.** `--bg` `#0A1628` / `--surface` `#0F1F3A` / `--inset` `#142848` are layered navy; `--ink` (`#E8EEF8`) is the *light* text color, so never use `var(--ink)` as a fill. Filled dark-blue surfaces (primary `.btn`, `.brand__mark`, the contact `.slip`) use `--navy` / `--navy-2`; the parallax bands and video letterbox use `--deep`. Every text token passes WCAG AA on all three surfaces.
- **One accent.** `--accent` (light blue `#8AB0FF`, readable as text on navy) is the only chroma in the system. The particle colors in `site.js` (`INK`, `ACCENT`) and `THEME_COLOR` in `build.js` / `theme-color` in `index.html` mirror these tokens — change them together. `--live` / `--dev` / `--closed` are *status* colors reserved for real state and always shipped with a text label inside `.status` — never color alone, never reused as decoration. Categories are distinguished by label, never by hue.
- **`.panel` is the base surface** — `--surface` on a 1px `--line` border at `--r` radius, no heavy shadow. `--shadow` appears only on hover. Depth comes from layering and borders, not drop shadows.
- **Tabular figures everywhere numbers appear** (`.stat__val`, `.tool__yrs`, `.matrix .when`) via IBM Plex Mono + `tabular-nums`. Prose is Instrument Sans.

Five components carry the argument, and each is built from facts already in `data/projects.js` — **do not add a row or a card that isn't sourced from real work**:

- **`.top-card` in `.tier` (Top projects)** — the three projects with a real signal behind them: active customers (CajaSmart), a government grant (Infernal Retribution), and a co-founded startup's production MVP (Yapa / ID-Payer). Every card is *What I led* → *Where it stands*, and the "led" block carries the same accent rail as a decision's call. A card only belongs here if it has a signal a hiring manager would recognise; it is not a favourites list. Cards without a case page render as `<article>` rather than `<a>` and end in a muted note instead of a link.

- **`.ticket` (What I bring, `#strengths`)** — four strengths, each written as something I do (not a service for sale) and linked to the shipped work that shows it. No line without real work behind it. The component keeps its perforated-paper look: perforations are a CSS `mask`, so the hairline edge comes from `drop-shadow` on `.ticket-wrap` (a border would be masked away), and it "prints" once on reveal with a stepped `clip-path` animation. The audience is recruiters for 2027 internships — keep sales language (engagement terms, totals, prices) out of it.
- **`.matrix` (Scope, inside Experience)** — a binary ownership table, one row per role in chronological order, columns for code / interface / product / team. It is deliberately *not* a chart: there are no magnitudes in the data, only owned-or-not, so cells are `.cell` / `.cell--on` with `aria-label`s, a `<caption>`, and a visible legend. Each role row also carries a `.did` line: what shipped in that seat, taken from the project's data.
- **`.decision` (Decisions)** — Context → The call → Result. `.call` gets the accent rail because the judgment is the point of the card.
- **`.principle` (How I work)** — three operating principles. Marked with a short accent rule, **not** 01/02/03; they are not a sequence and numbering them would imply order that isn't there.

Motion is scarce: the hero runs one staggered load sequence (`.intro > *`, pure CSS, no JS), everything else gets a single quiet fade-up via `.will-animate` → `.is-in`. `prefers-reduced-motion` disables all animation and transitions globally — new animation should rely on that blanket rule rather than adding its own query.

### "Now" carousel (`#now`)

The three most recent projects, right under the hero, newest first. Hand-written in `index.html` — when a new project becomes current, swap the oldest slide out and keep three. The track is a native CSS scroll-snap row, so it swipes and scrolls with no JS; `site.js` only un-hides the prev/next buttons and drives the `1 / 3` counter from an IntersectionObserver rooted on the track. No autoplay and no dots: the next slide peeking in at the edge is the affordance.

### Hero particle field (`#heroCanvas`)

A drifting particle network behind the hero, with links between near neighbours and a pull toward the cursor. Lives in `site.js`, drawn on `<canvas id="heroCanvas">` inside `.hero-wrap`.

- **Scoped to the hero, not the window.** `.hero-wrap` is the positioning context so the canvas bleeds full width while `.hero` stays on the sheet grid at `z-index: 1`. The canvas is `pointer-events: none` and `aria-hidden` — it must never eat a click.
- **Sized from `getBoundingClientRect()` × DPR** (capped at 2), with `ctx.setTransform(dpr,...)` so drawing code stays in CSS pixels and the render is sharp on retina. Resizing is debounced.
- **Skipped entirely under `prefers-reduced-motion`,** and the rAF loop is parked by an IntersectionObserver whenever the hero is off screen.
- **Line drawing is batched.** ~100 particles is ~5,000 pairs per frame; a `beginPath`/`stroke` per pair is thousands of draw calls. Pairs are rejected on *squared* distance (no `sqrt` on the misses), then bucketed into 4 opacity tiers and stroked as one path each — 4 draw calls per frame instead of thousands. Keep that shape if you touch it.
- Colors come from the tokens (ink, one accent in four). A rainbow `hsl()` fill would break the one-accent rule.

### Parallax bands (`.band`)

Full-bleed dividers between text blocks on `index.html`. Each is an `<a>` to a case, so the divider surfaces work instead of decorating. Two of them (CajaSmart, Infernal Retribution); more would be noise.

- **Geometry:** `.band__media` is `top:-30%; height:160%` inside an `overflow:hidden` band. That 30% of slack above and below is what the parallax travels through — keep it larger than the ±10% in the `band-pan` keyframes or an edge will show.
- **Two paths, one set of keyframes.** Chrome/Edge run it from CSS (`animation-timeline: view()`), entirely off the main thread. `site.js` detects `CSS.supports('animation-timeline: view()')` and only installs the rAF fallback when it's missing — it observes bands with IntersectionObserver so offscreen ones cost nothing. Change the travel distance in **both** places.
- **The scrim is not optional.** These are full-page product screenshots that carry their own typography; left bright they compete with the caption and read as a second website. The image is pushed back (`grayscale(.55) brightness(.85)`) and `.band__scrim` lays a base tint across the whole band, going near-opaque over the bottom 30% where the caption sits. That's what makes one scrim work over both a light shot (CajaSmart) and dark key art (the game).

**Band images are generated, not the originals.** `assets/img/band-*.jpg` are cropped-and-resampled from the full-page PNG exports: the band only ever shows the top ~460px, so shipping a 3024×10038 PNG sends ~5MB no one sees. The three JPEGs total 308KB against 10.2MB of source. Regenerate with Pillow — resize to 1600 wide, crop the top 42% of that width for tall shots, save JPEG q80 progressive. If you add a band, run the source through the same step; do not point `.band__media img` at a raw export.

Anchor targets rely on `[id] { scroll-margin-top: 5.5rem }` to clear the sticky masthead.

**When renaming a class, grep the generated HTML.** `build.js` writes class names as strings, so a CSS rename fails silently there:
`grep -rhoE 'class="(old-name)[^"]*"' --include="*.html" .` should come back empty after a rebuild.

### Project schema

Fields consumed by `build.js` (per project in `data/projects.js`):

- Required: `slug`, `category`, `title`, `tagline`, `summary`, `sections` (`{heading, bullets[]}`), `tech[]`, `links[]` (`{label, url, icon}` — empty array renders a "Private project" chip).
- Optional: `company`, `role`, `period`, `meta` (extra `[key, value]` pairs for the spec list), `image` (path relative to repo root), `imageFit: 'contain'`, `imagePosition: 'top'`, `badge`, `ribbon`, `award` (`{title, text}`), `video` + `videoCaption` (an MP4 path; replaces the screenshot on the case page, with `image` as its poster and `preload="none"`), `videoVertical` + `videoVerticalPoster` + `videoVerticalCaption` (a 9:16 cut shown instead of `video` on phones; ignored without it).
- `badge` renders as a `.status` pill. `statusClass()` in `build.js` maps the value to a state — `LIVE`/`NEW` → `--live`, `IN DEV` → `--dev` — and anything else (a client name, a technique) stays a neutral pill. Add new state words to the `LIVE`/`DEV` sets rather than hard-coding a class.
- Carried in the data but no longer read by `build.js`: `badgeClass`, `hero`, and each category's `accent` / `gradient`. Harmless; delete if you touch those entries. With no `image`, a project card falls back to `.card__plate` — the title on a blueprint grid.

Images live in `assets/img/`, named lowercase kebab-case (`plant-scanner.webp`, `infernal-retribution-cover.webp`); `image` paths in the data are relative to the repo root and `build.js` prefixes them with the correct `../` per page depth. Project screenshots are WebP, at most 1600px wide, made with sharp (`sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 })`). Each project can also have a 1200×630 link-preview JPG at `assets/img/og/<slug>.jpg`; `build.js` uses it for `og:image` when present and falls back to `assets/img/og/home.jpg`. `build.js` reads every image's real size from its header and writes `width`/`height` on the `<img>`, so a new image needs no manual dimensions.

Icons are Font Awesome 6 class names. `links[].icon` may be a bare `fa-*` solid name or a full `fa-brands fa-*` string — the generator detects the `fa-brands` prefix and skips adding `fa-solid`.

### Adding a project

1. Append an entry to `projects` in `data/projects.js` with a unique `slug` and an existing `category` slug.
2. Convert the screenshot to WebP (≤1600px wide) into `assets/img/`, reference it as `assets/img/<name>.webp` in `image`; optionally add `assets/img/og/<slug>.jpg` (1200×630).
3. `node build.js`.
4. Optionally hand-add a card to `index.html` if it should be featured on the home page.

## Conventions

- **`resume.tex` (repo root) is the source of truth for every role, date, title, team size and stack on the site.** When the site and the résumé disagree, the résumé wins; when something isn't in the résumé, ask before stating it. PartGram is not a role — it is only the platform the Video Scoring capstone is built for.

- Generated files (`work-cases.html`, `products.html`, `lab.html`, `games.html`, `projects/*.html`) are committed to git — GitHub Pages serves them directly. Commit build output alongside data changes.
- All user-facing strings are escaped through `esc()` in `build.js`; keep new interpolations wrapped.
- Icons are used sparingly and only where they carry meaning (brand marks, external-link affordances). Structure is communicated by type and rules, not by iconography.
