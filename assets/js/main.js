/* ===========================================================
   main.js — app bootstrap. Loads content.json once, renders
   shared + page sections, then starts animations. Page-agnostic:
   every renderer only acts if its mount exists on the page.
   =========================================================== */
(function (ns) {
  async function boot() {
    ns.initPreloader && ns.initPreloader();
    const dataUrl = ns.base + 'assets/data/content.json';
    let content;
    try {
      const res = await fetch(dataUrl);
      content = await res.json();
    } catch (err) {
      console.error('Could not load content.json — serve the site over http (not file://).', err);
      document.getElementById('page-loader')?.classList.add('hidden');
      return;
    }
    ns.content = content;

    // Page title from JSON + page name
    const pageName = document.body.dataset.title;
    if (pageName) document.title = `${pageName} · ${content.company.name} — ${content.company.tagline}`;

    // Shared chrome (control-deck shell + footer)
    (ns.renderShell || ns.renderHeader)(content);
    ns.renderFooter(content);

    // Declarative bindings (hero text, headings, images, etc.)
    ns.bindData(content);

    // Section renderers — run all; each no-ops if its mount is absent.
    const s = ns.sections;
    const pm = document.getElementById('m-products');
    s.stats(content);
    s.marquee(content);
    s.values(content);
    s.process(content);
    s.productTabs(content);
    s.filmstrip(content);
    s.whyTiles(content);
    s.products(content, pm && pm.dataset.limit ? +pm.dataset.limit : null);
    s.productDetails(content);
    s.services(content);
    s.projects(content);
    s.industries(content);
    s.testimonials(content);
    s.blogs(content);
    s.certifications(content);
    s.brands(content);
    s.faqs(content);
    s.contactForm(content);

    // Guard every image (hero + injected) against dead external URLs.
    ns.installImageFallbacks();

    // Interactive widgets (tabs + carousels) after markup is in place.
    ns.initWidgets();

    // Reveal page (loader out) then animate + unique FX layer.
    requestAnimationFrame(() => {
      document.getElementById('page-loader')?.classList.add('hidden');
      ns.initAnimations();
      ns.initFX && ns.initFX();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window.ABMEC = window.ABMEC || {});
