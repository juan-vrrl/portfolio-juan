# Juan Verrel Tanuwijaya — Portfolio

A personal portfolio for a full-stack developer, built with Next.js 14, TypeScript, Tailwind CSS v4, and the App Router.

## Pages

- `/` — Left-aligned hero with a role typewriter, core stack, social links, and CV download.
- `/about` — Profile, quick facts, education timeline, and a brand-icon skills grid.
- `/projects` — Project explorer: a filterable, numbered index beside a sticky browser-window stage on desktop, an in-place accordion on mobile.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS v4 with CSS-first tokens in `app/globals.css`
- **Type:** Sora (display), Instrument Serif italic (heading accent), Manrope (body), JetBrains Mono (meta)
- **Icons:** Lucide + Simple Icons brand logos (`components/tech-icons.tsx`)
- **Motion:** CSS-only first-paint entrances (`components/enter.tsx`) and an IntersectionObserver reveal primitive for scrolled content (`components/reveal.tsx`)
- **Backgrounds:** Vanta.js effects, one per route

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev     # Development server
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # ESLint
```

## Structure

```text
app/
  layout.tsx           # Fonts, metadata, navigation, global providers
  globals.css          # Design tokens, utilities, reveal/motion rules
  page.tsx             # Home
  about/page.tsx       # About
  projects/page.tsx    # Projects page shell and metadata
components/
  backgrounds.tsx      # Persistent Vanta layers (lazy build, pause/resume, frame governor)
  vanta-effects.ts     # Effect options and render budget per route
  page-shell.tsx
  floating-navigation.tsx
  enter.tsx            # First-paint CSS entrance
  reveal.tsx           # Scroll-triggered reveal
  section-heading.tsx
  skills-section.tsx
  education-timeline.tsx
  project-explorer.tsx # Project index, filter, stage, and mobile accordion
  tech-icons.tsx
  typing-phrases.tsx
  social-links.tsx
  ui/                  # shadcn-style primitives
lib/
  backdrop.ts          # "Background is ready" signal for foreground motion
  projects.ts          # Project data
  utils.ts
public/                # Images, CV, favicon
```

## Notes

- All motion respects `prefers-reduced-motion`.
- Above-the-fold content uses the `.enter` CSS animation, so it paints and animates without waiting for hydration. `Reveal` is only for content further down the page.
- Panels use the `.surface` utility (a near-opaque tint with a lit top edge) rather than `backdrop-filter`. A backdrop blur over an animated canvas is recomputed every frame, so avoid adding one to anything that sits on the page background.

### Projects

Project entries live in `lib/projects.ts`; add one there and it appears in the index with the next number. `components/project-explorer.tsx` shows the selected project in a sticky stage on large screens and expands it in place below `lg`. A preview image is only requested once its project has been opened, hovered, or focused, and the stage cross-fades between the ones already loaded. Arrow keys, Home, and End move through the index.

### Backgrounds

Each route has one Vanta scene in a persistent, fixed layer (`components/backgrounds.tsx`):

- **Built lazily, one at a time.** Only the current route's scene is created, after `load`, once the entrance animation has finished, on an idle frame. Other scenes are built the first time their route is visited; their code is prefetched while idle. Creating a WebGL context and compiling its shaders blocks the main thread, so nothing is prewarmed.
- **Kept, not rebuilt.** Hidden layers are paused and `visibility: hidden`; returning to a route resumes its scene and cross-fades.
- **Faded in.** A layer only becomes visible after its scene has rendered, and the typewriter waits for that signal (`lib/backdrop.ts`).
- **Render budget per effect** (`render` in `components/vanta-effects.ts`): starting pixel ratio (never above the device's, capped at 2x), an optional frame-rate ceiling for slow ambient motion, and whether MSAA is worth paying for. Fog renders at half resolution, which is Vanta's own default for that effect.
- **Frame governor.** If frames stay slow, the active scene's resolution steps down toward its `minPixelRatio`. A step that does not make frames faster is reverted, so a throttled tab or battery saver never costs sharpness. Hardware that keeps up stays at full resolution.
- Reduced-motion users get the static gradient (`.backdrop-base`) and no WebGL.
- Project images are served through `next/image` with AVIF/WebP output; `sharp` is installed for production image optimization.
- Large source images for the heaviest project cards are available as optimized `.webp` files under `public/`.
