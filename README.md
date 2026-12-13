# TechSolutions

A single-page website for **TechSolutions**, a fictional digital product studio. It is a frontend showcase: art-directed layouts, motion that explains the content, and three small product interfaces built in React that visitors can actually use.

**Live:** https://techsolutions-nextjs.vercel.app/

![Hero](docs/screenshots/hero.jpg)

## Highlights

- **Hero "system board".** A code editor and a live component preview stay in sync: change the button variant and the code updates, and vice versa. The cards sit on different depths and lean towards the pointer, and they are wired together with animated SVG connectors.
- **Interactive capabilities.** Six services in an editorial list. Picking one changes a purpose-built illustration (browser layout, module diagram, design tokens, automation flow, API request, roadmap). On phones the list becomes an accordion.
- **Selected work you can click.** Three concept products rendered as real React interfaces with mock data, stacked as sticky cards that scale back as the next one arrives:
  - **Nexus Analytics**: KPI cards and an SVG area chart with a hover crosshair; the 7D / 30D / 90D switch updates every widget.
  - **EstateFlow**: property search where list and map are linked; filters, buy/rent modes and saved homes update instantly.
  - **Commerce Studio**: a furniture product page with colour variants that swap the photography, size-based pricing, a quantity stepper and a bag with feedback.
  
  Each one opens in an accessible `<dialog>` with the problem, the approach and what to try.
- **Pinned process story.** Discover → Design → Develop → Deliver is told while the section is pinned: a progress rail fills with scroll, each stage brings its own visual, and the rail items jump to a stage.
- **Toolkit constellation.** Technologies grouped by layer in an SVG/HTML graph; hovering or focusing a node highlights its branch and explains it.
- **Contact without a fake form.** Visitors choose what they are planning and the main button opens their email app with a short brief filled in. The address can also be copied. Nothing pretends to be sent.
- **Studio statement written by scroll.** The manifesto fills in word by word as it moves through the viewport, so the reading pace follows the scroll.
- **Small details that reward attention.** Section labels decode from random glyphs when they come into view, a thin progress line runs under the header, a fine grain texture sits over the paper, and the giant outlined wordmark in the footer reacts letter by letter to the pointer.
- **Spec mode.** Press <kbd>G</kbd> (or use the switch in the footer) to see the page the way it was designed: a 12-column grid overlay, and every section outlined with the component that renders it.
- **Keyboard-first.** Services can be browsed with the arrow keys, Home and End; the project dialog, mobile menu and toolkit graph all work without a mouse.

| Capabilities | Work | Process |
| --- | --- | --- |
| ![Services](docs/screenshots/services.jpg) | ![Work](docs/screenshots/work-commerce.jpg) | ![Process](docs/screenshots/process.jpg) |

| Toolkit | Contact | Mobile |
| --- | --- | --- |
| ![Toolkit](docs/screenshots/toolkit.jpg) | ![Contact](docs/screenshots/contact.jpg) | ![Mobile](docs/screenshots/mobile.jpg) |

## Design system

- **Palette:** warm paper (`#efece4`), ink (`#0f0f0d`) and one signal orange (`#ff4f1f`), with a volt green reserved for "live" states. Each concept project brings its own palette inside the frame.
- **Type:** Archivo as a variable font, using both weight and **width** axes: wide and heavy for statements, condensed and light for contrast. Instrument Serif italic for the editorial voice, JetBrains Mono for labels and code.
- **Fluid scale:** every size uses `clamp()`; spacing and radii are CSS custom properties.

## Engineering notes

| Area | Approach |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript, statically prerendered |
| Styling | Hand-written CSS Modules per component plus a small token layer in `globals.css`; CSS Grid, container queries, `clip-path`, masks, `color-mix()` |
| Motion | CSS transitions and keyframes for most effects; Framer Motion only for scroll-linked values (`useScroll`, `useTransform`), shared layout (nav pill) and enter/exit (`AnimatePresence`) |
| Reveals | One shared `IntersectionObserver` for every revealed element; headlines split into words that rise in sequence |
| Pointer effects | Magnetic buttons, hero parallax and a cursor companion run with `requestAnimationFrame` and only on fine pointers |
| Accessibility | Semantic sections and headings, skip link, `aria-expanded` / `aria-pressed` / `aria-current` states, native `<dialog>`, visible focus, live regions for changing values, `prefers-reduced-motion` respected everywhere |
| Performance | No video, no animation library on the critical path beyond Framer Motion, self-hosted subset fonts via `next/font`, WebP images sized for their slot (about 300 KB on first load) |

## Structure

```text
app/
  layout.tsx            Fonts, metadata, root layout
  page.tsx              Composes the sections
  globals.css           Tokens, base styles, reveal utilities
components/
  layout/               Header (scroll-aware nav, mobile menu), Logo, Cursor
  ui/                   Reveal, SplitText, SectionHeading, MagneticButton
  sections/
    hero/               Hero, HeroVisual, RotatingWord
    services/           Services, ServiceVisual
    work/               Work (stacked cases + dialog), previews/ Nexus, Estate, Commerce
    process/            Process (pinned story), StageVisual
    tech/               Toolkit constellation
    studio/             Studio statement, duotone spotlight image
    contact/            Brief builder, mailto, footer
lib/
  content.ts            Services, process, toolkit and copy, kept apart from markup
  projects.ts           Concept project data
  useActiveSection.ts   Active nav item from scroll position
public/media/           Optimised WebP photography
```

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

---

TechSolutions, its projects, people and numbers are fictional. Photography from [Unsplash](https://unsplash.com).

Designed and developed by [Arlind Hyseni](https://www.arlindhyseni.online).
