// ─── Year ───────────────────────────────────────
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ─── Mobile drawer ──────────────────────────────
const menuBtn = document.getElementById('menuBtn');
const drawer = document.getElementById('drawer');

function closeDrawer() {
  if (!drawer) return;
  drawer.style.maxHeight = '0px';
  menuBtn?.setAttribute('aria-expanded', 'false');
}

menuBtn?.addEventListener('click', () => {
  const open = drawer.style.maxHeight && drawer.style.maxHeight !== '0px';
  if (open) return closeDrawer();
  drawer.style.maxHeight = drawer.scrollHeight + 'px';
  menuBtn.setAttribute('aria-expanded', 'true');
});

drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

// The drawer floats over the page, so a tap outside it should close it.
document.addEventListener('click', (e) => {
  if (menuBtn?.getAttribute('aria-expanded') !== 'true') return;
  if (drawer.contains(e.target) || menuBtn.contains(e.target)) return;
  closeDrawer();
});

// ─── Scroll reveal ──────────────────────────────
// Styles are local now, so a single observer pass measures a settled layout.
const targets = document.querySelectorAll('.will-animate');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      observer.unobserve(e.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
} else {
  targets.forEach(el => el.classList.add('is-in'));
}

// ─── Parallax bands ─────────────────────────────
// Chrome/Edge drive this from CSS (`animation-timeline: view()`), entirely off
// the main thread. This is the Safari/Firefox fallback: it only observes bands
// that are on screen, and writes one transform per frame.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hasScrollTimeline = CSS.supports('animation-timeline: view()');
const bandMedia = document.querySelectorAll('.band__media');

if (bandMedia.length && !hasScrollTimeline && !reducedMotion.matches) {
  const TRAVEL = 10;            // ±% of the media box — matches the CSS keyframes
  const visible = new Set();
  let queued = false;

  const place = (el) => {
    const r = el.parentElement.getBoundingClientRect();
    // 0 when the band is entering at the bottom, 1 when it has fully left the top
    const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
    const clamped = Math.min(Math.max(progress, 0), 1);
    el.style.transform = `translate3d(0, ${(0.5 - clamped) * TRAVEL * 2}%, 0)`;
  };

  const frame = () => {
    queued = false;
    visible.forEach(place);
  };

  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  };

  const bandObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { visible.add(e.target); place(e.target); }
      else visible.delete(e.target);
    });
    if (visible.size) onScroll();
  }, { rootMargin: '10% 0px' });

  bandMedia.forEach(el => bandObserver.observe(el));
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

// ─── Hero particle field ────────────────────────
// Particles drift, link up when they're close, and lean toward the cursor.
// Sized to the hero (not the window), DPR-aware, and parked while off screen.
const heroCanvas = document.getElementById('heroCanvas');

if (heroCanvas && !reducedMotion.matches) {
  const ctx = heroCanvas.getContext('2d');

  const MAX_DISTANCE = 120;
  const MOUSE_RADIUS = 150;
  const MOUSE_RADIUS_SQ = MOUSE_RADIUS * MOUSE_RADIUS;
  const PULL = 0.02;
  const DENSITY = 1 / 11000;   // particles per px² — keeps phones honest
  const MAX_PARTICLES = 110;

  const INK = '200, 214, 240';
  const ACCENT = '138, 176, 255';

  let particles = [];
  let w = 0, h = 0, frame = null;
  const mouse = { x: null, y: null };

  class Particle {
    constructor(x, y, dx, dy, size, color) {
      this.x = x; this.y = y;
      this.dx = dx; this.dy = dy;
      this.size = size; this.color = color;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    update() {
      this.x += this.dx;
      this.y += this.dy;

      // Bounce off the edges
      if (this.x < 0 || this.x > w) this.dx = -this.dx;
      if (this.y < 0 || this.y > h) this.dy = -this.dy;

      // Lean toward the cursor. `!== null` rather than a truthy test, so a
      // cursor sitting exactly on x=0 or y=0 still counts.
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        if (dx * dx + dy * dy < MOUSE_RADIUS_SQ) {
          this.x -= dx * PULL;
          this.y -= dy * PULL;
        }
      }

      this.draw();
    }
  }

  function init() {
    const count = Math.min(MAX_PARTICLES, Math.round(w * h * DENSITY));
    particles = [];
    for (let i = 0; i < count; i++) {
      // One accent in four; the rest are ink. Matches the rest of the page.
      const color = i % 4 === 0
        ? `rgba(${ACCENT}, .55)`
        : `rgba(${INK}, .32)`;
      particles.push(new Particle(
        Math.random() * w,
        Math.random() * h,
        (Math.random() - 0.5) * 0.7,
        (Math.random() - 0.5) * 0.7,
        Math.random() * 1.4 + 1,
        color
      ));
    }
  }

  // ~100 particles is ~5,000 pairs a frame. A beginPath/stroke per pair is
  // thousands of draw calls and starves the main thread badly enough to stall
  // the page's CSS transitions. So: reject on squared distance (no sqrt for the
  // pairs that fail), then bucket the survivors by opacity and stroke each
  // bucket as ONE path — a handful of draw calls instead of thousands.
  const BUCKETS = 4;
  const MAX_DISTANCE_SQ = MAX_DISTANCE * MAX_DISTANCE;
  const buckets = Array.from({ length: BUCKETS }, () => []);

  function connectParticles() {
    for (let i = 0; i < BUCKETS; i++) buckets[i].length = 0;

    for (let a = 0; a < particles.length; a++) {
      const pa = particles[a];
      for (let b = a + 1; b < particles.length; b++) {
        const pb = particles[b];
        const dx = pa.x - pb.x;
        const dy = pa.y - pb.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < MAX_DISTANCE_SQ) {
          // Nearer pairs land in a higher bucket, so links still fade with gap
          const closeness = 1 - distSq / MAX_DISTANCE_SQ;
          const slot = Math.min(BUCKETS - 1, (closeness * BUCKETS) | 0);
          buckets[slot].push(pa.x, pa.y, pb.x, pb.y);
        }
      }
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < BUCKETS; i++) {
      const seg = buckets[i];
      if (!seg.length) continue;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${INK}, ${(0.055 * (i + 1)).toFixed(3)})`;
      for (let j = 0; j < seg.length; j += 4) {
        ctx.moveTo(seg[j], seg[j + 1]);
        ctx.lineTo(seg[j + 2], seg[j + 3]);
      }
      ctx.stroke();
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => p.update());
    connectParticles();
    frame = requestAnimationFrame(animate);
  }

  function resize() {
    const rect = heroCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    heroCanvas.width = Math.round(w * dpr);
    heroCanvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);   // draw in CSS pixels, render sharp
    init();
  }

  const start = () => { if (!frame) frame = requestAnimationFrame(animate); };
  const stop = () => { cancelAnimationFrame(frame); frame = null; };

  window.addEventListener('mousemove', (e) => {
    const rect = heroCanvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }, { passive: true });

  window.addEventListener('mouseout', () => { mouse.x = null; mouse.y = null; });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }, { passive: true });

  // Don't burn a frame loop on a hero nobody is looking at
  new IntersectionObserver(([entry]) => {
    entry.isIntersecting ? start() : stop();
  }).observe(heroCanvas);

  resize();
  start();
}

// ─── Back to top ────────────────────────────────
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('is-shown', window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ─── "Now" carousel ─────────────────────────────
// The track is a native scroll-snap row: swipe, trackpad and keyboard all work
// without this. JS only adds prev/next buttons and the "1 / 3" counter, and
// reads the current slide from an IntersectionObserver rather than scroll math.
const nowTrack = document.getElementById('nowTrack');
if (nowTrack && 'IntersectionObserver' in window) {
  const slides = [...nowTrack.querySelectorAll('.slide')];
  const prev = document.getElementById('nowPrev');
  const next = document.getElementById('nowNext');
  const index = document.getElementById('nowIndex');
  let current = 0;

  document.querySelector('.now__controls')?.removeAttribute('hidden');

  const go = (i) => {
    const target = slides[Math.max(0, Math.min(i, slides.length - 1))];
    nowTrack.scrollTo({
      left: target.offsetLeft - nowTrack.offsetLeft,
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
  };

  prev?.addEventListener('click', () => go(current - 1));
  next?.addEventListener('click', () => go(current + 1));

  const nowObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      current = slides.indexOf(e.target);
      if (index) index.textContent = current + 1;
      if (prev) prev.disabled = current === 0;
      if (next) next.disabled = current === slides.length - 1;
    });
  }, { root: nowTrack, threshold: 0.6 });

  slides.forEach(s => nowObserver.observe(s));
}
