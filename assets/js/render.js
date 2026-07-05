/* ===========================================================
   render.js — reusable section renderers + declarative binding.
   Each renderer fills a mount element *if it exists* on the page,
   so the same code powers every page with zero duplication.
   =========================================================== */
(function (ns) {
  const { icon, stars, href } = ns;

  // --- Generic declarative binding ---------------------------------
  ns.bindData = function (content) {
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const v = ns.get(content, el.dataset.bind); if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-bind-html]').forEach((el) => {
      const v = ns.get(content, el.dataset.bindHtml); if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-bind-src]').forEach((el) => {
      const v = ns.get(content, el.dataset.bindSrc); if (v != null) el.src = v;
    });
    document.querySelectorAll('[data-bind-href]').forEach((el) => {
      const v = ns.get(content, el.dataset.bindHref); if (v != null) el.href = href(v);
    });
  };

  const into = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; return !!el; };

  // Carousel shell builder (reused by products/projects/blogs)
  const carousel = (slidesHtml) => `
    <div class="carousel" data-carousel>
      <div class="car-track" data-track>${slidesHtml}</div>
      <div class="flex items-center justify-center gap-4 mt-8">
        <button class="car-arrow" data-prev aria-label="Previous">${icon('chevronLeft', 'w-5 h-5')}</button>
        <div class="car-dots" data-dots></div>
        <button class="car-arrow" data-next aria-label="Next">${icon('chevronRight', 'w-5 h-5')}</button>
      </div>
    </div>`;

  ns.sections = {
    // --- Stats ---
    stats(c) {
      into('m-stats', c.stats.map((s, i) => `
        <div class="reveal bg-[var(--bg)] py-10 px-5 text-center">
          <div class="font-mono text-[10px] text-[var(--muted)] mb-3">[ ${String(i + 1).padStart(2, '0')} ]</div>
          <div class="font-display text-4xl md:text-5xl font-extrabold text-gradient">
            <span class="count" data-target="${s.value}">0</span>${s.suffix}
          </div>
          <p class="mt-2 text-sm text-[var(--muted)] uppercase tracking-wide font-mono text-xs">${s.label}</p>
        </div>`).join(''));
    },

    // --- Marquee strip ---
    marquee(c) {
      const row = c.hero.marquee.map((t) =>
        `<span class="flex items-center gap-3 text-[var(--muted)] font-display font-semibold text-lg whitespace-nowrap">
           ${icon('cog', 'w-5 h-5 text-[var(--accent)]')}${t}</span>`).join('');
      into('m-marquee', `<div class="marquee">${row}${row}</div>`);
    },

    // --- Our Process (connected steps) ---
    process(c) {
      const p = c.process;
      into('m-process', p.steps.map((s, i) => `
        <div class="proc-step reveal text-center md:text-left">
          ${i < p.steps.length - 1 ? '<span class="proc-connect"></span>' : ''}
          <div class="relative inline-grid place-items-center w-[76px] h-[76px] rounded-2xl bg-transparent border border-[var(--line)] shadow-sm text-[var(--accent)] mx-auto md:mx-0">
            ${icon(s.icon, 'w-8 h-8')}
            <span class="absolute -top-2 -right-2 grid place-items-center w-7 h-7 rounded-full bg-[var(--panel)] text-white text-xs font-bold">${i + 1}</span>
          </div>
          <h3 class="font-display font-semibold text-[var(--ink)] text-lg mt-5">${s.title}</h3>
          <p class="mt-2 text-sm text-[var(--muted)] leading-relaxed">${s.text}</p>
        </div>`).join(''));
    },

    // --- Products: tabbed carousels ---
    productTabs(c) {
      const root = document.getElementById('m-product-tabs');
      if (!root) return;
      const pt = c.productTabs;
      const tabBtns = pt.tabs.map((t) => `<button class="tab-btn" data-tab="${t.id}">${t.name}</button>`).join('');
      const panels = pt.tabs.map((t) => {
        const slides = t.items.map((it) => `
          <div class="car-slide">
            <div class="card group overflow-hidden h-full" data-tilt="9">
              <div class="relative h-56 overflow-hidden bg-[var(--panel-2)]">
                <img src="${it.image}" alt="${it.name}" loading="lazy" class="w-full h-full object-cover transition duration-700 group-hover:scale-110">
              </div>
              <div class="p-5 flex items-center justify-between">
                <h3 class="font-display font-semibold text-[var(--ink)]">${it.name}</h3>
                <a href="${href('pages/contact.html')}" class="grid place-items-center w-9 h-9 rounded-full bg-[var(--panel-2)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-white transition">${icon('arrow', 'w-4 h-4')}</a>
              </div>
            </div>
          </div>`).join('');
        return `<div class="tab-panel" data-panel="${t.id}">${carousel(slides)}</div>`;
      }).join('');
      root.innerHTML = `
        <div data-tabs>
          <div class="flex flex-wrap gap-2 justify-center mb-10 reveal">
            <div class="inline-flex flex-wrap gap-1.5 p-1.5 rounded-sm bg-[var(--panel)] border border-[var(--line)]">${tabBtns}</div>
          </div>
          ${panels}
        </div>`;
    },

    // --- Products: full-bleed horizontal drag filmstrip (home signature) ---
    filmstrip(c) {
      const root = document.getElementById('m-filmstrip');
      if (!root) return;
      const items = [];
      c.productTabs.tabs.forEach((t) => t.items.forEach((it) => items.push({ ...it, cat: t.name })));
      const cards = items.map((it, i) => `
        <article class="film-card group">
          <div class="flex items-center justify-between mb-3">
            <span class="film-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="font-mono text-[11px] text-[var(--muted)] uppercase tracking-widest">${it.cat}</span>
          </div>
          <div class="card overflow-hidden" data-tilt="10">
            <div class="relative h-72 overflow-hidden pop-sm">
              <img src="${it.image}" alt="${it.name}" loading="lazy" class="w-full h-full object-cover opacity-85 transition duration-700 group-hover:scale-110 group-hover:opacity-100" draggable="false">
              <span class="absolute top-3 left-3 font-mono text-[10px] px-2 py-1 bg-[var(--bg)]/80 text-[var(--accent)] border border-[var(--line)]">PART-${String(i + 1).padStart(3, '0')}</span>
            </div>
            <div class="p-5 flex items-center justify-between">
              <h3 class="font-display font-bold text-[var(--ink)]">${it.name}</h3>
              <a href="${href('pages/contact.html')}" class="grid place-items-center w-9 h-9 border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[#0a0e15] transition">${icon('arrow', 'w-4 h-4')}</a>
            </div>
          </div>
        </article>`).join('');
      root.innerHTML = `<div class="filmstrip" data-drag><div class="film-track">${cards}</div></div>`;
    },

    // --- Why (bento) ---
    whyTiles(c) {
      into('m-why-tiles', c.why.tiles.map((t) => `
        <a href="${href('pages/products.html')}" class="bento-tile reveal ${t.big ? 'col-span-2 row-span-2' : ''}">
          <img src="${t.image}" alt="${t.title}" loading="lazy">
          <div class="overlay"></div>
          <div class="absolute inset-0 p-5 flex flex-col justify-end">
            <h3 class="font-display font-bold text-white ${t.big ? 'text-2xl' : 'text-lg'}">${t.title}</h3>
            <p class="text-sm text-[var(--text)] mt-1">${t.text}</p>
          </div>
        </a>`).join(''));
    },

    // --- Product category cards (simple grid) ---
    products(c, limit) {
      const list = limit ? c.productCategories.slice(0, limit) : c.productCategories;
      into('m-products', list.map((p) => `
        <a href="${href('pages/products.html')}#${p.id}" class="card reveal group overflow-hidden flex flex-col" data-tilt="7">
          <div class="relative h-52 overflow-hidden bg-[var(--panel-2)]">
            <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover transition duration-700 group-hover:scale-110">
          </div>
          <div class="p-6 flex flex-col flex-1">
            <h3 class="font-display font-semibold text-[var(--ink)] text-lg">${p.name}</h3>
            <p class="mt-2 text-sm text-[var(--muted)] leading-relaxed flex-1">${p.short}</p>
            <span class="mt-4 inline-flex items-center gap-2 text-[var(--accent)] text-sm font-semibold group-hover:gap-3 transition-all">View parts ${icon('arrow', 'w-4 h-4')}</span>
          </div>
        </a>`).join(''));
    },

    // --- Full product detail blocks (products page) ---
    productDetails(c) {
      into('m-product-grid', c.productCategories.map((p, i) => `
        <div id="${p.id}" class="scroll-mt-28 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center reveal ${i % 2 ? 'lg:[direction:rtl]' : ''}">
          <div class="[direction:ltr] scene-3d">
            <div class="tilt-3d card overflow-hidden">
              <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-72 md:h-80 object-cover">
            </div>
          </div>
          <div class="[direction:ltr]">
            <span class="eyebrow"><span class="w-6 h-px bg-[var(--accent)]"></span>Category 0${i + 1}</span>
            <h3 class="font-display text-2xl md:text-3xl font-bold text-[var(--ink)] mt-3">${p.name}</h3>
            <p class="mt-4 text-[var(--muted)] leading-relaxed">${p.description}</p>
            <ul class="mt-6 grid sm:grid-cols-2 gap-3">
              ${p.items.map((it) => `<li class="flex items-center gap-2.5 text-sm text-[var(--text)]">
                 <span class="grid place-items-center w-5 h-5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">${icon('check', 'w-3.5 h-3.5')}</span>${it}</li>`).join('')}
            </ul>
            <a href="${href('pages/contact.html')}" class="btn btn-ghost mt-7">Enquire about ${p.name} ${icon('arrow', 'w-4 h-4')}</a>
          </div>
        </div>`).join(''));
    },

    // --- Services ---
    services(c) {
      into('m-services', c.services.map((s) => `
        <div class="card reveal p-7 group" data-tilt="7">
          <div class="grid place-items-center w-14 h-14 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] mb-5 group-hover:scale-110 transition">${icon(s.icon, 'w-7 h-7')}</div>
          <h3 class="font-display font-semibold text-[var(--ink)] text-lg">${s.title}</h3>
          <p class="mt-2.5 text-sm text-[var(--muted)] leading-relaxed">${s.text}</p>
        </div>`).join(''));
    },

    // --- Projects carousel ---
    projects(c) {
      const root = document.getElementById('m-projects');
      if (!root) return;
      const slides = c.projects.items.map((p) => `
        <div class="car-slide">
          <div class="card overflow-hidden group h-full" data-tilt="8">
            <div class="relative h-64 overflow-hidden bg-[var(--panel-2)]">
              <img src="${p.image}" alt="${p.title}" loading="lazy" class="w-full h-full object-cover transition duration-700 group-hover:scale-110">
              <div class="absolute inset-0 bg-gradient-to-t from-[#0e2a47]/70 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
            </div>
            <div class="p-6 text-center">
              <h3 class="font-display font-semibold text-[var(--accent)] text-lg">${p.title}</h3>
              <p class="text-sm text-[var(--muted)] mt-1">${p.location}</p>
            </div>
          </div>
        </div>`).join('');
      root.innerHTML = carousel(slides);
    },

    // --- Industries ---
    industries(c) {
      into('m-industries', c.industries.map((it) => `
        <div class="card reveal p-5 flex items-center gap-3">
          <span class="grid place-items-center w-10 h-10 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">${icon(it.icon, 'w-5 h-5')}</span>
          <span class="font-medium text-[var(--ink)] text-sm">${it.name}</span>
        </div>`).join(''));
    },

    // --- Testimonials ---
    testimonials(c) {
      into('m-testimonials', c.testimonials.map((t) => `
        <figure class="card reveal p-7 flex flex-col">
          <div class="text-[#f47216]/30 mb-3">${icon('quote', 'w-9 h-9')}</div>
          ${stars(t.rating)}
          <blockquote class="mt-4 text-[var(--text)] leading-relaxed flex-1">“${t.quote}”</blockquote>
          <figcaption class="mt-5 pt-5 border-t border-[var(--line)]">
            <div class="font-display font-semibold text-[var(--ink)]">${t.name}</div>
            <div class="text-xs text-[var(--muted)]">${t.role}</div>
          </figcaption>
        </figure>`).join(''));
    },

    // --- Blogs / insights carousel ---
    blogs(c) {
      const root = document.getElementById('m-blogs');
      if (!root) return;
      const slides = c.blogs.items.map((b) => `
        <div class="car-slide">
          <a href="${b.href}" class="card overflow-hidden group h-full flex flex-col" data-tilt="8">
            <div class="relative h-48 overflow-hidden bg-[var(--panel-2)]">
              <img src="${b.image}" alt="${b.title}" loading="lazy" class="w-full h-full object-cover transition duration-700 group-hover:scale-110">
              <span class="absolute top-3 left-3 px-2.5 py-1 font-mono bg-[var(--bg)]/80 border border-[var(--line)] text-[10px] text-[var(--accent)]">${b.date}</span>
            </div>
            <div class="p-6 flex flex-col flex-1">
              <h3 class="font-display font-semibold text-[var(--ink)] leading-snug group-hover:text-[var(--accent)] transition">${b.title}</h3>
              <p class="mt-2.5 text-sm text-[var(--muted)] leading-relaxed flex-1">${b.excerpt}</p>
              <span class="mt-4 inline-flex items-center gap-2 text-[var(--accent)] text-sm font-semibold">Read more ${icon('arrow', 'w-4 h-4')}</span>
            </div>
          </a>
        </div>`).join('');
      root.innerHTML = carousel(slides);
    },

    // --- Certifications / standards ---
    certifications(c) {
      if (!c.certifications) return;
      into('m-certs', c.certifications.items.map((it) => `
        <div class="card reveal p-6 flex items-center gap-4" data-tilt="6">
          <span class="grid place-items-center w-12 h-12 bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">${icon(it.icon, 'w-6 h-6')}</span>
          <div>
            <div class="font-mono text-[var(--ink)] font-bold tracking-wide">${it.code}</div>
            <div class="text-[11px] text-[var(--muted)] uppercase tracking-widest mt-0.5">${it.label}</div>
          </div>
        </div>`).join(''));
    },

    // --- Brands (text chips) ---
    brands(c) {
      into('m-brands', c.brands.map((b) =>
        `<span class="reveal font-display font-semibold text-xl md:text-2xl text-[var(--muted)] hover:text-[var(--ink)] transition">${b}</span>`).join(''));
    },

    // --- FAQ accordion ---
    faqs(c) {
      into('m-faqs', c.faqs.map((f) => `
        <div class="card reveal overflow-hidden">
          <button class="faq-q w-full flex items-center justify-between gap-4 text-left p-5 md:p-6" aria-expanded="false">
            <span class="font-display font-semibold text-[var(--ink)]">${f.q}</span>
            <span class="faq-icon grid place-items-center w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] shrink-0 transition-transform">${icon('plus', 'w-4 h-4')}</span>
          </button>
          <div class="faq-a"><div><p class="px-5 md:px-6 pb-6 text-sm text-[var(--muted)] leading-relaxed">${f.a}</p></div></div>
        </div>`).join(''));

      document.querySelectorAll('.faq-q').forEach((btn) => {
        btn.addEventListener('click', () => {
          const open = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', String(!open));
          btn.nextElementSibling.style.gridTemplateRows = open ? '0fr' : '1fr';
          btn.querySelector('.faq-icon').style.transform = open ? 'rotate(0deg)' : 'rotate(135deg)';
        });
      });
    },

    // --- Values (about page) ---
    values(c) {
      into('m-values', c.about.values.map((v) => `
        <div class="card reveal p-6" data-tilt="7">
          <div class="grid place-items-center w-12 h-12 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] mb-4">${icon(v.icon)}</div>
          <h3 class="font-display font-semibold text-[var(--ink)] text-lg">${v.title}</h3>
          <p class="mt-2 text-sm text-[var(--muted)] leading-relaxed">${v.text}</p>
        </div>`).join(''));
    },

    // --- Contact form ---
    contactForm(c) {
      const f = c.contact.formFields;
      into('m-contact-form', `
        <form id="enquiry-form" class="card reveal p-6 md:p-8 space-y-5" novalidate>
          <div class="grid sm:grid-cols-2 gap-5">
            ${f.filter((x) => x.type !== 'textarea').map((field) => `
              <label class="block ${field.name === 'machine' ? 'sm:col-span-2' : ''}">
                <span class="text-sm font-medium text-[var(--text)]">${field.label}</span>
                <input type="${field.type}" name="${field.name}" placeholder="${field.placeholder}" required
                  class="mt-2 w-full rounded-lg bg-[var(--panel-2)] border border-[var(--line)] px-4 py-3 text-sm text-[var(--ink)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-orange-200 outline-none transition">
              </label>`).join('')}
          </div>
          ${f.filter((x) => x.type === 'textarea').map((field) => `
            <label class="block">
              <span class="text-sm font-medium text-[var(--text)]">${field.label}</span>
              <textarea name="${field.name}" rows="4" placeholder="${field.placeholder}" required
                class="mt-2 w-full rounded-lg bg-[var(--panel-2)] border border-[var(--line)] px-4 py-3 text-sm text-[var(--ink)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-orange-200 outline-none transition"></textarea>
            </label>`).join('')}
          <button type="submit" class="btn btn-primary w-full justify-center">Send Enquiry ${icon('arrow', 'w-4 h-4')}</button>
          <p id="form-status" class="text-sm text-center hidden"></p>
        </form>`);

      const form = document.getElementById('enquiry-form');
      if (form) form.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('form-status');
        if (!form.checkValidity()) {
          status.textContent = 'Please fill in all fields.';
          status.className = 'text-sm text-center text-red-500';
          form.reportValidity(); return;
        }
        status.textContent = '✓ Thank you! Our team will get back to you shortly.';
        status.className = 'text-sm text-center text-green-600';
        form.reset();
      });
    }
  };
})(window.ABMEC = window.ABMEC || {});
