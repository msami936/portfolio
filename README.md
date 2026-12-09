# Muhammad Sami — Portfolio

Personal portfolio for **Muhammad Sami**, Software Engineer and MSc Computer Science student at the University of Helsinki, focused on full-stack engineering and AI engineering (LLM agents, RAG, multi-agent systems).

Built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Motion** and **lucide-react**.

## Design

- **Dark and light themes**: warm near-black or paper-white surfaces, a single ember accent and a cool signal blue for data visuals. The site defaults to dark; visitors can switch to light with the toggle in the nav, and the choice is saved. An inline script applies the theme before first paint, so there's no flash. All colours are CSS variables in `src/app/globals.css` (`:root` for dark, `[data-theme="light"]` for light), and the canvas and SVG diagrams read the same tokens.
- **Typography**: Geist (UI), Geist Mono (metadata), Instrument Serif italic (editorial accents), all self-hosted via `next/font`.
- **Hero visual**: a canvas animation of eight LLM agents morphing between *centralized* and *peer-to-peer* coordination, the two architectures compared in the MSc thesis. It pauses offscreen and renders statically for reduced-motion users.
- **Project imagery**: hand-built SVG architecture diagrams instead of stock screenshots.
- **Motion**: CSS-only load reveal for the hero (no hydration wait, good LCP), Motion scroll reveals, a magnetic CTA, a cursor-following spotlight on cards, and a shared-layout nav pill. All of it respects `prefers-reduced-motion`.

## Project structure

```
src/
  app/                 layout, page, metadata routes (sitemap, robots, OG image, manifest, icon), 404, error
  content/site.ts      ← ALL portfolio content lives here
  components/
    layout/            nav (client), footer
    sections/          hero, about, expertise, experience, projects, research, recognition, contact
    ui/                primitives, button, reveal, magnetic, spotlight card, brand icons
    visuals/           agent-graph (canvas, client), project-visuals (SVG, server)
  lib/structured-data.ts   schema.org Person JSON-LD
```

Sections are Server Components. Only the interactive pieces (nav, hero canvas, reveal and hover effects, contact form) ship client JavaScript. Every route is statically prerendered.

## Updating content

Edit **`src/content/site.ts`**. Search it for `TODO` to find the values that still need confirming:

| What | Where |
| --- | --- |
| Domain for canonical URL, sitemap and OG | `site.url` |
| Resume PDF | put the file at `public/resume.pdf` |
| Email (currently the address on your CV) | `profile.email` |
| Availability badge (set `null` to hide) | `profile.availability` |
| Community role descriptions | `community` |
| Publications, once public | `research.publications` |
| Profile photo (optional) | `profile.photo` |

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

## Deploy (GitHub Pages)

Every push to `master` builds a static export and publishes it to
**https://msami936.github.io/portfolio/** via `.github/workflows/deploy.yml`.

Build the same export locally:

```bash
STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/portfolio npm run build   # output in out/
```

**When you get a custom domain**

1. In `.github/workflows/deploy.yml` set `NEXT_PUBLIC_BASE_PATH: ""` and
   `NEXT_PUBLIC_SITE_URL: https://your-domain`.
2. Add the domain under the repo's *Settings → Pages → Custom domain* and create
   the DNS records GitHub shows you.
3. Push. Canonical URL, sitemap, robots and social preview URLs follow automatically.

The share images are static files (`src/app/opengraph-image.png`,
`twitter-image.png`); replace them if your name, role or tagline changes.

## Contact form

The form needs no backend. It validates input and opens the visitor's email app with the message pre-filled, so nothing is stored. To switch to a hosted service (Formspree, Resend and so on), replace `onSubmit` in `src/components/sections/contact-form.tsx`.
