/* ===========================================================
   footer.js — control-deck footer: oversized brand, link columns,
   partner-brands marquee, contact, legal bar. Built from JSON.
   =========================================================== */
(function (ns) {
  ns.renderFooter = function (content) {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;
    const { company, footer, brands } = content;
    const a = company.address;
    const tel = company.phone.replace(/\s/g, '');

    const columns = footer.columns.map((col) => `
      <div>
        <h4 class="font-mono text-xs tracking-[.16em] uppercase text-[var(--accent)] mb-4">${col.title}</h4>
        <ul class="space-y-2.5">
          ${col.links.map((l) => `<li><a href="${ns.href(l.href)}" class="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition">${l.label}</a></li>`).join('')}
        </ul>
      </div>`).join('');

    const socials = Object.entries(company.socials).map(([k, url]) =>
      `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}"
         class="grid place-items-center w-10 h-10 border border-[var(--line)] text-[var(--muted)] hover:text-[#0a0e15] hover:bg-[var(--accent)] hover:border-[var(--accent)] transition">${ns.icon(k, 'w-5 h-5')}</a>`).join('');

    const partners = brands.map((b) =>
      `<span class="font-display font-extrabold text-[var(--muted)] text-lg md:text-2xl whitespace-nowrap uppercase tracking-wide">${b}</span>`).join('');

    const legalLinks = footer.legalLinks.map((l) =>
      `<a href="${ns.href(l.href)}" class="hover:text-[var(--accent)] transition">${l.label}</a>`).join('<span class="opacity-40">·</span>');

    mount.innerHTML = `
      <footer class="relative mt-20 band">
        <!-- partner marquee -->
        <div class="border-b border-[var(--line)] py-6 marquee-wrap overflow-hidden">
          <div class="container-x mb-3"><p class="font-mono text-[10px] uppercase tracking-[.2em] text-[var(--muted)]">// associated brands</p></div>
          <div class="marquee">${partners}${partners}</div>
        </div>

        <!-- oversized brand -->
        <div class="container-x pt-14">
          <div class="font-display font-black text-[var(--ink)] leading-none text-[clamp(3rem,13vw,11rem)] uppercase tracking-tighter select-none">${company.name}<span class="text-[var(--accent)]">.</span></div>
        </div>

        <div class="container-x py-12 grid gap-12 md:grid-cols-2 lg:grid-cols-5 border-t border-[var(--line)] mt-6">
          <div class="lg:col-span-2">
            <p class="text-sm text-[var(--muted)] leading-relaxed max-w-sm">${footer.about}</p>
            <div class="flex gap-2.5 mt-6">${socials}</div>
          </div>
          ${columns}
          <div>
            <h4 class="font-mono text-xs tracking-[.16em] uppercase text-[var(--accent)] mb-4">Contact</h4>
            <ul class="space-y-3 text-sm text-[var(--muted)]">
              <li class="flex gap-2.5">${ns.icon('location', 'w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5')}<span>${a.line1}, ${a.line2}, ${a.city} ${a.pincode}</span></li>
              <li class="flex gap-2.5">${ns.icon('phone', 'w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5')}<a href="tel:${tel}" class="hover:text-[var(--ink)]">${company.phone}</a></li>
              <li class="flex gap-2.5">${ns.icon('mail', 'w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5')}<a href="mailto:${company.email}" class="hover:text-[var(--ink)]">${company.email}</a></li>
            </ul>
          </div>
        </div>

        <div class="border-t border-[var(--line)]">
          <div class="container-x py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[var(--muted)]">
            <p>© ${new Date().getFullYear()} ${company.fullName.toUpperCase()}</p>
            <div class="flex items-center gap-3">${legalLinks}<span class="opacity-40">·</span><span>CIN ${company.cin}</span></div>
          </div>
        </div>

        <a href="https://wa.me/${company.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" rel="noopener"
           class="fixed bottom-12 right-4 lg:right-20 z-40 grid place-items-center w-12 h-12 rounded-full bg-[#25d07a] text-[#04130a] shadow-xl hover:scale-110 transition"
           aria-label="WhatsApp">${ns.icon('whatsapp', 'w-6 h-6')}</a>
      </footer>`;
  };
})(window.ABMEC = window.ABMEC || {});
