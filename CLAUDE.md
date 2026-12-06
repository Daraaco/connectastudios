# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Connectastudio — marketing site for a digital studio (design, web development, apps, VR/AR, WhatsApp chatbots, marketing) based in **Saltillo, Coahuila, México**. Single-page React app, **bilingual ES/EN** with Spanish as the default. Static SPA plus one PHP file for the contact form; no database, no auth.

## Commands

```bash
npm run dev        # Vite dev server
npm run build      # regenerates public/sitemap.xml, then builds -> dist/
npm run lint       # oxlint (NOT eslint)
npm run preview    # serve the built dist/
npm run sitemap    # regenerate public/sitemap.xml alone
```

There is no test suite and no test runner installed.

`build` runs [scripts/generate-sitemap.js](scripts/generate-sitemap.js) first — the sitemap is a build artifact, so never hand-edit `public/sitemap.xml`.

Linting uses **oxlint**, configured in `.oxlintrc.json` with the `react` and `oxc` plugins. `react/rules-of-hooks` is an error; `react/only-export-components` is a warning — that warning is why `src/i18n/language.js` (hooks) is split from `src/i18n/LanguageProvider.jsx` (component), and why `src/lib/cookieSettings.js` is split from `CookieNotice.jsx`. Keep that separation when adding context or event bridges.

`README.md` is still the stock Vite template and documents nothing about this project.

## Stack notes that differ from the usual defaults

- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin. There is **no `tailwind.config.js`** — the entire design system lives in the `@theme` block of [src/index.css](src/index.css). Add or change tokens there, not in a config file.
- **JavaScript, not TypeScript.** Files are `.jsx`/`.js`; `jsconfig.json` supplies the `@/*` path alias (mirrored in `vite.config.js`).
- **`motion`** (the Motion One / Framer Motion successor) is the animation library — import from `motion/react`.
- **anime.js** is imported in exactly one place ([src/components/sections/Hero.jsx](src/components/sections/Hero.jsx)) for the hero's self-drawing SVG stroke. Keep it there; it is deliberately not part of any other bundle.
- **`ogl`** is likewise imported in exactly one place ([src/components/motion/Scanner.jsx](src/components/motion/Scanner.jsx)) for the global WebGL background. Same rule: keep it there.
- **React 19** with `StrictMode`. The React Compiler is not enabled.

## Bilingual architecture (ES/EN)

Two rules come from the client brief and are load-bearing — [src/i18n/LanguageProvider.jsx](src/i18n/LanguageProvider.jsx) documents both:

1. **First load is always Spanish**, regardless of browser language. `navigator.language` is deliberately never consulted; initial state is a hard-coded `'es'`, and a saved preference is applied in an effect *after* the first render.
2. The choice persists in **`sessionStorage`, not `localStorage`** — it survives navigation within a tab, but a fresh visit restarts in Spanish.

Both languages live at the **same URL**; switching language never changes the route. That is why `Seo` emits `es`, `en` and `x-default` hreflang tags all pointing at the same address.

Two complementary translation mechanisms — pick by where the text lives:

- **`useT()`** for copy written inline in a component: `t('Hablemos', "Let's talk")`. Chosen over a key/dictionary so the Spanish text stays visible in the JSX.
- **`pick(field, lang)`** for content from `src/data/`, where translatable fields are `{ es, en }` objects. It falls back to `es`, then `''`, so partially-translated data does not crash.

`LanguageProvider` wraps the router in [src/main.jsx](src/main.jsx) (Navbar, Footer and legal pages all need the language) and keeps `document.documentElement.lang` in sync for screen readers.

## SEO layer

Because this is a client-rendered SPA, every route would otherwise serve the same `<title>` and description. [src/seo/](src/seo/) fixes that with direct DOM writes rather than a helmet library:

| File | Role |
|---|---|
| `Seo.jsx` | Per-page `<title>`, description, robots, Open Graph, Twitter card, canonical, hreflang. Exports `SITE_URL`. |
| `meta.js` | All page titles/descriptions for both languages in one table, so competing titles are visible side by side. `meta(key, lang)` resolves an entry. |
| `StructuredData.jsx` | One JSON-LD `<script>` (`ProfessionalService` + services + FAQ), replaced rather than appended on language change. Mounted once in `RootLayout`. |

Every page renders `<Seo title={m.title} description={m.description} />` with `const m = meta('<key>', lang)`. Legal pages and the 404 pass `noindex` — and for the same reason are excluded from the generated sitemap. Adding a page means adding its entry to `meta.js` **and** to `STATIC_ROUTES` in the sitemap script.

**Known limitation, documented in `Seo.jsx`:** WhatsApp/Facebook/Twitter crawlers do not run JS, so shared internal links use the `index.html` Open Graph tags (the homepage's). Fixing that requires pre-rendering per-route HTML at build time.

Canonical URLs give the homepage a **trailing slash** (`https://connectastudio.com/`) to match `index.html` and the sitemap `<loc>`. Do not "normalize" it away — two spellings of one URL declaring each other canonical is the bug this avoids.

## Design token system

`src/index.css` defines a Material-style dark palette ported 1:1 from a Stitch design export. Token names are preserved so the original markup's class names keep working:

- Colors: `bg-surface-container-low`, `text-on-surface-variant`, `text-outline`, etc.
- **`text-champagne` / `bg-champagne` (`#C9A24B`) is the brand gold — the only chromatic color in the palette.** Everything else is neutral. Use it for accents, focus rings, and active states.
- Spacing: `p-stack-lg`, `px-margin-mobile`, `px-margin-desktop`, `gap-gutter`
- Type: `font-display`/`text-display`, `font-headline-lg`/`text-headline-lg`, `font-body-lg`, `font-label-caps` (each font family pairs with a size token of the same name)
- Easing: `ease-luxe` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) — the site-wide easing curve, duplicated as the `EASE` constant in motion components
- Layout: `max-w-container-max` (1440px)

The three display sizes (`.text-display`, `.text-headline-lg`, `.text-headline-md`) are overridden with `clamp()` in `@layer base` for fluid scaling — the raw `--text-*` values are the desktop ceiling, not what actually renders.

The `@theme` block also maps shadcn/ui's base role names (`--color-border`, `--color-ring`, `--color-muted`, …) onto this palette, so components pulled in via the shadcn/Kokonut CLI inherit the site's look instead of shipping default zinc/violet.

## Motion architecture

Every animated component follows the same contract, and new ones must too:

1. **Call `usePrefersReducedMotion()` and provide a static fallback.** Not a shorter animation — an unanimated render at the final state. `src/index.css` has a global CSS guard as backup, but the JS layer is the primary mechanism.
2. **Animate only `opacity` and `transform`.** Never layout properties.
3. Hover-driven effects also gate on `usePointerFine()` (see `Magnetic`) — on touch devices a hover transform fires after a tap and reads as a bug.

Primitives in [src/components/motion/](src/components/motion/):

| Component | Purpose |
|---|---|
| `Reveal` / `RevealGroup` + `RevealItem` | The scroll-reveal primitive. Use the Group/Item pair for staggered lists; the parent owns timing. |
| `WordReveal` | Masked word-by-word heading reveal. Takes `text` + `accentWords` (prefix-matched, rendered in champagne). Keeps the full string in `aria-label` with fragments `aria-hidden`. |
| `PageTransition` / `ScrollProgress` | Route cross-fade (keyed by pathname in `App.jsx`) and the gold scroll bar. |
| `Parallax` / `ParallaxImage` | Scroll-linked `y` transform. `ParallaxImage` overscales to `scale-110` so travel never exposes an edge. |
| `Magnetic` | Cursor-following lean, spring-backed. |
| `Marquee` | Seamless infinite scroll — duplicates children and translates exactly `-50%`. |
| `CountUp` | rAF wall-clock counter, fires once in view. Infers decimal places from the target so `1.4` doesn't render as `1`. |
| `CircularText` | Rotating text ring (Home only). Measures each glyph on a canvas so letters space evenly, then animates only `rotate`. |
| `Scanner` | The global WebGL background — see below. A default export, unlike every other primitive. |

## The global WebGL background

`RootLayout` mounts [src/components/motion/Scanner.jsx](src/components/motion/Scanner.jsx) once, inside a `pointer-events-none fixed inset-0 -z-10` wrapper, so one viewport-sized canvas sits behind **every** page at any scroll height. It is the only consumer of the `ogl` dependency and the only WebGL in the project.

The long prop list in `RootLayout` is tuned, not arbitrary — the inline comments record why: brand gold replacing the demo's violet/pink, a much lower `scale` because the demo framed a 600px block and at full screen left the centre empty, and `opacity={0.75}` measured against a real GPU render at 6.79:1 text contrast (above the 4.5:1 AA floor). Re-tune against those constraints rather than dropping in fresh numbers.

Three failure modes are already handled inside the component; preserve them when editing:

- **No WebGL2** — OGL throws while constructing the `Renderer`. That happens inside an effect, so an uncaught throw unmounts the whole React tree and blanks the site. It is caught so only the background is lost.
- **Reduced motion** — paints a single frame and never starts the loop. Same contract as the rest of `motion/`, but implemented locally with `matchMedia` instead of the hook.
- **Offscreen or hidden tab** — an `IntersectionObserver` plus `visibilitychange` stop the rAF loop, and `dpr` is capped at 2.

## Vendored component provenance

Four separate upstreams are copied into this repo and hand-modified. In each case the file header documents the adaptation, and re-running an upstream CLI or re-pasting from the source silently reverts it:

| Location | Source | Local changes |
|---|---|---|
| `src/components/kokonutui/` | [KokonutUI](https://kokonutui.com) (registry in `components.json`) | Palette swapped to champagne, reduced-motion support added, props changed |
| `src/components/motion/Scanner.jsx` | [React Bits](https://reactbits.dev) | Reduced-motion guard; pointer listened on `window`, since the canvas is a background and never receives the mouse |
| `src/components/motion/CircularText.jsx` | Originkit ("Text Ring") | TS→JSX, `framer-motion`→`motion/react`, reactive `usePrefersReducedMotion` replacing a once-per-render read, site tokens as defaults |
| `src/components/ui/button.jsx` | shadcn/ui | Radix `asChild`/`Slot` deliberately stripped to avoid the `radix-ui` dependency |

## Content and routing

**All site content is hardcoded in [src/data/content.js](src/data/content.js)** — studio details, services, projects, process steps, team, values, stack, FAQ, stats, social links, WhatsApp deep link. Legal copy lives separately in [src/data/legal.js](src/data/legal.js) (`legalPage(slug, lang)` / `legalPages(lang)`). Pages import these constants and map over them. To change site copy or add a project/service, edit those files; do not hardcode content into page components — and remember translatable fields are `{ es, en }` pairs read through `pick()`.

Projects are keyed by `slug`; `/proyectos/:slug` looks up `PROJECTS` and `<Navigate>`s to `/proyectos` on an unknown slug. The sitemap script scrapes those slugs **with a regex** over `content.js` (it cannot import the module, which pulls in `lucide-react`), so keep `PROJECTS` entries written as single-quoted `slug: '...'` literals after the `export const PROJECTS` marker or they will silently vanish from the sitemap. Services intentionally have no page of their own — they are anchors within `/servicios`.

Routes are Spanish: `/servicios`, `/proyectos`, `/proyectos/:slug`, `/proceso`, `/estudio`, `/contacto`, plus legal (`/privacidad`, `/cookies`, `/aviso-legal`) and a `*` 404.

`App.jsx` eagerly bundles `Home` (landing route, must paint fast) and lazy-loads every other page. Keep that split when adding routes.

`RootLayout` handles scroll restoration on navigation while honoring in-page hash links (`/servicios#seo`), and mounts `Scanner`, `StructuredData` and `CookieNotice`.

## Cookie notice

[src/components/layout/CookieNotice.jsx](src/components/layout/CookieNotice.jsx) stores one value under `cs_cookie_consent` in `localStorage`. The site sets **no analytics and no advertising cookies** — that single technical cookie only remembers the choice, which is why the banner is non-modal and does not trap focus. Every storage access is wrapped in try/catch (private mode throws); on failure nothing is recorded, which is the correct fail-closed behavior. The footer's "Configurar cookies" link reaches the banner across the tree via the `cs:open-cookie-settings` window event in [src/lib/cookieSettings.js](src/lib/cookieSettings.js).

## Contact form

[src/pages/Contacto.jsx](src/pages/Contacto.jsx) validates client-side and **POSTs JSON to `/contact.php`** — [public/contact.php](public/contact.php) is the only server-side code in the project. It runs on Hostinger shared hosting and sends via PHP `mail()`.

Things that will break if changed carelessly:

- **`From` must be an address on the domain** (`no-reply@connectastudio.com`) or Hostinger rejects the send; the visitor's address goes in `Reply-To`. Both that mailbox and the destination `hola@connectastudio.com` must exist in hPanel → Emails.
- A **honeypot** field named `website` — hidden from people, filled by bots. It returns `200 {ok:true}` on a hit, deliberately, so the bot learns nothing.
- Inputs are stripped of control characters (including `\r\n`) before reaching mail headers — that strip is header-injection defense. The message body keeps its newlines because it is never used in a header.
- Destination addresses are the `MAIL_TO` / `MAIL_FROM` constants at the top of `public/contact.php`. Edit them there, never in `dist/`, which is overwritten every build.

Returns `422` with a per-field `errors` object on validation failure, `500` when `mail()` fails.

## Deployment

Primary target is **Hostinger**; [DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md) is the authoritative runbook, including the PowerShell snippet that builds the upload zip.

Use that snippet rather than plain `Compress-Archive`: it writes entry paths with forward slashes. `Compress-Archive` emits `\`, which hPanel's extractor does not read as folders, and the site deploys with no CSS.

The build output is a static SPA needing a catch-all rewrite to `index.html`, provisioned for three hosts:

- `public/.htaccess` — Apache/Hostinger. The critical one: SPA fallback (excluding `contact.php`, `sitemap.xml`, `robots.txt`), compression, immutable caching for hashed assets with HTML never cached, security headers, and denial of `.env`/`*.log`/`*.md`/`package.json`. It starts with a dot, so hPanel's file manager hides it unless "show hidden files" is on.
- `vercel.json` — Vercel rewrites
- `public/_redirects` — Netlify-style; inert on Apache but shipped anyway to avoid maintaining two builds

Without one of these, deep links like `/proyectos` 404 on refresh. Note `contact.php` is PHP — it works on Hostinger but not on a static Vercel/Netlify deploy, which would need a serverless function instead.

`connectastudio-hostinger.zip`, `hostinger-upload/` and `dist/` are build artifacts (git-ignored); `connectastudio-hostinger/` is a checked-in copy of a previous upload payload. Never edit any of them by hand — change `src/` or `public/` and rebuild.
