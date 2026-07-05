/* ===========================================================
   animations.js — Lenis smooth scroll + GSAP ScrollTrigger.
   Call ABMEC.initAnimations() AFTER all content is rendered.
   =========================================================== */
(function (ns) {
  ns.initAnimations = function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Lenis smooth scrolling ---------- */
    let lenis;
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, lerp: 0.1 });
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
      ns.lenis = lenis;

      // Anchor links scroll smoothly through Lenis.
      document.querySelectorAll('a[href^="#"], a[href*="#"]').forEach((a) => {
        const url = new URL(a.href, location.href);
        if (url.pathname === location.pathname && url.hash) {
          a.addEventListener('click', (e) => {
            const target = document.querySelector(url.hash);
            if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -90 }); }
          });
        }
      });
    }

    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    if (reduce) { gsap.set('.reveal, .reveal-left, .reveal-right', { clearProps: 'all', opacity: 1 }); return; }

    /* ---------- Generic scroll reveals ---------- */
    const reveal = (sel, vars) => gsap.utils.toArray(sel).forEach((el) => {
      gsap.to(el, {
        opacity: 1, x: 0, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }, ...vars
      });
    });
    reveal('.reveal');
    reveal('.reveal-left');
    reveal('.reveal-right');

    /* ---------- Staggered groups (cards in a grid) ---------- */
    gsap.utils.toArray('[data-stagger]').forEach((group) => {
      const kids = group.querySelectorAll('.reveal');
      gsap.to(kids, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: group, start: 'top 82%' }
      });
    });

    /* ---------- Count-up numbers ---------- */
    gsap.utils.toArray('.count').forEach((el) => {
      const target = +el.dataset.target;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => { el.textContent = ns.formatNumber(Math.round(obj.val)); }
      });
    });

    /* ---------- Hero parallax + intro ---------- */
    const heroImg = document.querySelector('[data-parallax]');
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 18, ease: 'none',
        scrollTrigger: { trigger: heroImg, start: 'top top', end: 'bottom top', scrub: true }
      });
    }
    gsap.from('[data-hero-line]', {
      yPercent: 120, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.12, delay: 0.15
    });
    gsap.from('[data-hero-fade]', {
      y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.5
    });

    /* ---------- 3D tilt on scroll (product blocks / showcase) ---------- */
    gsap.utils.toArray('.tilt-3d').forEach((el) => {
      gsap.fromTo(el,
        { rotationY: 14, rotationX: 6, z: -60, opacity: 0.4 },
        {
          rotationY: 0, rotationX: 0, z: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 40%', scrub: 1 }
        });
    });

    /* ---------- Mouse-follow 3D tilt for hero showcase ---------- */
    document.querySelectorAll('[data-tilt-hover]').forEach((el) => {
      const strength = 12;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotationY: px * strength, rotationX: -py * strength, duration: 0.4, ease: 'power2.out', transformPerspective: 900 });
      });
      el.addEventListener('mouseleave', () => gsap.to(el, { rotationY: 0, rotationX: 0, duration: 0.6, ease: 'power3.out' }));
    });

    /* ---------- Section title underline grow ---------- */
    gsap.utils.toArray('[data-line-grow]').forEach((el) => {
      gsap.fromTo(el, { scaleX: 0 }, {
        scaleX: 1, transformOrigin: 'left', duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' }
      });
    });

    /* ---------- Pinned "process" progress (home) ---------- */
    const track = document.querySelector('[data-progress-track]');
    if (track) {
      gsap.fromTo(track, { scaleY: 0 }, {
        scaleY: 1, transformOrigin: 'top', ease: 'none',
        scrollTrigger: { trigger: track.closest('[data-progress-section]'), start: 'top 60%', end: 'bottom 80%', scrub: true }
      });
    }

    ScrollTrigger.refresh();
  };
})(window.ABMEC = window.ABMEC || {});
