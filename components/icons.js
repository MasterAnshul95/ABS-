/* ===========================================================
   icons.js — single source for all inline SVG icons.
   Usage: ABMEC.icon('shield', 'w-6 h-6')
   =========================================================== */
(function (ns) {
  const P = {
    shield: '<path d="M12 3l7 3v5c0 4.4-3 8.5-7 10-4-1.5-7-5.6-7-10V6l7-3z"/>',
    truck: '<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7zM7 18a2 2 0 100 .01M17 18a2 2 0 100 .01"/>',
    tools: '<path d="M14 7l3-3 3 3-3 3M4 20l6-6M3 7l4 4 3-3-4-4H3z"/>',
    tag: '<path d="M3 3h7l11 11-7 7L3 10z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
    wrench: '<path d="M21 4a5 5 0 01-6.7 6.7L5 20l-2-2 9.3-9.3A5 5 0 0121 4z"/>',
    cog: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    building: '<path d="M5 21V5l7-2 7 2v16M9 9h.01M9 13h.01M15 9h.01M15 13h.01M9 21v-4h6v4"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
    road: '<path d="M6 21L8 3M18 21L16 3M12 6v3M12 12v3M12 18v2"/>',
    mountain: '<path d="M3 20l6-12 4 7 3-5 5 10z"/>',
    key: '<circle cx="8" cy="8" r="4"/><path d="M11 11l9 9M17 17l2-2M14 14l2-2"/>',
    phone: '<path d="M4 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    location: '<path d="M12 21s7-6.3 7-11a7 7 0 10-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    star: '<path d="M12 3l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 18l-5.9 3 1.2-6.5L2.5 9.9 9.1 9z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    chevronLeft: '<path d="M15 6l-6 6 6 6"/>',
    chevronRight: '<path d="M9 6l6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    whatsapp: '<path d="M20 12a8 8 0 01-12 7l-4 1 1-4a8 8 0 1115-4z"/><path d="M8.5 9c0 4 2.5 6.5 6.5 6.5l1-2-2-1-1 1c-1.2-.5-2-1.3-2.5-2.5l1-1-1-2z"/>',
    facebook: '<path d="M14 8h2V5h-2a3 3 0 00-3 3v2H9v3h2v6h3v-6h2l1-3h-3V8z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 11v6"/>',
    youtube: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M11 9l4 3-4 3z"/>',
    quote: '<path d="M7 7h4v6a4 4 0 01-4 4V7zM14 7h4v6a4 4 0 01-4 4V7z"/>'
  };

  ns.icon = function (name, cls = 'w-6 h-6') {
    const body = P[name] || P.cog;
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };
})(window.ABMEC = window.ABMEC || {});
