# AGENTS.md

Guidelines for AI coding agents working in `jeab-ecosystem-web`.

## Commands

Run all commands from `/Users/ployiiv/.gemini/antigravity/scratch/jeab-ecosystem-web` (or pass `--prefix`):

- **Dev server:** `npm run dev`
- **Type-check & production build:** `npm run build` (`tsc -b && vite build`)
- **Preview production build:** `npm run preview`

Always run `npm run build` after code changes to verify TypeScript (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) and Vite bundling succeed without errors.

## Architecture & Data Flow

- **Single source of truth for copy & structured content:** `src/data/ecosystemData.ts` holds `NAV_LINKS`, `HERO_DATA`, `PLATFORM_CATEGORIES`, `PLATFORM_CARDS`, `FAQ_ITEMS`, `DOWNLOAD_APPS`, `MASONRY_ITEMS`, and `CONTACT_INFO`. Update content here rather than hardcoding text inside components.
- **Styling & tokens:** Tailwind CSS v4 is configured via `@tailwindcss/vite` in `vite.config.ts` and `@theme` tokens in `src/index.css`. Use `cn()` from `@/lib/utils` (`src/lib/utils.ts`) for conditional class merging.
- **Path aliases:** `@/*` resolves to `./src/*` in both `tsconfig.json` and `vite.config.ts`.
- **Static assets:**
  - `JNITI` (`jniti-1.webp` .. `jniti-6.webp`) and `JEAB` (`jeab-1.webp` .. `jeab-5.webp`) carousel screenshots live in `public/images/carousel/` and are referenced as `/images/carousel/...`.
  - Platform logos in `src/components/BrandLogos.tsx` load from the reference site URLs and fall back to inline Lucide icons if an image fails to load.
- **Section order:** Keep the main-page sequence in `src/App.tsx` as Hero → Feature Carousel → `EcosystemBenefitsSection` (Why choose this ecosystem) → FAQ → CTA → Footer unless the user explicitly asks to reorder it. `EcosystemBenefitsSkeleton` must remain paired with this section while loading.

## UI, Accessibility & Motion Contracts

- **Skeleton parity:** `src/App.tsx` renders section skeletons from `src/components/Skeletons.tsx` while `isLoading` is `true` (and exposes a "จำลอง Skeleton Loading" toggle). If you change the layout or structure of any section (`FloatingNavbar`, `HeroSection`, `FeatureCarouselSection`, `EcosystemBenefitsSection`, `FaqSection`, `CtaMasonrySection`, `FooterSection`), update its corresponding skeleton in `Skeletons.tsx` to match and preserve `role="status"` and `aria-busy="true"`.
- **Accessibility (WCAG 2.1 AA):**
  - Keep WAI-ARIA patterns intact: `role="tablist"` / `role="tab"` / `role="tabpanel"` in `FeatureCarouselSection.tsx`, `role="dialog"` + `aria-modal="true"` + `Escape` close + focus management in modals (`FeatureCarouselSection.tsx`, `DemoRequestModal.tsx`), and `aria-expanded` / `aria-controls` in `FaqSection.tsx`.
  - Use native `<button>` and `<a href>` elements for interactive controls; never attach click handlers to non-interactive `<div>` elements.
- **Reduced motion:** `App.tsx` wraps the app in `<MotionConfig reducedMotion="user">`. Any custom animation loops (such as `TextGenerateTypewriter.tsx`) must also check `useReducedMotion()` and provide a static fallback.
- **Hero H1 centering:** In `HeroSection.tsx`, keep the typewriter platform word inside its centered flex container with `min-h-[1.45em]` so cycling between `PMCENTER`, `JNITI`, and `JEAB` causes zero horizontal or vertical layout shift.
- **Hero showcase and CTA:** Preserve the Safari-style chrome and the `CONNECTED PROPERTY ECOSYSTEM` / Real-Time content inside the Hero frame. The Hero primary Demo control is an anchor to `#cta`; do not replace it with unrelated navigation.
- **Hero connector beam:** The desktop-only connector (`md` and above) in `HeroSection.tsx` uses `AnimatedBeamFanOut` (`src/components/shadcn-space/animated-beam/animated-beam-05.tsx` and `animated-beam-05.css`). It draws SVG S-curves from the bottom center of `PMCENTER` (`200, 0`) to the top centers of `JEAB` (`98.4, 80`) and `JNITI` (`301.6, 80`) with `animated-beam-05-pulse` and `animated-beam-05-target-ring`. Pass `reducedMotion` from `useReducedMotion()` and keep `@media (prefers-reduced-motion: reduce)` intact. The mobile-only sync-status pill remains the fallback.
