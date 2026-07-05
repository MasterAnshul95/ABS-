/* ===========================================================
   header.js — navy navbar with dropdowns, search, contact icons,
   mobile menu, and a sticky side "Contact Us" tab.
   =========================================================== */
(function (ns) {
  ns.renderHeader = function (content) {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;
    const { company, nav } = content;
    const current = document.body.dataset.page || 'home';
    const tel = company.phone.replace(/\s/g, '');

    const isActive = (item) =>
      (item.href === 'index.html' && current === 'home') ||
      (current !== 'home' && item.href.includes(current));

    const desktopLinks = nav.map((item) => {
      const active = isActive(item) ? 'active' : '';
      if (item.children) {
        const sub = item.children.map((c) =>
          `<a href="${ns.href(c.href)}" class="block px-4 py-2.5 text-sm text-slate-600 hover:text-white hover:bg-[var(--accent)] rounded-lg transition">${c.label}</a>`
        ).join('');
        return `
          <div class="has-dropdown relative">
            <a href="${ns.href(item.href)}" class="nav-link ${active} inline-flex items-center gap-1 py-2">
              ${item.label} ${ns.icon('chevron', 'w-4 h-4 opacity-70')}
            </a>
            <div class="dropdown absolute top-full left-0 pt-3">
              <div class="w-60 p-2 rounded-xl bg-white shadow-xl border border-slate-100">${sub}</div>
            </div>
          </div>`;
      }
      return `<a href="${ns.href(item.href)}" class="nav-link ${active} py-2">${item.label}</a>`;
    }).join('');

    const mobileLinks = nav.map((item) => {
      const sub = item.children ? `<div class="pl-4 mt-2 flex flex-col gap-2">${item.children.map((c) =>
        `<a href="${ns.href(c.href)}" class="text-sm text-slate-300 hover:text-[var(--accent)]">${c.label}</a>`).join('')}</div>` : '';
      return `<div><a href="${ns.href(item.href)}" class="text-2xl font-display font-semibold text-white hover:text-[var(--accent)] transition">${item.label}</a>${sub}</div>`;
    }).join('');

    mount.innerHTML = `
      <header id="site-header" class="fixed top-0 inset-x-0 z-50">
        <div class="container-x container-wide flex items-center gap-6 py-3.5">
          <!-- logo -->
          <a href="${ns.href('index.html')}" class="flex items-center gap-2.5 group shrink-0">
            <span class="grid place-items-center w-11 h-11 rounded-lg bg-[var(--accent)] text-white font-display font-extrabold text-lg shadow-lg shadow-orange-500/30 group-hover:scale-105 transition">AB</span>
            <span class="leading-tight">
              <span class="block font-display font-extrabold text-white tracking-wide text-lg">${company.name.toUpperCase()}</span>
              <span class="block text-[10px] tracking-[.2em] text-slate-300 uppercase">Industrial Spares</span>
            </span>
          </a>

          <!-- search (desktop) -->
          <form id="site-search" class="hidden xl:flex items-center flex-1 max-w-xs ml-2 search-box rounded-lg px-3 py-2">
            <input type="text" placeholder="${company.searchPlaceholder}" class="bg-transparent text-sm text-white placeholder-slate-300 outline-none w-full" aria-label="Search" />
            <button type="submit" aria-label="Search" class="text-slate-200 hover:text-white">${ns.icon('search', 'w-4 h-4')}</button>
          </form>

          <!-- nav -->
          <nav class="hidden lg:flex items-center gap-7 ml-auto">${desktopLinks}</nav>

          <!-- contact icons -->
          <div class="hidden lg:flex items-center gap-3 shrink-0">
            <a href="tel:${tel}" aria-label="Call" class="grid place-items-center w-10 h-10 rounded-lg bg-white/10 text-white hover:bg-[var(--accent)] transition">${ns.icon('phone', 'w-4 h-4')}</a>
            <a href="mailto:${company.email}" aria-label="Email" class="grid place-items-center w-10 h-10 rounded-lg bg-white/10 text-white hover:bg-[var(--accent)] transition">${ns.icon('mail', 'w-4 h-4')}</a>
          </div>

          <!-- mobile burger -->
          <button id="menu-btn" class="lg:hidden ml-auto grid place-items-center w-11 h-11 rounded-lg bg-white/10 text-white" aria-label="Open menu">${ns.icon('menu', 'w-6 h-6')}</button>
        </div>
      </header>

      <!-- sticky side tab -->
      <a href="${ns.href('pages/contact.html')}" class="side-tab hidden sm:block">Contact Us</a>

      <!-- mobile menu -->
      <div id="mobile-menu" class="fixed inset-0 z-[60] invisible opacity-0 bg-[var(--navy)] lg:hidden overflow-y-auto">
        <div class="container-x flex items-center justify-between py-4">
          <span class="font-display font-extrabold text-white text-lg">${company.name.toUpperCase()}</span>
          <button id="menu-close" class="grid place-items-center w-11 h-11 rounded-lg bg-white/10 text-white" aria-label="Close menu">${ns.icon('close', 'w-6 h-6')}</button>
        </div>
        <nav class="container-x flex flex-col gap-5 mt-8 pb-16">
          ${mobileLinks}
          <a href="${ns.href('pages/contact.html')}" class="btn btn-primary mt-4 w-max">Get a Quote ${ns.icon('arrow', 'w-4 h-4')}</a>
          <a href="tel:${tel}" class="flex items-center gap-2 text-slate-200 mt-2">${ns.icon('phone', 'w-5 h-5 text-[var(--accent)]')}${company.phone}</a>
        </nav>
      </div>`;

    // interactions
    const header = document.getElementById('site-header');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const menu = document.getElementById('mobile-menu');
    document.getElementById('menu-btn').addEventListener('click', () => menu.classList.add('open', 'visible'));
    document.getElementById('menu-close').addEventListener('click', () => menu.classList.remove('open', 'visible'));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.classList.remove('open', 'visible')));

    const search = document.getElementById('site-search');
    search && search.addEventListener('submit', (e) => { e.preventDefault(); window.location.href = ns.href('pages/products.html'); });
  };
})(window.ABMEC = window.ABMEC || {});
