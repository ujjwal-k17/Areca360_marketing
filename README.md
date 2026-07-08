# Areca 360 — marketing site

A single-page marketing site for **Areca 360**, an AI-native operating system for
steel trading & processing whose intelligence is powered end-to-end by a single
Claude layer. Live product: **[360.arecasteel.com](https://360.arecasteel.com)**.

Built to a bespoke design system — **"Ferrous Logic"**: a precise engineering /
blueprint spec-sheet. Near-monochrome, hairline rules, generous negative space,
mono type for every figure, and one warm accent used sparingly.

---

## Stack

| Concern    | Choice                                             |
| ---------- | -------------------------------------------------- |
| Framework  | Next.js 14 (App Router) + TypeScript               |
| Styling    | Tailwind CSS 3 (CSS-variable-driven palette)       |
| Motion     | Framer Motion — subtle scroll/reveal only          |
| Fonts      | Big Shoulders Display, Instrument Sans (`next/font/google`), Geist Mono (self-hosted, `/public/fonts`) |
| Output     | Fully static (`output: "export"`) — no backend     |
| Deploy     | Vercel (or any static host)                        |

The site is a single landing page (`app/page.tsx`) composed of one component per
section. It is responsive, keyboard-navigable, respects `prefers-reduced-motion`,
and targets WCAG AA contrast.

---

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Production build (static export)

```bash
npm run build
# static site is emitted to ./out
```

`out/` is a plain static bundle — serve it with any static file server, e.g.:

```bash
npx serve out
```

## Deploy to Vercel

Push the repo and import it in Vercel — it auto-detects Next.js. No environment
variables or server functions are required. To deploy the exported static bundle
to any other host (S3, Netlify, GitHub Pages, Nginx), upload the contents of
`out/` after running `npm run build`.

---

## Project structure

```
app/
  layout.tsx        # fonts, metadata, skip-link
  page.tsx          # assembles the sections
  globals.css       # palette CSS variables, @font-face (Geist Mono), base styles
components/
  TopBar.tsx            # sticky slim nav
  Hero.tsx              # ARECA 360 + coil motif + spec strip
  ClaudeLayer.tsx       # the centerpiece — one layer, two brains
  WhatClaudeProduces.tsx# three evidence artifacts (invoice / verdict / MCP)
  LiveSystem.tsx        # three live-system stat tiles
  Platform.tsx          # run → underwrite → one platform + business model
  Footer.tsx
  CoilRing.tsx          # signature concentric "coil cross-section" motif (SVG)
  Crosshair.tsx         # registration-mark accent
  SectionLabel.tsx      # mono "NN / TT" section labels
  Reveal.tsx            # framer-motion scroll reveal (reduced-motion aware)
  Redaction.tsx         # redaction block for masked customer names / figures
  IllustrativeNote.tsx  # "figures illustrative & masked" disclosure
public/fonts/           # self-hosted Geist Mono woff2 subsets
```

---

## Design tokens

Defined as CSS variables in `app/globals.css` and exposed to Tailwind via
`tailwind.config.ts`:

| Token         | Hex       | Use                              |
| ------------- | --------- | -------------------------------- |
| `--paper`     | `#F7F5EE` | Page background                  |
| `--ink`       | `#14181F` | Text                             |
| `--navy`      | `#0E192A` | Dark blocks                      |
| `--indigo`    | `#5B5EF0` | Primary accent (from the app)    |
| `--ember`     | `#D67656` | Single warm accent               |
| `--green`     | `#277A5A` | "Live" status                    |
| `--steel`     | `#687483` | Muted labels                     |
| `--hairline`  | `#D0CCC1` | 1px dividers/borders             |
| `--card`      | `#FFFFFF` | Card surfaces                    |

---

## Content integrity

Every figure on the page is **illustrative and masked** — none of it is real
business data, and each data block carries a "figures illustrative & masked"
note. In particular:

- Inventory, dispatch, credit and financial numbers are placeholders.
- The **CreditSense ↔ Areca 360** credit-brain integration is labelled
  **"integrating / in progress"**, not live.
- CreditSense's credit **score is deterministic by design** — Claude powers the
  *reading* (adverse media, entity resolution), not the number.
- Any customer name is shown as a **redaction block**, never a fabricated name.

---

## Accessibility

- Semantic landmarks (`header`, `main`, `section`, `footer`) and a skip-to-content link.
- Decorative SVGs (coil motif, crosshairs) are `aria-hidden`; redaction blocks
  expose a text label to assistive tech.
- Visible keyboard focus rings; all interactive elements are reachable by keyboard.
- `prefers-reduced-motion` disables scroll reveals and the ambient coil spin.

---

Applicant: **Ujjwal Kejriwal** · Areca Steel · Onevia · CreditSense · 360.arecasteel.com
