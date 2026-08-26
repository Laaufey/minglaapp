# Mingla — Landing Page

A single, fast-loading marketing page built with the Next.js App Router. Every
route is statically prerendered at build time — there's no server, database,
or client-side routing overhead, so it loads and feels like a lightweight
single-page app.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static rendering)
- TypeScript (strict)
- Tailwind CSS v4 (CSS-first theme, no config file)
- Zero UI dependencies — icons and illustrations are hand-written SVG

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is taken,
Next.js will pick the next free one and print the URL to use instead.

## Project structure

```
src/
  app/                Routes, layout, metadata, SEO file conventions
    layout.tsx         Fonts, <html>/<body>, global <head> metadata, JSON-LD
    page.tsx            Composes the page from section components
    globals.css          Design tokens (colors, spacing) + base styles
    sitemap.ts, robots.ts, icon.tsx, apple-icon.tsx, opengraph-image.tsx
  components/
    layout/             Header (with a JS-free mobile menu) and Footer
    sections/            Hero, Benefits, Testimonials, FinalCta
    ui/                  Small shared primitives (Button, Container)
  lib/
    site-config.ts       Single source of truth for name, copy, links, nav
public/
  hero-illustration.svg  Placeholder hero artwork
```

## Editing content

- **Copy, nav links, social URLs, and the production domain** live in
  [`src/lib/site-config.ts`](src/lib/site-config.ts) — start there.
- **Section copy** (headings, benefits, testimonials) lives directly in each
  component under `src/components/sections/`.
- **Colors and fonts** are CSS custom properties in
  [`src/app/globals.css`](src/app/globals.css) under `:root` (light) and the
  `prefers-color-scheme: dark` block (dark). The page already adapts to the
  visitor's OS-level color scheme.
- **Hero artwork** is `public/hero-illustration.svg` — swap it for a real
  product screenshot or illustration and update the `alt` text in
  [`Hero.tsx`](src/components/sections/Hero.tsx).
- **Social preview image** is generated on the fly in
  [`src/app/opengraph-image.tsx`](src/app/opengraph-image.tsx) so it always
  matches the current copy — no separate image file to keep in sync.

## Notable behavior

- The mobile navigation menu uses a native `<details>`/`<summary>` disclosure,
  so it's keyboard- and screen-reader-accessible with zero JavaScript.
- Smooth anchor scrolling is CSS-only and disabled automatically for visitors
  who set `prefers-reduced-motion: reduce`.
- The final call-to-action's email field is a working client-side form
  (loading → success states) with no backend wired up yet — swap the
  `handleSubmit` stub in [`FinalCta.tsx`](src/components/sections/FinalCta.tsx)
  for a real API call when you add one.

## Scripts

```bash
npm run dev      # start the dev server
npm run build    # production build (also type-checks)
npm run start    # serve the production build locally
npm run lint     # ESLint
```

`npm run build` runs a full TypeScript check as part of the build — run it
before shipping any change.

## Deployment

The app is fully static, so it deploys anywhere that can serve a Next.js
build:

- **[Vercel](https://vercel.com)** (recommended): push to a Git repo, import
  the project, and it builds and deploys automatically with zero config.
- **Any Node host**: run `npm run build` then `npm run start`.
- **Static export**: if you don't need Next's image optimization at runtime,
  add `output: "export"` to `next.config.ts` and run `npm run build` — the
  static site will be emitted to `out/`.

Before launching, update `url` in `src/lib/site-config.ts` to your real
domain — it feeds canonical URLs, Open Graph tags, and the sitemap.
