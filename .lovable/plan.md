# ChronoLux Build Plan

A  full page website with hero section and all the , cinematic React site for a premium vintage watch boutique, with live 3D, smooth scroll, scroll-triggered animations, tilt cards, a custom cursor, and a secure contact form.

## Stack & setup

- React 19 + Vite + TS (already in template, TanStack Start).
- Add deps: `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `@gsap/react`, `lenis`, `vanilla-tilt`, `framer-motion`, `lucide-react`.
- Fonts: Playfair Display + Inter via `<link>` tags in `src/routes/__root.tsx` head (per stack rules — never `@import` URLs in styles.css).
- Tailwind v4 already present; add ChronoLux color tokens to `src/styles.css` under `@theme` (obsidian, midnight, charcoal, gold/+light/+dark, silver/+muted, crimson, ivory). Keep semantic shadcn tokens intact; map background/foreground to obsidian/silver for dark luxury baseline.
- All content lives on `/` (`src/routes/index.tsx`); replace placeholder.

## File structure

```
src/
  routes/
    __root.tsx          (fonts, meta, CSP/X-Frame/Referrer meta, security console warn)
    index.tsx           (composes all sections)
  components/chronolux/
    Navbar.tsx
    CustomCursor.tsx
    Hero.tsx
    FloatingWatchScene.tsx     (R3F canvas, 6 objects, mouse parallax)
    ParticleField.tsx          (canvas 2D, 80 gold particles)
    Collection.tsx + WatchCard.tsx + MiniWatch3D.tsx
    Stats.tsx                  (IntersectionObserver count-up)
    About.tsx + GearMechanism3D.tsx
    Services.tsx + ServiceCard.tsx + ServiceIcon3D.tsx
    Testimonials.tsx           (framer-motion 3D stack carousel)
    ContactForm.tsx
    Footer.tsx
    ErrorBoundary.tsx
    GoldSpinner.tsx
  hooks/
    useRateLimit.ts
    useSecurityAudit.ts
    useMousePosition.ts
    useIsMobile.ts (reuse existing use-mobile)
    useLenisGsap.ts
  lib/chronolux/
    sanitize.ts               (strip script/iframe/javascript:/on*= )
    watchData.ts              (6 watches, 5 testimonials)
```

## Sections

1. **Hero** — full-viewport R3F canvas behind centered text; gold gradient H1 "Time / Elevated."; framer-motion letter-stagger entrance; primary gold-gradient CTA + ghost CTA; bouncing scroll chevron; ParticleField behind canvas.
2. **FloatingWatchScene** — 6 objects per spec: crown (stacked cylinders), gear (torus + radial boxes), hero watch case with real-time hour/minute hands + mouse parallax rotation, octahedron diamond with pulsing inner PointLight, compass-rose (8 radial boxes), helical spring (tube spiral, scale.y pulse). Ambient + directional + 2 point lights, fog. Wrapped in Suspense + ErrorBoundary with static gold-gradient fallback.
3. **Collection** — 6 glassmorphic cards (Seiko/Omega per spec) in auto-fit grid; each card has 120×120 MiniWatch3D (rotating cylinder watch), name/year/quote/price/condition dots; VanillaTilt init on mount (disabled on mobile); spring lift on hover.
4. **Stats** — 4 counters (2847 / 38 / 6 / 99.2) animated on scroll with easeOutExpo, dividers width 0→100%, radial-gradient background.
5. **About** — split layout: left = R3F exploded gear mechanism (5–7 interlocked cylinders), right = eyebrow + H2 + 3 paragraphs with GSAP line-by-line reveal; oversized faint gold quotation mark backdrop; left panel rotateY entrance.
6. **Services** — 3 glass cards (Authentication / Restoration / Acquisition), each with 80×80 R3F icon (shield octahedron / gear torus / crystal octahedron); conic-gradient hover border; rotateX flip-in on scroll.
7. **Testimonials** — 5 quotes in framer-motion AnimatePresence 3D stack (active full, behind cards scaled+translateZ+blurred), arrows, 5s autoplay, oversized gold `"` glyph.
8. **Contact** — floating-label fields (name/email/phone/interest select/message), honeypot `website`, hidden CSRF token (UUID in useRef), `sanitizeInput` on all fields, `useRateLimit(3, 60000)` with countdown in submit button, success checkmark via framer-motion. Console-logs CSRF validation.
9. **Navbar** — fixed pill, frosted gold-bordered glass, magnetic links via mousemove translate, scroll-state darkening, mobile hamburger → full-screen staggered overlay with rotateY page-flip.
10. **Footer** — 3-column layout per spec, gold SVG wave divider, spinning social icons on hover, magnetic links, GSAP rise-on-scroll.
11. **CustomCursor** — outer ring (lerp 0.12) + inner dot (instant); state changes for text/button/card hovers via data attributes; 8-dot trail; click burst of 8 particles. Hidden on mobile.

## Cross-cutting behavior

- **Lenis + GSAP**: initialize in `useLenisGsap` hook mounted once in `index.tsx`; register ScrollTrigger; wire `gsap.ticker` to `lenis.raf`. Per-section ScrollTrigger animations per spec (collection z-fly, stats counters, about reveal+rotate, services flip, footer rise).
- **Security**: CSP/X-Frame/Referrer `<meta>` injected in root head; honeypot + rate-limit + sanitizer + CSRF in contact form; console warning on mount; all external links get `rel="noopener noreferrer" target="_blank"`; ErrorBoundary around every R3F canvas with gold-gradient static fallback.
- **Performance**: `useIsMobile` gates VanillaTilt off, particle count → 20, replaces mini 3D canvases with CSS-rotated SVG, lowers hero geometry segments; `React.lazy` + Suspense around heavy 3D sections; `GoldSpinner` fallback.
- **SEO/head**: route `head()` sets title "ChronoLux — Time, Elevated.", description, og:title/description/type=website, og:url=/, canonical=/. Root sets viewport, charset, security meta tags, font links.

## Technical notes

- All R3F work runs client-side; canvases mount inside `useEffect`-gated wrappers or `<ClientOnly>`-style guards (check `typeof window`) to avoid SSR/`window is not defined` crashes during TanStack Start prerender.
- Real-time watch hands computed in `useFrame` from `new Date()` each frame.
- VanillaTilt imported dynamically inside `useEffect` to keep it client-only.
- Tailwind v4: register every new color in `@theme` (`--color-obsidian`, etc.) so utilities like `bg-obsidian text-gold` work. Glass utilities defined via `@utility glass-panel { ... }`.
- No hardcoded white/black — use `silver`/`obsidian` tokens everywhere.

## Out of scope

- No backend submission (form is simulated per spec).
- No CMS — watch + testimonial data is static in `lib/chronolux`.
- No auth, no Lovable Cloud needed.

Ready to build on approval.