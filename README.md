# M. Wardah — Portfolio

Personal portfolio of a junior software engineer, a frontend-focused full-stack JavaScript developer. A single-page site set in a dark, gold-engraved world with rose petals drifting across a canvas.

## Stack

- **React 19** + **TypeScript**, built with **Vite**
- Plain CSS with custom properties, no UI framework
- A 2D canvas for the falling petals: sprites are pre-rendered once, then tumbled each frame
- Scroll reveals with `IntersectionObserver`; content never stays hidden if the app fails to load
- Self-hosted fonts via Fontsource: Cinzel, EB Garamond, Amiri (Arabic) and Tajawal
- Skill icons from [Simple Icons](https://simpleicons.org), drawn in the site's gold

Respects `prefers-reduced-motion`: the petals freeze and every reveal becomes a plain fade.

## Getting started

```sh
npm install
npm run dev       # http://localhost:5173
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |

## Editing content

All the copy lives in [`src/content.ts`](src/content.ts): role, pitch, project details, About text and skills. Footer links are at the top of [`src/components/footer/Footer.tsx`](src/components/footer/Footer.tsx).

The Résumé buttons link to `/resume.pdf`; put the file at `public/resume.pdf`.

## Project structure

```
src/
  components/
    backdrop/   smoke, vignette and the canvas petal field
    navbar/     fixed navbar and mobile menu
    footer/     closing rule, contact links, copyright
    ui/         shared ornaments (diamond, rule, section heading) and buttons
  sections/     Hero, Projects, About, Contact
  reveal/       scroll-reveal hook and its styles
  content.ts    all site copy
  index.css     tokens: colours, fonts, spacing rhythm
```

Spacing follows two tokens in `src/index.css`: `--section-gap` between sections and `--heading-gap` between a heading and its content.

## Deploying

Any static host works. On Vercel or Netlify, use build command `npm run build` and output directory `dist`.

Link previews (Open Graph tags in `index.html`) need the site's full address. On Vercel and Netlify it's picked up automatically; with a custom domain or another host, set the `SITE_URL` environment variable (e.g. `https://example.com`) for the build.

The preview image is `public/og.png`. Its source is the page at `/og/` on the dev server, drawn with the site's own backdrop and type: to update it, open that page at 1200×630 with reduced motion on (for a still frame) and screenshot it.
