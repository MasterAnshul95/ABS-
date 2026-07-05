# AB Mec — Company Website

Professional, animated multi-page website for **AB Mec Industrial Spares & Hydraulics**
(concrete pump parts, JCB & earth-mover spares, hydraulic machines and more).

Built with **HTML + Tailwind CSS (CDN) + GSAP + ScrollTrigger + Lenis** — no build step required.

> Note: *Framer Motion* is a React-only library and cannot run in a plain HTML site.
> The equivalent "Framer-like" motion here is delivered by **GSAP + Lenis**, which is the
> correct professional stack for a vanilla-HTML project.

## How to run

The site loads content from `assets/data/content.json` via `fetch()`, so it must be served
over **http** (opening the file directly with `file://` will block the fetch).

```bash
# From this folder:
python -m http.server 8000
# then open http://localhost:8000
```

Or use VS Code's **Live Server** extension → "Open with Live Server".

## Editing content

All text, products, services, testimonials, FAQs and contact details live in **one file**:

```
assets/data/content.json
```

Change it there and every page updates automatically — no HTML editing needed.

## Folder structure

```
ABS/
├── index.html                # Home (hero, 3D tilt, marquee, all section previews)
├── pages/
│   ├── about.html
│   ├── products.html         # Full category detail blocks
│   ├── services.html
│   └── contact.html          # Form + info cards + map
├── components/               # Reusable, no-duplication building blocks
│   ├── icons.js              # Single SVG icon set  -> ABMEC.icon()
│   ├── ui.js                 # Helpers, section headings, image fallbacks
│   ├── header.js             # Navbar (mobile menu, active link, scroll state)
│   └── footer.js             # Footer + WhatsApp button
├── assets/
│   ├── css/styles.css        # Custom styles + animation primitives
│   ├── js/
│   │   ├── render.js         # Section renderers + declarative data-binding
│   │   ├── animations.js     # Lenis + GSAP ScrollTrigger + 3D scroll effects
│   │   └── main.js           # Bootstraps: load JSON → render → animate
│   └── data/content.json     # ← All website content
└── README.md
```

## How the "no duplication" architecture works

- **Header & footer** are rendered once from JS and injected into every page.
- **Section renderers** (`ABMEC.sections.*`) each fill a mount element *only if it exists*
  on the current page, so the same code powers the home page and inner pages.
- **Declarative binding**: any element with `data-bind="path.to.value"` (or `-html`,
  `-src`, `-href`) is filled straight from `content.json`.

## Animations

- Smooth scrolling (Lenis), scroll-reveal + staggered cards, animated stat counters,
  hero parallax, section-title line growth, scroll-progress line on the process timeline.
- **3D effects**: scroll-driven 3D tilt on image cards (`.tilt-3d`) and a mouse-follow
  3D tilt on the hero showcase.
- Respects `prefers-reduced-motion`.

## Images

Images come from Unsplash URLs in the JSON. If any external image ever fails to load,
it automatically falls back to a clean branded SVG placeholder (see `ui.js`), so the
site never shows a broken-image icon. Swap any `image` URL in `content.json` with your
own product photos when ready.
