#!/usr/bin/env node
/* ════════════════════════════════════════════════════════════════
   Static site generator for the portfolio.

     node build.js

   Reads data/projects.js and writes:
     <category>.html        one index page per category
     projects/<slug>.html   one detail page per project

   index.html is hand-written and NOT generated.

   Markup targets the classes in assets/site.css. There is no CSS
   framework — every class used here is authored in that file.
   ════════════════════════════════════════════════════════════════ */

const fs = require('fs');
const path = require('path');
const { categories, projects } = require('./data/projects');

const ROOT = __dirname;
const SITE = 'https://juanzjck.github.io';

/* Cache-busting. GitHub Pages serves assets with max-age=600 and no way to
   change it, and browsers keep them longer than that heuristically. When the
   HTML changes but a returning visitor's site.css/site.js is the old copy, new
   markup renders against stale rules (the #now carousel collapsed into a
   vertical list). Every reference carries ?v=<content hash>, so a changed file
   is a new URL. index.html is hand-written, but these two URLs in it are
   rewritten here too so the versions can never drift. */
const crypto = require('crypto');
const ASSET_V = Object.fromEntries(['site.css', 'site.js'].map(f => [f,
  crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'assets', f))).digest('hex').slice(0, 8)]));
const asset = (up, f) => `${up}assets/${f}?v=${ASSET_V[f]}`;

/* Instrument Sans ships as one variable woff2 for every weight, so a single
   preload covers the whole family. The URL is versioned by Google (v4) — if
   the font ever stops preloading, re-read it from the css2 stylesheet. */
const FONT_PRELOAD = 'https://fonts.gstatic.com/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1ZuWi3g.woff2';

/* Real pixel size of an image, read from its header (PNG, JPEG, WebP), so every
   <img> carries width/height and the browser reserves its box before it loads.
   No dependency: the formats' headers are a few fixed offsets. */
function imageSize(rel) {
  const b = fs.readFileSync(path.join(ROOT, rel));
  if (b.toString('ascii', 1, 4) === 'PNG') return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = b.toString('ascii', 12, 16);
    if (chunk === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') return {
      w: 1 + (((b[22] & 0x3f) << 8) | b[21]),
      h: 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6)),
    };
    if (chunk === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
      i += 2 + len;
    }
  }
  throw new Error(`imageSize: unsupported or unreadable image ${rel}`);
}

const dims = rel => { const { w, h } = imageSize(rel); return ` width="${w}" height="${h}"`; };

/* Link previews use a 1200×630 JPG per project (assets/img/og/<slug>.jpg) when one
   exists — WebP isn't accepted everywhere previews are rendered. */
const ogImageFor = slug => fs.existsSync(path.join(ROOT, 'assets/img/og', `${slug}.jpg`)) ? `assets/img/og/${slug}.jpg` : 'assets/img/og/home.jpg';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const catBySlug = Object.fromEntries(categories.map(c => [c.slug, c]));
const byCategory = slug => projects.filter(p => p.category === slug);
const plural = n => (n === 1 ? '' : 's');

/* Status pills carry real state. Anything that isn't a state — a client name,
   a technique — stays a neutral pill. */
const LIVE = new Set(['live', 'new']);
const DEV = new Set(['in dev', 'in development', 'wip']);

function statusClass(badge = '') {
  const key = String(badge).trim().toLowerCase();
  if (LIVE.has(key)) return ' status--live';
  if (DEV.has(key)) return ' status--dev';
  return '';
}

/* ─── Shared chrome ─────────────────────────────────────────────── */

/* ─── SEO helpers ───────────────────────────────────────────────── */

/* Search engines cut meta descriptions at ~155–160 characters. Long summaries
   are trimmed at a word boundary so the snippet ends cleanly instead of being
   chopped mid-word by the results page. The full text stays on the page. */
function metaDescription(s, max = 158) {
  const text = String(s).replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '') + '…';
}

/* JSON-LD block. `<` is escaped so no string in the data can close the
   <script> element early. */
const jsonLd = obj =>
  `  <script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const PERSON_ID = `${SITE}/#person`;

/* `company` doubles as a context label ("Freelance", "Side project"). Only a
   real organization name belongs in structured data. */
const NOT_ORGS = new Set(['client', 'freelance', 'side project', 'open source', 'capstone project', 'personal']);
const isOrg = c => !!c && !NOT_ORGS.has(String(c).trim().toLowerCase());

const breadcrumbs = trail => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, url], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: `${SITE}/${url}`,
  })),
});

/* Theme color matches --ink in site.css: the browser chrome on mobile. */
const THEME_COLOR = '#0A1628';

function head({ title, description, depth, url, image = 'assets/img/og/home.jpg', imageAlt = 'Juan Pablo Salazar – Software Engineer', type = 'website', schema = null, robots = null }) {
  const up = '../'.repeat(depth);
  const desc = metaDescription(description);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="author" content="Juan Pablo Salazar">
  <meta name="theme-color" content="${THEME_COLOR}">
${robots ? `  <meta name="robots" content="${robots}">\n` : ''}  <link rel="canonical" href="${SITE}/${url}">

  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Juan Pablo Salazar">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${SITE}/${url}">
  <meta property="og:image" content="${SITE}/${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${SITE}/${image}">
  <meta name="twitter:image:alt" content="${esc(imageAlt)}">
${schema ? jsonLd(schema) + '\n' : ''}

  <link rel="icon" href="${up}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${up}assets/img/favicon-32.png" type="image/png" sizes="32x32">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="${FONT_PRELOAD}" as="font" type="font/woff2" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link href="${asset(up, 'site.css')}" rel="stylesheet">
</head>`;
}

const NAV = [
  { label: 'What I bring', href: 'index.html#strengths' },
  { label: 'Experience', href: 'index.html#experience' },
  { label: 'Decisions', href: 'index.html#decisions' },
  { label: 'With customers', href: 'index.html#deployed' },
  { label: 'Work',      href: 'index.html#work' },
  { label: 'Writing',   href: 'index.html#writing' },
];

function header({ depth }) {
  const up = '../'.repeat(depth);

  const links = NAV.map(n => `          <a href="${up}${n.href}">${n.label}</a>`).join('\n');

  return `  <header class="masthead">
    <div class="sheet">
      <div class="masthead__bar">

        <a href="${up}index.html" class="brand">
          <span class="brand__mark">JS</span>
          <span>
            <span class="brand__name">Juan Pablo Salazar</span><br>
            <span class="brand__role">Software Engineer · New York</span>
          </span>
        </a>

        <nav class="nav">
${links}
          <a class="btn" href="${up}index.html#contact">Get in touch</a>
        </nav>

        <button id="menuBtn" class="menu-btn" aria-expanded="false" aria-controls="drawer" aria-label="Open menu">
          <i class="fa-solid fa-bars" aria-hidden="true"></i>
        </button>
      </div>

      <div id="drawer" class="drawer">
        <nav>
${links}
          <a href="${up}index.html#contact">Get in touch</a>
        </nav>
      </div>
    </div>
  </header>`;
}

function footer({ depth }) {
  const up = '../'.repeat(depth);
  return `  <footer class="sheet colophon">
    <span>&copy; <span id="year"></span> Juan Pablo Salazar Zúñiga</span>
    <span>New York, NY</span>
    <span>Set in Instrument Sans &amp; IBM Plex Mono</span>
  </footer>

  <button id="toTop" class="to-top" aria-label="Back to top">↑</button>

  <script src="${asset(up, 'site.js')}"></script>
</body>
</html>
`;
}

/* ─── Card used on category pages ───────────────────────────────── */

function projectCard(p, { depth }) {
  const up = '../'.repeat(depth);
  const cat = catBySlug[p.category];

  const imgClass = [
    p.imageFit === 'contain' ? 'is-contain' : '',
    p.imagePosition === 'top' ? 'is-top' : '',
  ].filter(Boolean).join(' ');

  const media = p.image
    ? `        <img${imgClass ? ` class="${imgClass}"` : ''} src="${up}${p.image}"${dims(p.image)} alt="${esc(p.title)}" loading="lazy">`
    : `        <div class="card__plate">
          <span class="mark">${esc(p.title)}</span>
          <span class="sub">${esc(cat.title)}</span>
        </div>`;

  const stamp = p.badge
    ? `\n        <span class="status${statusClass(p.badge)} card__stamp">${esc(p.badge)}</span>`
    : '';

  const ribbon = p.ribbon
    ? `\n        <span class="status card__ribbon">${esc(p.ribbon)}</span>`
    : '';

  const chips = p.tech.slice(0, 3)
    .map(t => `<span class="chip">${esc(t)}</span>`)
    .join('');

  const kicker = [p.company || cat.title, p.role].filter(Boolean).join(' · ');

  return `      <a class="card will-animate" href="${up}projects/${p.slug}.html">
        <div class="card__media">
${media}${stamp}${ribbon}
        </div>
        <div class="card__body">
          <p class="card__kicker">${esc(kicker)}</p>
          <h3 class="h3">${esc(p.title)}</h3>
          <p class="card__desc">${esc(p.tagline)}</p>
          <div class="chips">${chips}</div>
          <span class="card__foot">Read case <span class="arr" aria-hidden="true">→</span></span>
        </div>
      </a>`;
}

/* ─── Category page ─────────────────────────────────────────────── */

function categoryPage(cat) {
  const list = byCategory(cat.slug);

  const cards = list.map(p => projectCard(p, { depth: 0 })).join('\n\n');

  const others = categories.filter(c => c.slug !== cat.slug).map(c => {
    const n = byCategory(c.slug).length;
    return `      <a class="row" href="${c.slug}.html">
        <span class="row__name">${esc(c.title)}</span>
        <p class="row__blurb">${esc(c.blurb)}</p>
        <span class="row__meta">
          <span class="row__count">${n} project${plural(n)}</span>
          <span class="row__go" aria-hidden="true">→</span>
        </span>
      </a>`;
  }).join('\n');

  const catSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE}/${cat.slug}.html`,
        url: `${SITE}/${cat.slug}.html`,
        name: `${cat.title} – Juan Pablo Salazar`,
        description: cat.blurb,
        author: { '@id': PERSON_ID },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: list.map((p, i) => ({
            '@type': 'ListItem', position: i + 1, name: p.title, url: `${SITE}/projects/${p.slug}.html`,
          })),
        },
      },
      breadcrumbs([['Home', ''], [cat.title, `${cat.slug}.html`]]),
    ],
  };

  return `${head({
    title: `${cat.title} – Software Projects | Juan Pablo Salazar`,
    description: `${cat.blurb} ${list.length} project${plural(list.length)} by Juan Pablo Salazar, software engineer in New York.`,
    depth: 0, url: `${cat.slug}.html`, schema: catSchema,
  })}
<body>

${header({ depth: 0 })}

  <section class="sheet doc-head">
    <a class="backlink" href="index.html"><span aria-hidden="true">←</span> Back to home</a>
    <div class="intro" style="margin-top:1.25rem">
      <p class="eyebrow">${esc(cat.kicker)}</p>
      <h1 class="h1">${esc(cat.title)}</h1>
      <p class="lede" style="margin-top:1.1rem;max-width:54ch">${esc(cat.blurb)}</p>
      <div class="stats" style="max-width:14rem">
        <div class="stat">
          <span class="stat__val">${list.length}</span>
          <span class="stat__label">Project${plural(list.length)} in this lane</span>
        </div>
      </div>
    </div>
  </section>

  <section class="sheet block">
    <div class="grid">

${cards}

    </div>
  </section>

  <section class="sheet block">
    <div class="block__head will-animate">
      <p class="eyebrow">Browse the rest</p>
    </div>
    <div class="rows will-animate">
${others}
    </div>
  </section>

${footer({ depth: 0 })}`;
}

/* ─── Project detail page ───────────────────────────────────────── */

function projectPage(p) {
  const cat = catBySlug[p.category];
  const siblings = byCategory(p.category);
  const idx = siblings.findIndex(s => s.slug === p.slug);
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1];

  const spec = [
    p.role && ['Role', p.role],
    p.company && ['Context', p.company],
    p.period && ['Timeline', p.period],
    ...(p.meta || []),
  ].filter(Boolean).map(([k, v]) =>
    `      <div>
        <dt>${esc(k)}</dt>
        <dd>${esc(v)}</dd>
      </div>`
  ).join('\n');

  const imgClass = [
    p.imageFit === 'contain' ? 'is-contain' : '',
    p.imagePosition === 'top' ? 'is-top' : '',
  ].filter(Boolean).join(' ');

  // A demo video replaces the screenshot. preload="none" so the page never
  // pulls the file until someone presses play; the poster stands in until then.
  // An optional vertical cut takes its place on phones (see .shot-pair).
  const vertical = p.video && p.videoVertical
    ? `
    <figure class="shot shot--video shot--vertical">
      <video controls playsinline preload="none"${p.videoVerticalPoster ? ` poster="../${p.videoVerticalPoster}"` : ''} aria-label="${esc(p.videoVerticalCaption || p.title + ' vertical video')}">
        <source src="../${p.videoVertical}" type="video/mp4">
      </video>${p.videoVerticalCaption ? `
      <figcaption>${esc(p.videoVerticalCaption)}</figcaption>` : ''}
    </figure>`
    : '';
  const shot = p.video
    ? `  <section class="sheet will-animate${vertical ? ' shot-pair' : ''}">
    <figure class="shot shot--video">
      <video controls playsinline preload="none"${p.image ? ` poster="../${p.image}"` : ''} aria-label="${esc(p.videoCaption || p.title + ' demo')}">
        <source src="../${p.video}" type="video/mp4">
      </video>${p.videoCaption ? `
      <figcaption>${esc(p.videoCaption)}</figcaption>` : ''}
    </figure>${vertical}
  </section>\n\n`
    : p.image
    ? `  <section class="sheet will-animate">
    <figure class="shot">
      <img${imgClass ? ` class="${imgClass}"` : ''} src="../${p.image}"${dims(p.image)} alt="${esc(p.title)}" fetchpriority="high">
    </figure>
  </section>\n\n`
    : '';

  const award = p.award
    ? `      <div class="notice will-animate">
        <div>
          <p>${esc(p.award.title)}</p>
          <p>${esc(p.award.text)}</p>
        </div>
      </div>\n\n`
    : '';

  const body = p.sections.map(s =>
    `      <section class="will-animate">
        <h2>${esc(s.heading)}</h2>
        <ul>
${s.bullets.map(b => `          <li><span>${esc(b)}</span></li>`).join('\n')}
        </ul>
      </section>`
  ).join('\n\n');

  // Leader dots need a figure on the right to lead to; a bare stack of tools
  // reads better as chips.
  const techChips = p.tech
    .map(t => `<span class="chip">${esc(t)}</span>`)
    .join('');

  const links = p.links.length
    ? p.links.map(l => {
        const icon = l.icon.startsWith('fa-brands') ? l.icon : `fa-solid ${l.icon}`;
        return `          <a class="btn" href="${l.url}" target="_blank" rel="noopener">
            <i class="${icon}" aria-hidden="true"></i> ${esc(l.label)}
          </a>`;
      }).join('\n')
    : `          <p class="card__desc" style="margin:0">Private project — the code and the product stay with the client.</p>`;

  const status = p.badge
    ? `\n        <span class="status${statusClass(p.badge)}">${esc(p.badge)}</span>`
    : '';

  const navPair = (item, dir) => {
    if (!item) return `      <span></span>`;
    const isNext = dir === 'next';
    return `      <a href="${item.slug}.html"${isNext ? ' class="next"' : ''}>
        <span class="dir">${isNext ? 'Next' : 'Previous'}</span>
        <span class="to">${esc(item.title)}</span>
      </a>`;
  };

  const pageUrl = `${SITE}/projects/${p.slug}.html`;
  const projSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${pageUrl}#work`,
        url: pageUrl,
        name: p.title,
        headline: p.tagline,
        description: p.summary,
        image: `${SITE}/${p.image || ogImageFor(p.slug)}`,
        keywords: (p.tech || []).join(', '),
        genre: cat.title,
        author: { '@id': PERSON_ID },
        ...(isOrg(p.company) ? { sourceOrganization: { '@type': 'Organization', name: p.company } } : {}),
      },
      breadcrumbs([['Home', ''], [cat.title, `${cat.slug}.html`], [p.title, `projects/${p.slug}.html`]]),
    ],
  };

  return `${head({
    title: `${p.title} – Case Study | Juan Pablo Salazar`,
    description: p.summary, depth: 1, url: `projects/${p.slug}.html`,
    image: ogImageFor(p.slug), imageAlt: `${p.title} – ${p.tagline}`, type: 'article', schema: projSchema,
  })}
<body>

${header({ depth: 1 })}

  <section class="sheet doc-head">
    <a class="backlink" href="../${cat.slug}.html"><span aria-hidden="true">←</span> ${esc(cat.title)}</a>
    <div class="intro" style="margin-top:1.25rem">
      <div class="hero__status">
        <span class="status">${esc(cat.title)}</span>${status}
      </div>
      <h1 class="h1">${esc(p.title)}</h1>
      <p class="lede" style="margin-top:1.1rem;max-width:48ch">${esc(p.tagline)}</p>
      <dl class="spec">
${spec}
      </dl>
    </div>
  </section>

${shot}  <section class="sheet block">
    <div class="case">

      <div>
${award}      <section class="will-animate">
          <h2>Overview</h2>
          <p>${esc(p.summary)}</p>
        </section>

${body}
      </div>

      <aside>
        <div class="panel will-animate">
          <p class="panel__title">Built with</p>
          <div class="chips">${techChips}</div>
        </div>

        <div class="panel will-animate">
          <p class="panel__title">Links</p>
${links}
        </div>
      </aside>

    </div>
  </section>

  <section class="sheet block">
    <div class="block__head will-animate" style="margin-bottom:0">
      <p class="eyebrow">More in ${esc(cat.title)}</p>
    </div>
    <div class="pager will-animate">
${navPair(prev, 'prev')}
${navPair(next, 'next')}
    </div>
    <div class="btn-row will-animate" style="margin-top:1rem">
      <a class="btn btn--ghost" href="../${cat.slug}.html">All ${esc(cat.title)}</a>
    </div>
  </section>

${footer({ depth: 1 })}`;
}


/* ─── 404 ───────────────────────────────────────────────────────── */

function notFoundPage() {
  const page = head({
    title: 'Page not found – Juan Pablo Salazar',
    description: 'This page does not exist. Browse the portfolio of Juan Pablo Salazar, software engineer in New York.',
    depth: 0, url: '404.html', robots: 'noindex, follow',
  });
  // Root-absolute: this page is served at whatever path was missing.
  const abs = html => html.replace(/(href|src)="(?!https?:|#|\/)/g, '$1="/');
  return abs(`${page}
<body>

${header({ depth: 0 })}

  <section class="sheet doc-head">
    <div class="intro" style="margin-top:1.25rem">
      <p class="eyebrow">404</p>
      <h1 class="h1">This page doesn't exist.</h1>
      <p class="lede" style="margin-top:1.1rem;max-width:54ch">The link may be old, or the page moved. Everything on the site is one click from here.</p>
      <div class="btn-row" style="margin-top:1.5rem">
        <a class="btn" href="index.html">Back to home</a>
${categories.map(c => `        <a class="btn btn--ghost" href="${c.slug}.html">${esc(c.title)}</a>`).join('\n')}
      </div>
    </div>
  </section>

${footer({ depth: 0 })}`);
}


/* ─── Run ───────────────────────────────────────────────────────── */

fs.mkdirSync(path.join(ROOT, 'projects'), { recursive: true });

let count = 0;
for (const cat of categories) {
  fs.writeFileSync(path.join(ROOT, `${cat.slug}.html`), categoryPage(cat));
  console.log(`  ✓ ${cat.slug}.html`);
  count++;
}
for (const p of projects) {
  fs.writeFileSync(path.join(ROOT, 'projects', `${p.slug}.html`), projectPage(p));
  console.log(`  ✓ projects/${p.slug}.html`);
  count++;
}

/* 404 page. GitHub Pages serves /404.html for any missing path, so asset
   and nav links are root-absolute here (the page can render at any depth). */
fs.writeFileSync(path.join(ROOT, '404.html'), notFoundPage());
console.log('  ✓ 404.html');

/* sitemap.xml + robots.txt. Every indexable page, home first. No <lastmod>:
   a build-time date would change on every run and tell crawlers nothing. */
const urls = ['', ...categories.map(c => `${c.slug}.html`), ...projects.map(p => `projects/${p.slug}.html`)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`  ✓ sitemap.xml (${urls.length} URLs), robots.txt`);

const indexPath = path.join(ROOT, 'index.html');
const index = fs.readFileSync(indexPath, 'utf8')
  .replace(/assets\/(site\.(?:css|js))(?:\?v=[0-9a-f]+)?"/g, (_, f) => `${asset('', f)}"`);
fs.writeFileSync(indexPath, index);
console.log('  ✓ index.html (asset versions)');

console.log(`\n${count} pages written.`);
