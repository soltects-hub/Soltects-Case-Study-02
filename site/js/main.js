/* VOLTERRA ENERGY — shared site controller. Progressive enhancement: all content is
   visible without JS; this file only adds motion, interaction, and the 3D hero. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const gsapReady = typeof window.gsap !== 'undefined';
if (gsapReady && window.ScrollTrigger) {
  window.gsap.registerPlugin(window.ScrollTrigger);
}

/* ---------- Header solid-on-scroll ---------- */
function initHeader() {
  const header = document.querySelector('.header-volt');
  if (!header) return;
  const hasHero = document.querySelector('.hero-volt');
  // Pages with no hero (about, contact, projects, legal) are rendered with
  // data-solid="true" in markup because there's no dark backdrop under the
  // header for transparent text to sit on — that state must never be
  // toggled off by scroll position, or the header silently becomes
  // low-contrast ivory-on-ivory.
  if (!hasHero) return;
  const threshold = Math.min(window.innerHeight * 0.6, 420);
  function update() {
    header.setAttribute('data-solid', window.scrollY > threshold ? 'true' : 'false');
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Nav overlay ---------- */
function initNav() {
  const toggle = document.querySelector('.menu-toggle-volt');
  const overlay = document.getElementById('nav-overlay');
  const close = overlay && overlay.querySelector('.nav-overlay-volt__close');
  if (!toggle || !overlay) return;
  function open() {
    overlay.setAttribute('data-open', 'true');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const firstLink = overlay.querySelector('a');
    if (firstLink) firstLink.focus();
  }
  function closeNav() {
    overlay.setAttribute('data-open', 'false');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    toggle.focus();
  }
  toggle.addEventListener('click', () => {
    overlay.getAttribute('data-open') === 'true' ? closeNav() : open();
  });
  if (close) close.addEventListener('click', closeNav);
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });
}

/* ---------- Scroll reveals ---------- */
// A revealed section may carry a Ken Burns-style zoom image (.cine-zoom-volt or
// .cine-band-volt) — this finds it so the zoom can ride the same ScrollTrigger
// as the section's own fade/rise, instead of a second, independently-timed pass.
function zoomTargetFor(el) {
  if (el.matches('.cine-band-volt')) return el.querySelector('.cine-band-volt__img');
  if (el.matches('.cine-zoom-volt')) return el.querySelector('img');
  const nested = el.querySelector('.cine-zoom-volt img, .cine-band-volt__img');
  return nested || null;
}

function initReveals() {
  const items = document.querySelectorAll('[data-reveal-volt]');
  if (!items.length) return;
  if (!gsapReady || reduceMotion) {
    items.forEach((el) => {
      el.style.opacity = '1';
      const img = zoomTargetFor(el);
      if (img) img.style.transform = 'none';
    });
    return;
  }
  const tweens = new Map();
  items.forEach((el) => {
    const img = zoomTargetFor(el);
    if (img) window.gsap.set(img, { scale: 1.22 });
    const tl = window.gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
    // Intentionally animates opacity (not GSAP's autoAlpha): autoAlpha also
    // toggles visibility:hidden pre-reveal, which removes focusable children
    // from the tab order entirely — a keyboard user tabbing to this section
    // before it scrolls into view would have it (and everything in it)
    // silently skipped. Plain opacity keeps it focusable throughout.
    tl.fromTo(el,
      { opacity: 0, y: el.getAttribute('data-reveal-volt') === 'rise' ? 48 : 0 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      0
    );
    if (img) tl.to(img, { scale: 1, duration: 1.6, ease: 'power2.out' }, 0);
    tweens.set(el, tl);
  });
  // Safety net: if focus still lands inside a section before ScrollTrigger
  // has fired (e.g. an instant, non-scroll-event jump), force it to its
  // fully revealed state immediately rather than leaving it mid-fade.
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest('[data-reveal-volt]');
    if (el && tweens.has(el)) {
      tweens.get(el).progress(1);
    }
  });
}

/* ---------- Parallax depth (hero art, cinematic image bands) ---------- */
function initParallax() {
  const items = document.querySelectorAll('[data-cine-parallax]');
  if (!items.length || !gsapReady || reduceMotion) return;
  items.forEach((el) => {
    const factor = parseFloat(el.getAttribute('data-cine-parallax')) || 0.1;
    const section = el.closest('section') || el.parentElement;
    window.gsap.to(el, {
      yPercent: factor * 100,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });
}

/* ---------- Split-text headline reveal ---------- */
// Wraps each word of an element's text in nested spans (outer: overflow-hidden
// clip window; inner: the element GSAP actually moves) while preserving any
// inline markup inside it (e.g. the <em> in the hero headline). Progressive
// enhancement only: CSS only hides the inner spans pre-reveal when html.js-volt
// is present, so a no-JS visit (where this never runs) always sees plain text.
function splitWords(root) {
  function wrapTextNode(node) {
    const parts = node.textContent.split(/(\s+)/);
    const frag = document.createDocumentFragment();
    parts.forEach((part) => {
      if (part === '') return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
      } else {
        const outer = document.createElement('span');
        outer.className = 'split-volt__word';
        const inner = document.createElement('span');
        inner.textContent = part;
        outer.appendChild(inner);
        frag.appendChild(outer);
      }
    });
    node.replaceWith(frag);
  }
  function walk(node) {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) wrapTextNode(child);
      else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    });
  }
  walk(root);
}

function initSplitText() {
  const items = document.querySelectorAll('[data-split-volt]');
  if (!items.length || !gsapReady || reduceMotion) return;
  items.forEach((el) => {
    splitWords(el);
    const words = el.querySelectorAll('.split-volt__word > span');
    if (!words.length) return;
    window.gsap.to(words, {
      y: '0%', duration: 1, ease: 'power3.out', stagger: 0.025,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });
}

/* ---------- Energy-flow progress rail (homepage) ---------- */
function initEnergyTrail() {
  const fill = document.querySelector('[data-energy-trail]');
  if (!fill || reduceMotion) return;
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    fill.style.height = `${pct * 100}%`;
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

/* ---------- Custom cursor (pointer: fine only) ---------- */
function initCursor() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const cursor = document.querySelector('.cursor-volt');
  if (!cursor) return;
  document.documentElement.classList.add('has-cursor-volt');
  const label = cursor.querySelector('.cursor-volt__label');
  window.addEventListener('pointermove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  }, { passive: true });
  document.querySelectorAll('a, button, [data-gallery-track]').forEach((el) => {
    el.addEventListener('pointerenter', () => {
      cursor.setAttribute('data-active', 'true');
      if (label) label.textContent = el.hasAttribute('data-gallery-track') ? 'Drag' : 'View';
    });
    el.addEventListener('pointerleave', () => cursor.removeAttribute('data-active'));
  });
}

/* ---------- Energy Ecosystem Explorer ---------- */
function initEcosystem() {
  const nodes = document.querySelectorAll('.ecosystem-volt__node');
  if (!nodes.length) return;
  const panel = document.querySelector('[data-panel]');
  const panelText = document.querySelector('[data-panel-text]');
  const copy = {
    solar: 'Solar panels generate power during daylight hours. Surplus is routed to storage or export rather than wasted.',
    storage: 'Batteries hold surplus solar power for use after dark, during outages, or at peak pricing hours.',
    ev: 'Vehicle charging draws from solar and storage first, falling back to grid power only when needed.',
    usage: 'Software shifts flexible loads — like EV charging or water heating — toward the cheapest, cleanest hours.'
  };
  function select(node) {
    nodes.forEach((n) => n.setAttribute('aria-selected', n === node ? 'true' : 'false'));
    const key = node.getAttribute('data-node');
    document.querySelectorAll('.ecosystem-volt__path').forEach((p) => {
      p.setAttribute('data-active', p.getAttribute('data-path') === key ? 'true' : 'false');
    });
    if (panel && panelText) {
      panel.setAttribute('data-open', 'true');
      panelText.textContent = copy[key] || '';
    }
  }
  nodes.forEach((node) => node.addEventListener('click', () => select(node)));
  select(nodes[0]);
}

/* ---------- Project gallery drag-to-scroll ---------- */
function initGallery() {
  const track = document.querySelector('[data-gallery-track]');
  if (!track) return;
  let isDown = false, startX = 0, scrollStart = 0;
  track.addEventListener('pointerdown', (e) => {
    isDown = true;
    track.classList.add('is-dragging');
    startX = e.clientX;
    scrollStart = track.scrollLeft;
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    track.scrollLeft = scrollStart - (e.clientX - startX);
  });
  function release() { isDown = false; track.classList.remove('is-dragging'); }
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
  const prev = document.querySelector('[data-gallery-prev]');
  const next = document.querySelector('[data-gallery-next]');
  const step = () => Math.min(420, track.clientWidth * 0.8);
  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

/* ---------- Pinned process timeline ---------- */
function initProcess() {
  const section = document.querySelector('.process-volt');
  const track = document.querySelector('[data-process-track]');
  const progressBar = document.querySelector('[data-process-progress]');
  if (!section || !track) return;
  if (!gsapReady || reduceMotion || window.innerWidth <= 860) return;
  const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
  window.gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${distance() + window.innerHeight}`,
      scrub: 0.3,
      pin: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => { if (progressBar) progressBar.style.width = `${self.progress * 100}%`; }
    }
  });
}

/* ---------- Solar savings calculator ---------- */
function initCalculator() {
  const calc = document.querySelector('[data-calculator]');
  if (!calc) return;
  const bill = calc.querySelector('[data-calc-bill]');
  const sun = calc.querySelector('[data-calc-sun]');
  const run = calc.querySelector('[data-calc-run]');
  const result = calc.querySelector('[data-calc-result]');
  const output = calc.querySelector('[data-calc-output]');
  if (!run) return;
  run.addEventListener('click', () => {
    const monthlyBill = parseFloat(bill.value) || 175;
    const exposure = parseFloat(sun.value) || 0.75;
    const annualBill = monthlyBill * 12;
    const low = Math.round(annualBill * 0.45 * exposure / 50) * 50;
    const high = Math.round(annualBill * 0.75 * exposure / 50) * 50;
    output.textContent = `$${low.toLocaleString()}–$${high.toLocaleString()} / year`;
    result.hidden = false;
  });
}

/* ---------- Multi-step consultation form ---------- */
function initConsultForm() {
  const form = document.querySelector('[data-consult-form]');
  if (!form) return;
  const panels = Array.from(form.querySelectorAll('[data-step]'));
  const labels = Array.from(form.querySelectorAll('[data-step-label]'));
  const typeButtons = form.querySelectorAll('[data-type-btn]');
  const nextButtons = form.querySelectorAll('[data-step-next]');
  const backButtons = form.querySelectorAll('[data-step-back]');
  let current = 0;

  function show(index) {
    current = index;
    panels.forEach((p, i) => p.setAttribute('data-active', i === index ? 'true' : 'false'));
    labels.forEach((l, i) => {
      l.setAttribute('data-current', i === index ? 'true' : 'false');
      l.setAttribute('data-done', i < index ? 'true' : 'false');
    });
  }
  typeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      typeButtons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      const hidden = form.querySelector('[data-property-type]');
      if (hidden) hidden.value = btn.getAttribute('data-type-btn');
    });
  });
  nextButtons.forEach((btn) => btn.addEventListener('click', () => show(Math.min(current + 1, panels.length - 1))));
  backButtons.forEach((btn) => btn.addEventListener('click', () => show(Math.max(current - 1, 0))));
  show(0);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = form.querySelector('[data-form-status]');
    const submitBtn = form.querySelector('[data-form-submit]');
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email) {
      if (status) { status.textContent = 'Please complete your name and email before submitting.'; status.setAttribute('data-state', 'error'); }
      return;
    }
    if (submitBtn) submitBtn.disabled = true;
    if (status) { status.textContent = 'Submitting…'; status.removeAttribute('data-state'); }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        if (status) { status.textContent = json.message || 'Thank you — we will be in touch shortly.'; status.setAttribute('data-state', 'success'); }
        form.reset();
        show(0);
      } else {
        if (status) { status.textContent = json.message || 'Something went wrong. Please try again.'; status.setAttribute('data-state', 'error'); }
      }
    } catch (err) {
      if (status) { status.textContent = 'This concept demo could not reach the server. Please try again.'; status.setAttribute('data-state', 'error'); }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* ---------- Floating CTA + cookie consent ---------- */
function initFloatingUI() {
  const cta = document.querySelector('[data-floating-cta]');
  const cookie = document.querySelector('[data-cookie-consent]');
  const acceptBtn = document.querySelector('[data-cookie-accept]');
  const seen = (() => { try { return localStorage.getItem('volterra-cookie-seen') === '1'; } catch (e) { return false; } })();

  if (cta) {
    function updateCta() {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 200;
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      cta.setAttribute('data-visible', pastHero && !nearBottom ? 'true' : 'false');
    }
    updateCta();
    window.addEventListener('scroll', updateCta, { passive: true });
  }
  if (cookie && !seen) {
    setTimeout(() => cookie.setAttribute('data-visible', 'true'), 1200);
  }
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      cookie.setAttribute('data-visible', 'false');
      try { localStorage.setItem('volterra-cookie-seen', '1'); } catch (e) {}
    });
  }
}

/* ---------- 3D hero scene (progressive, desktop + capable devices only) ---------- */
async function initHeroScene() {
  const canvas = document.querySelector('.hero-volt__canvas');
  if (!canvas) return;
  if (reduceMotion) return;
  if (window.innerWidth < 768) return; // simplified/static art on mobile per load contract
  if (!window.matchMedia('(min-width: 768px)').matches) return;
  try {
    const mod = await import('/js/hero-scene.js');
    if (mod && typeof mod.initHeroScene === 'function') {
      mod.initHeroScene(canvas);
    }
  } catch (err) {
    // Graceful fallback: static hero art (already visible underneath) remains.
    console.warn('Hero 3D scene unavailable, using static art fallback.', err);
  }
}

initHeader();
initNav();
initReveals();
initSplitText();
initParallax();
initEnergyTrail();
initCursor();
initEcosystem();
initGallery();
initProcess();
initCalculator();
initConsultForm();
initFloatingUI();
initHeroScene();

// DOM mutations from initSplitText() (and the custom webfonts loading in) can
// shift element positions after ScrollTrigger first measured them; one refresh
// once layout has settled keeps every trigger's start/end position accurate.
if (gsapReady && window.ScrollTrigger) {
  window.ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => window.ScrollTrigger.refresh());
  }
}
