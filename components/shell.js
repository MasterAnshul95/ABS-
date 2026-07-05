/* ===========================================================
   shell.js — the control-deck layout chrome:
   instrument bezel, top bar, vertical nav rail, scroll-gauge
   rail, live telemetry status bar, mobile drawer.
   Mounts into #site-header-mount. Replaces the old header.
   =========================================================== */
(function (ns) {
  ns.renderShell = function (content) {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;
    const { company, nav } = content;
    const current = document.body.dataset.page || 'home';
    const tel = company.phone.replace(/\s/g, '');
    const pad2 = (n) => String(n).padStart(2, '0');

    const isActive = (item) =>
      (item.href === 'index.html' && current === 'home') ||
      (current !== 'home' && item.href.includes(current));

    const railNav = nav.map((item, i) => `
      <a href="${ns.href(item.href)}" class="rail-item ${isActive(item) ? 'active' : ''}" aria-label="${item.label}">
        <span class="num">${pad2(i + 1)}</span><span class="lbl">${item.label}</span>
      </a>`).join('');

    const socials = Object.entries(company.socials).map(([k, url]) =>
      `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}">${ns.icon(k, 'w-4 h-4')}</a>`).join('');

    const mobileLinks = nav.map((item, i) =>
      `<a href="${ns.href(item.href)}" class="flex items-baseline gap-3 text-3xl font-display font-extrabold text-[var(--ink)] hover:text-[var(--accent)] transition">
        <span class="font-mono text-sm text-[var(--muted)]">${pad2(i + 1)}</span>${item.label}</a>`).join('');

    mount.innerHTML = `
      <!-- bezel -->
      <div class="deck-frame"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i></div>

      <!-- top bar -->
      <header class="topbar">
        <a href="${ns.href('index.html')}" class="brand shrink-0">
          <span class="mark">AB</span>
          <span class="leading-none">
            <span class="block font-display font-extrabold text-[var(--ink)] tracking-wide">${company.name.toUpperCase()}</span>
            <span class="block font-mono text-[10px] tracking-[.22em] text-[var(--muted)] uppercase">Industrial Spares</span>
          </span>
        </a>

        <form id="site-search" class="hidden md:flex items-center flex-1 max-w-sm mx-auto search-box rounded-sm px-3 py-2">
          <input type="text" placeholder="${company.searchPlaceholder}" class="bg-transparent font-mono text-xs text-[var(--text)] placeholder-[var(--muted)] outline-none w-full" aria-label="Search" />
          <button type="submit" aria-label="Search" class="text-[var(--muted)] hover:text-[var(--accent)]">${ns.icon('search', 'w-4 h-4')}</button>
        </form>

        <div class="ml-auto flex items-center gap-3 shrink-0">
          <a href="tel:${tel}" aria-label="Call" class="hidden sm:grid place-items-center w-10 h-10 border border-[var(--line)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-[#0a0e15] transition">${ns.icon('phone', 'w-4 h-4')}</a>
          <a href="${ns.href('pages/contact.html')}" class="btn btn-primary !py-2.5 !px-4 hidden sm:inline-flex">Quote</a>
          <button id="menu-btn" class="lg:hidden grid place-items-center w-10 h-10 border border-[var(--line)] text-[var(--ink)]" aria-label="Menu">${ns.icon('menu', 'w-6 h-6')}</button>
        </div>
      </header>

      <!-- left rail: vertical index nav -->
      <aside class="rail rail-left">
        <div class="rail-brand">AB·MEC</div>
        <nav class="rail-nav">${railNav}</nav>
        <div class="mt-auto mb-4 font-mono text-[10px] text-[var(--muted)] [writing-mode:vertical-rl] rotate-180">EST·2009</div>
      </aside>

      <!-- right rail: scroll gauge + socials -->
      <aside class="rail rail-right">
        <div class="mt-4 gauge-pct" id="gauge-pct">000</div>
        <div class="gauge"><i id="gauge-fill"></i></div>
        <div class="rail-soc">${socials}</div>
      </aside>

      <!-- status bar telemetry -->
      <footer class="statusbar">
        <div class="seg"><span class="dot"></span>ONLINE</div>
        <div class="seg hide-sm">SYS · <b>AB-MEC // ${current.toUpperCase()}</b></div>
        <div class="seg hide-sm">LAT 23.0225 · LON 72.5714</div>
        <div class="seg">SCROLL <b id="status-scroll">000%</b></div>
        <div class="seg"><b id="status-clock">--:--:--</b></div>
      </footer>

      <!-- mobile drawer -->
      <div id="mobile-menu" class="fixed inset-0 z-[80] invisible opacity-0 bg-[var(--bg)] lg:hidden overflow-y-auto">
        <div class="flex items-center justify-between px-6 py-5 border-b border-[var(--line)]">
          <span class="font-display font-extrabold text-[var(--ink)] text-lg">${company.name.toUpperCase()}</span>
          <button id="menu-close" class="grid place-items-center w-10 h-10 border border-[var(--line)] text-[var(--ink)]" aria-label="Close">${ns.icon('close', 'w-6 h-6')}</button>
        </div>
        <nav class="flex flex-col gap-6 px-6 mt-10 pb-16">
          ${mobileLinks}
          <a href="${ns.href('pages/contact.html')}" class="btn btn-primary mt-4 w-max">Request Quote ${ns.icon('arrow', 'w-4 h-4')}</a>
          <a href="tel:${tel}" class="font-mono text-sm text-[var(--muted)] mt-2">${company.phone}</a>
        </nav>
      </div>`;

    // ---- scroll gauge + status ----
    const fill = document.getElementById('gauge-fill');
    const pct = document.getElementById('gauge-pct');
    const sscroll = document.getElementById('status-scroll');
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.round((window.scrollY / h) * 100) : 0;
      if (fill) fill.style.height = p + '%';
      if (pct) pct.textContent = String(p).padStart(3, '0');
      if (sscroll) sscroll.textContent = String(p).padStart(3, '0') + '%';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // ---- live clock ----
    const clock = document.getElementById('status-clock');
    const tick = () => { if (clock) clock.textContent = new Date().toLocaleTimeString('en-GB'); };
    tick(); setInterval(tick, 1000);

    // ---- mobile drawer ----
    const menu = document.getElementById('mobile-menu');
    document.getElementById('menu-btn').addEventListener('click', () => menu.classList.add('open', 'visible'));
    document.getElementById('menu-close').addEventListener('click', () => menu.classList.remove('open', 'visible'));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.classList.remove('open', 'visible')));

    // ---- search ----
    const search = document.getElementById('site-search');
    search && search.addEventListener('submit', (e) => { e.preventDefault(); window.location.href = ns.href('pages/products.html'); });
  };
})(window.ABMEC = window.ABMEC || {});
