/* ===========================================================
   fx.js — the "unique" interactive layer:
   custom cursor · magnetic buttons · scroll progress ·
   scroll-velocity skew · heading marks · preloader counter.
   All progressive-enhancement & guarded for touch/reduced-motion.
   =========================================================== */
(function (ns) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;

  // ---- Preloader counter (runs early) ----
  ns.initPreloader = function () {
    const loader = document.getElementById('page-loader');
    if (!loader || loader.querySelector('#loader-count')) return;
    const c = document.createElement('div');
    c.id = 'loader-count';
    c.innerHTML = '0<span>%</span>';
    loader.insertBefore(c, loader.firstChild);
    let v = 0;
    const tick = () => {
      if (loader.classList.contains('hidden')) return;
      v = Math.min(100, v + Math.max(1, (100 - v) * 0.08));
      c.innerHTML = Math.round(v) + '<span>%</span>';
      if (v < 100) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // ---- Scroll progress bar ----
  function scrollProgress() {
    const bar = document.createElement('div');
    bar.id = 'scroll-progress';
    document.body.appendChild(bar);
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  // ---- Custom cursor (fine pointer only) ----
  function customCursor() {
    document.documentElement.classList.add('has-cursor');
    const dot = document.createElement('div'); dot.className = 'cursor-dot';
    const ring = document.createElement('div'); ring.className = 'cursor-ring';
    const label = document.createElement('div'); label.className = 'cursor-label';
    document.body.append(dot, ring, label);

    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
      label.style.left = mx + 'px'; label.style.top = (my + 34) + 'px';
    });
    const loop = () => { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); };
    loop();

    const GROW = 'a,button,.car-arrow,.tab-btn,.bento-tile,.card,[data-cursor-label]';
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest(GROW);
      if (!t) return;
      ring.classList.add('grow');
      const txt = t.getAttribute('data-cursor-label');
      if (txt) { label.textContent = txt; label.style.opacity = '1'; }
    });
    document.addEventListener('mouseout', (e) => {
      if (!e.target.closest(GROW)) return;
      ring.classList.remove('grow'); label.style.opacity = '0';
    });
    window.addEventListener('mousedown', () => ring.classList.add('tiny'));
    window.addEventListener('mouseup', () => ring.classList.remove('tiny'));
  }

  // ---- Magnetic buttons ----
  function magnetic() {
    document.querySelectorAll('.btn, .car-arrow, #site-header a[aria-label], .side-tab').forEach((el) => {
      const strength = el.classList.contains('btn') ? 0.35 : 0.5;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  // ---- Scroll-velocity skew ----
  function velocitySkew() {
    const els = document.querySelectorAll('[data-skew]');
    if (!els.length) return;
    let last = window.scrollY, skew = 0;
    const loop = () => {
      const y = window.scrollY;
      const v = y - last; last = y;
      const target = Math.max(-7, Math.min(7, v * 0.35));
      skew += (target - skew) * 0.12;
      if (Math.abs(skew) < 0.02) skew = 0;
      els.forEach((el) => { el.style.transform = `skewY(${skew}deg)`; });
      requestAnimationFrame(loop);
    };
    loop();
  }

  // ---- Drag-to-scroll (filmstrip) ----
  function dragScroll() {
    document.querySelectorAll('[data-drag]').forEach((el) => {
      let down = false, startX = 0, startL = 0, moved = 0;
      el.addEventListener('pointerdown', (e) => {
        down = true; moved = 0; startX = e.clientX; startL = el.scrollLeft;
        el.classList.add('dragging'); el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - startX; moved = Math.abs(dx);
        el.scrollLeft = startL - dx;
      });
      const end = () => { down = false; el.classList.remove('dragging'); };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointerleave', end);
      // prevent click navigation right after a drag
      el.addEventListener('click', (e) => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
      // wheel → horizontal
      el.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); }
      }, { passive: false });
    });
  }

  // ---- 3D tilt + glare ----
  function tilt3D() {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      if (el.querySelector(':scope > .glare')) return;
      const glare = document.createElement('div'); glare.className = 'glare'; el.appendChild(glare);
      const max = parseFloat(el.dataset.tilt) || 9;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
        el.style.setProperty('--gx', (px + 0.5) * 100 + '%');
        el.style.setProperty('--gy', (py + 0.5) * 100 + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // ---- Mouse depth parallax (layered hero) ----
  function depthParallax() {
    const layers = document.querySelectorAll('[data-depth]');
    if (!layers.length) return;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    window.addEventListener('mousemove', (e) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    });
    const loop = () => {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      layers.forEach((el) => {
        const d = parseFloat(el.dataset.depth) || 0.2;
        el.style.transform = `translate3d(${(-cx * d * 60).toFixed(1)}px, ${(-cy * d * 60).toFixed(1)}px, 0)`;
      });
      requestAnimationFrame(loop);
    };
    loop();
  }

  // ---- Scroll-driven 3D entrances ----
  function scroll3D() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.utils.toArray('[data-rot3d]').forEach((el) => {
      gsap.fromTo(el,
        { rotateX: 18, y: 70, opacity: 0, transformPerspective: 1000, transformOrigin: '50% 100%' },
        { rotateX: 0, y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' } });
    });
  }

  // ---- Filmstrip coverflow (rotateY by distance from centre) ----
  function coverflow() {
    document.querySelectorAll('.filmstrip').forEach((strip) => {
      const cards = strip.querySelectorAll('.film-card');
      if (!cards.length) return;
      const apply = () => {
        const mid = strip.scrollLeft + strip.clientWidth / 2;
        cards.forEach((c) => {
          const cMid = c.offsetLeft + c.offsetWidth / 2;
          const dist = Math.max(-1, Math.min(1, (cMid - mid) / strip.clientWidth));
          c.style.transform = `perspective(1400px) rotateY(${(-dist * 26).toFixed(1)}deg) scale(${(1 - Math.abs(dist) * 0.12).toFixed(3)})`;
          c.style.zIndex = String(100 - Math.round(Math.abs(dist) * 100));
        });
      };
      apply();
      strip.addEventListener('scroll', () => requestAnimationFrame(apply), { passive: true });
      window.addEventListener('resize', apply);
    });
  }

  // ---- Heading underline marks ----
  function headingMarks() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    document.querySelectorAll('.heading-mark').forEach((el) => io.observe(el));
  }

  ns.initFX = function () {
    scrollProgress();
    headingMarks();
    dragScroll();
    if (!reduce) { scroll3D(); coverflow(); }   // 3D works on touch too
    if (!fine || reduce) return;        // skip pointer FX on touch / reduced motion
    customCursor();
    magnetic();
    tilt3D();
    depthParallax();
    // tag dynamic skew + cursor-label targets, then run
    document.querySelectorAll('.marquee-wrap').forEach((m) => m.setAttribute('data-skew', ''));
    document.querySelectorAll('.car-track, .filmstrip').forEach((t) => t.setAttribute('data-cursor-label', 'drag'));
    document.querySelectorAll('.bento-tile, .film-card, #m-products .card, #m-projects .card').forEach((t) => t.setAttribute('data-cursor-label', 'view'));
    if (!reduce) velocitySkew();
  };
})(window.ABMEC = window.ABMEC || {});
