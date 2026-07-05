/* ===========================================================
   widgets.js — interactive UI: tabs + carousels.
   Generic & reusable: driven by data-attributes, no per-page code.
   =========================================================== */
(function (ns) {
  // ---------- Tabs ----------
  // <div data-tabs>
  //   <button data-tab="id">…</button> …
  //   <div data-panel="id">…</div> …
  ns.initTabs = function () {
    document.querySelectorAll('[data-tabs]').forEach((root) => {
      const btns = root.querySelectorAll('[data-tab]');
      const panels = root.querySelectorAll('[data-panel]');
      const activate = (id) => {
        btns.forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
        panels.forEach((p) => p.classList.toggle('active', p.dataset.panel === id));
        // recompute carousels inside the now-visible panel (width was 0 while hidden)
        requestAnimationFrame(() => {
          const active = root.querySelector(`[data-panel="${id}"]`);
          active && active.querySelectorAll('[data-carousel]').forEach((c) => c._carRefresh && c._carRefresh());
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        });
      };
      btns.forEach((b) => b.addEventListener('click', () => activate(b.dataset.tab)));
      if (btns[0]) activate(btns[0].dataset.tab);
    });
  };

  // ---------- Carousels ----------
  // <div data-carousel> … <div data-track>slides</div>
  //   <button data-prev></button><button data-next></button>
  //   <div data-dots></div> </div>
  ns.initCarousels = function () {
    document.querySelectorAll('[data-carousel]').forEach((root) => {
      if (root.dataset.carInit) return;
      root.dataset.carInit = '1';
      const track = root.querySelector('[data-track]');
      const prev = root.querySelector('[data-prev]');
      const next = root.querySelector('[data-next]');
      const dotsWrap = root.querySelector('[data-dots]');
      if (!track) return;

      const page = () => Math.max(1, Math.round(track.clientWidth));
      const pages = () => Math.max(1, Math.ceil((track.scrollWidth - 2) / page()));

      const buildDots = () => {
        if (!dotsWrap) return;
        dotsWrap.innerHTML = '';
        for (let i = 0; i < pages(); i++) {
          const d = document.createElement('button');
          d.className = 'car-dot' + (i === 0 ? ' active' : '');
          d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
          d.addEventListener('click', () => track.scrollTo({ left: i * page(), behavior: 'smooth' }));
          dotsWrap.appendChild(d);
        }
      };

      const update = () => {
        const idx = Math.round(track.scrollLeft / page());
        if (dotsWrap) dotsWrap.querySelectorAll('.car-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
        if (prev) prev.disabled = track.scrollLeft < 8;
        if (next) next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
      };

      prev && prev.addEventListener('click', () => track.scrollBy({ left: -page(), behavior: 'smooth' }));
      next && next.addEventListener('click', () => track.scrollBy({ left: page(), behavior: 'smooth' }));
      track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
      window.addEventListener('resize', () => { buildDots(); update(); });

      root._carRefresh = () => { buildDots(); update(); };
      buildDots();
      update();
    });
  };

  ns.initWidgets = function () {
    ns.initTabs();
    ns.initCarousels();
  };
})(window.ABMEC = window.ABMEC || {});
