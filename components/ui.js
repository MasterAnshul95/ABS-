/* ===========================================================
   ui.js — shared helpers & small UI atoms (reused everywhere)
   =========================================================== */
(function (ns) {
  // Base path: pages live in /pages/, root pages at /. Computed once.
  ns.base = window.location.pathname.includes('/pages/') ? '../' : '';

  // Resolve an href from JSON to the current page depth.
  ns.href = function (href) {
    if (!href) return '#';
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
    return ns.base + href;
  };

  // Safe deep getter: get(obj, 'a.b.c')
  ns.get = function (obj, path) {
    return path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  };

  // Section heading block (eyebrow + title + optional lead), reused on every section.
  ns.sectionHead = function ({ eyebrow, title, lead, align = 'center', light = false }) {
    const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
    const titleColor = light ? 'text-white' : 'text-zinc-900';
    return `
      <div class="max-w-2xl ${alignCls} reveal">
        ${eyebrow ? `<span class="eyebrow justify-${align === 'center' ? 'center' : 'start'}">
          <span class="w-6 h-px bg-amber-500"></span>${eyebrow}</span>` : ''}
        <h2 class="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-4 ${titleColor}">${title}</h2>
        ${lead ? `<p class="mt-4 text-base sm:text-lg text-[var(--muted)] leading-relaxed">${lead}</p>` : ''}
      </div>`;
  };

  // Star rating row.
  ns.stars = function (n = 5) {
    let s = '';
    for (let i = 0; i < 5; i++) {
      s += `<span class="${i < n ? 'text-amber-400' : 'text-zinc-700'}">${ns.icon('star', 'w-4 h-4 fill-current')}</span>`;
    }
    return `<div class="flex gap-0.5">${s}</div>`;
  };

  // Count-up helper used by stats (animated by GSAP on scroll).
  ns.formatNumber = (n) => n.toLocaleString('en-IN');

  // Branded SVG placeholder (data URI) shown if an external image fails.
  ns.placeholder = function (label = 'AB Mec') {
    const safe = String(label).replace(/[<&]/g, '').slice(0, 40);
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='#ffffff'/><stop offset='1' stop-color='#eceef2'/></linearGradient></defs>
      <rect width='800' height='600' fill='url(#g)'/>
      <circle cx='400' cy='250' r='70' fill='none' stroke='#ea7a0c' stroke-width='6' opacity='0.55'/>
      <circle cx='400' cy='250' r='22' fill='#ea7a0c' opacity='0.8'/>
      <text x='400' y='380' fill='#14171c' font-family='Sora,Arial' font-size='34' font-weight='700' text-anchor='middle'>${safe}</text>
      <text x='400' y='420' fill='#5b616b' font-family='Inter,Arial' font-size='18' text-anchor='middle'>AB Mec · Industrial Spares</text>
    </svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  };

  // Attach a fallback to every <img> so a dead URL never shows a broken icon.
  ns.installImageFallbacks = function () {
    document.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fbBound) return;
      img.dataset.fbBound = '1';
      const swap = () => {
        if (img.dataset.fbDone) return;
        img.dataset.fbDone = '1';
        img.src = ns.placeholder(img.alt || 'AB Mec');
      };
      if (img.complete && img.naturalWidth === 0 && img.src) swap();
      img.addEventListener('error', swap);
    });
  };
})(window.ABMEC = window.ABMEC || {});
