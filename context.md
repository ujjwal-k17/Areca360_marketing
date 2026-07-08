# context.md — Areca 360 marketing site

> Project-context source of truth. What this site is, what it showcases, the
> constraints it must honour, and how it's built — for anyone (or any future
> session) picking the work up cold.

---

## 1 · What this is

A single-page marketing / showcase site for **Areca 360** — an AI-native
operating system (ERP) for steel trading & processing. The site's whole job is
to demonstrate that the product was **built with Claude Code** and uses the
**Claude LLM as an intelligence layer throughout the application**.

- **Repo:** `Areca360_marketing` (GitHub: `ujjwal-k17/Areca360_marketing`)
- **Working dir:** `/Users/ujjwalkejriwal/Desktop/AI Apps/ARECA 360 Marketing Website`
- **Default branch:** `main`
- **Live product referenced:** `360.arecasteel.com` (still used in SEO metadata,
  but **no longer a clickable link** anywhere in the page body — see §5).

### Why it exists — the competition
This site is the submission for a **competition**: of **>1000 submissions, only
the top 10 AI builders are selected** to showcase their build. The narrative is
therefore aimed at judges assessing AI-builder craft — depth of AI engineering,
not sales. The site must read as a **pure showcase of the build**, not a pitch.

---

## 2 · What it showcases — the two products

### Areca 360 (the ERP)
A real, running steel service centre's operating system. Seven engineered AI
builds are the core story (see the `Areca360Deep` section, §4):

1. **AI document intelligence** (flagship) — Gmail auto-sync; Claude parses
   invoices / credit-debit notes / mill test certificates into typed DB rows.
2. **Two-tier model routing** — Claude **Haiku 4.5** pre-classifies (cheap/fast);
   extraction escalates to Claude **Sonnet 4.6** for hard docs (100+ line CN/DN).
3. **Domain rules + arithmetic self-verification** — steel-doc rules
   (`Quantity-TO` tonnes vs `Quantity-NO` pieces, column-order, format
   normalization) and the hard identity `qty × rate = taxable value`; classifies
   errors as misread field / dropped line / missing document.
4. **Agent-native (MCP)** — OAuth-protected MCP server exposes live tools
   (`inventory_summary`, `list_open_orders`) under row-level security so external
   agents (Claude, ChatGPT) query the business as the signed-in user.
5. **In-app conversational AI** — inventory-chat, natural-language Q&A on stock.
6. **Production-grade AI-ops** — scheduled at scale; per-document attempt caps,
   arithmetic reconciliation, model routing for cost, queue/retry.
7. **AI-built and AI-maintained** — majorly built with Claude Code.

### CreditSense (the credit brain)
Positioned as **part of Areca 360**, engineered as its own system and **now being
integrated** into the platform. The thesis is the division of labour:

- **The scorer is NOT an LLM.** The scoring engine is fully deterministic — a
  fixed, published rubric, no ML and no LLM anywhere in the scoring path.
- **Claude (Anthropic Haiku) works upstream, as an extraction layer only** —
  reading messy search/web results into clean structured fields (e.g. pulling an
  adverse-media hit or a rating off a page), plus name-match filtering and the
  narrative "comfort / discomfort" text. It produces *some* of the data points;
  it **never decides the score**.

The full CreditSense engine source of truth lives in the credit-sense repo's
`BRAIN.md` (see §7) — the marketing copy is derived from it and must stay
faithful to it.

---

## 3 · Hard content constraints (do NOT violate)

These are explicit user instructions accumulated across the build:

- **No live-site links in the page body.** All clickable `360.arecasteel.com`
  links were removed from TopBar, Hero and Footer. The URL survives only in SEO
  metadata (`app/layout.tsx`, sitemap, robots, OG images).
- **No CreditSense commercialization anywhere.** No pricing, gross margin,
  beachhead, revenue, subscriber, or business-model language. The old Platform
  "Business model" panel (₹199–499 report, 80–95% margin, beachhead) was
  **replaced** with a "How it's built" panel (Claude Code · Haiku 4.5 · Sonnet
  4.6 · MCP · OAuth · RLS).
- **No mention of Lovable.** The product is described as "majorly built with
  Claude Code." (Lovable was used but must not be highlighted.)
- **CreditSense is part of Areca 360**, built separately, integration in
  progress — never framed as a standalone commercial product.
- **All figures illustrative & masked** — no real business data; each data block
  carries a "figures illustrative & masked" note; customer names shown as
  redaction blocks.
- **CreditSense source claims must match the real code** (`BRAIN.md` /
  `adapters.py`). The "Claude reads" content was corrected once already after it
  invented "25+ sources" and wrongly said Claude reads sanctions lists (sanctions
  is deterministic UN/OFAC list-matching, no LLM).

---

## 4 · Page structure (current)

`app/page.tsx` assembles sections in this order. Section labels are the mono
`NN / TITLE` numbers shown on screen:

| # | Component | Section | Notes |
|---|-----------|---------|-------|
| — | `TopBar.tsx` | sticky nav | Nav: Layer · Areca 360 · CreditSense · Proof · Platform. No "See it live" button. |
| — | `Hero.tsx` | ARECA 360 hero | Coil motif + spec strip. Primary CTA is now "The Claude layer" (live links removed). |
| 01 | `ClaudeLayer.tsx` | The Claude layer | Centrepiece: one layer, two brains (Doc brain LIVE / Credit brain INTEGRATING). Credit-brain cards describe the deterministic engine; footnote links to #creditsense. |
| 02 | `Areca360Deep.tsx` | Inside Areca 360 | The seven AI builds as a numbered editorial list; build #1 tagged "Flagship". |
| 03 | `CreditSenseDeep.tsx` | Inside CreditSense | Two panels ("The scorer is not an LLM" / "The engine decides") + full data catalog (see below) + outputs strip. |
| 04 | `WhatClaudeProduces.tsx` | What Claude produces | Three artifacts: parsed invoice (caught its own error), credit verdict (7 pillars, gated payment = n/a), live MCP query. |
| 05 | `LiveSystem.tsx` | The live system | Three dark stat tiles (inventory / Tally sync / dispatches). |
| 06 | `Platform.tsx` | The platform | Run → Underwrite → One platform flow + "How it's built" panel (replaced business model). |
| — | `Footer.tsx` | footer | Credits: Ujjwal Kejriwal · Areca Steel · CreditSense (no "Applicant" label, no "Onevia"). |

### CreditSense data catalog (in `CreditSenseDeep.tsx`)
Identity is resolved first (not scored): `legal_name, trade_name, gstin, cin,
pan, state, entity_type, registered_address, incorporation_year, sector`.

Then a grid of cards — hard stops + seven weighted pillars + evidence-only:

- **Hard stops** (any one → decline): gstin cancelled/suspended, struck_off,
  cirp_status, disqualified_directors, wilful_defaulter, PAN/GSTIN/CIN identity
  mismatch, proprietor/partner personal insolvency.
- **P1 Compliance (w20):** gstin_status, gstr3b_ontime_12m, filings_ontime,
  gstins_regular_pct.
- **P2 Financial (w20):** paid_up_capital_lakh, open_charges, revenue_trend,
  einvoice_enabled, monthly_turnover_proxy_lakh, turnover_slab + computed spreads
  leverage_ratio, interest_coverage, payables_days.
- **P3 Legal (w25):** active_cases, s138_cases (cheque bounce — heaviest),
  ibc_s9_petitions, complaints_against (MSME Samadhaan).
- **P4 Promoter/Ownership (w15):** adverse_media_promoter,
  max_other_directorships, disqualified_directors, wilful_defaulter.
- **P5 Reputation (w10):** rating, review_count, payment_complaint_themes,
  media_hits, address_verified.
- **P6 Stability (w10):** vintage_years, entity_type, website_live,
  linkedin_active, marketplace_listed, udyam_registered, epfo_headcount_trend.
- **P7 Payments (w15, GATED — joins composite only when data exists):**
  trade_ref_days_beyond_terms, trade_ref_would_supply_again, msme1_dues_over45d,
  msmed_interest_disclosed.
- **Evidence-only** (red flags + confidence today; folding into pillar math is a
  queued decision): caro_default_remark, auditor_resignation,
  group_company_distress, epfo_filing_regular, epfo_headcount_trend,
  credit_rating, rating_inc_flag (Issuer Not Cooperating), sanctions_hit.

Every data point carries source + retrieval timestamp and scores on a published
band — traceability is the point. Outputs: grade A–E · verdict (extend /
conditions / advance-only / decline) · conservative limit & terms · confidence ·
fully-sourced evidence trail; the engine re-runs on a schedule and alerts on
grade drops / new red flags.

### Which CreditSense sources actually use Claude (from `adapters.py`)
LLM extraction (Haiku) is called in exactly four adapters — everything else is
structured API or deterministic matching:
- **IBBI / NCLT** search results → CIRP admission / IBC §9 petition detection.
- **Adverse media** news search → count real wrongdoing reports, discard
  namesakes / own-marketing / boilerplate. (Promoter-level press = pending.)
- **Google reviews** texts → payment-complaint themes.
- **Rating agencies** (CRISIL/ICRA/CARE/India Ratings) pages → current rating +
  Issuer-Not-Cooperating flag.
- **NOT LLM:** GSTN & MCA (structured APIs via Sandbox), UN/OFAC sanctions
  (conservative list-matching), scoring (deterministic rubric).

---

## 5 · Stack & design system

- **Framework:** Next.js 14 (App Router) + TypeScript, fully static
  (`output: "export"`).
- **Styling:** Tailwind CSS 3, CSS-variable-driven palette.
- **Motion:** Framer Motion — subtle scroll reveals only, `prefers-reduced-motion`
  aware.
- **Fonts:** Big Shoulders Display + Instrument Sans (`next/font/google`), Geist
  Mono (self-hosted `/public/fonts`).
- **Design language — "Ferrous Logic":** precise engineering / blueprint
  spec-sheet. Near-monochrome, hairline rules, generous negative space, mono type
  for every figure, one warm accent (`ember`) used sparingly.

### Palette tokens (`app/globals.css` → Tailwind)
`--paper #F7F5EE` (bg) · `--ink #14181F` (text) · `--navy #0E192A` (dark blocks) ·
`--indigo #5B5EF0` (primary accent) · `--ember #D67656` (warm accent) ·
`--green #277A5A` (Live status) · `--steel #687483` (muted labels) ·
`--hairline #D0CCC1` (dividers) · `--card #FFFFFF` (card surfaces).

### Reusable primitives
`CoilRing` (signature concentric coil-cross-section SVG), `Crosshair`
(registration-mark accent), `SectionLabel` (`NN / TITLE`), `Reveal`
(reduced-motion-aware scroll reveal), `Redaction` (masked names/figures),
`IllustrativeNote` ("figures illustrative & masked").

---

## 6 · Run / build / deploy

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export → ./out
npx serve out        # serve the static bundle
```

Deploy: push and import in Vercel (auto-detects Next.js; no env vars / server
functions). Or upload `out/` to any static host.

**Always run `npx tsc --noEmit` (and ideally `npm run build`) after edits** —
this has been the verification step each session.

---

## 7 · Related repos / references

- **CreditSense engine (source of truth for credit copy):**
  `/Users/ujjwalkejriwal/Desktop/AI Apps/CREDIT ASSESSMENT TOOL/credit-sense`
  - `BRAIN.md` — every scored variable, its source, scoring band, and live/mock
    status. **Consult before writing any CreditSense factual claim.**
  - `PROVIDERS.md` — data-source procurement status (what's live vs pending).
  - `apps/api/app/adapters.py` — the actual adapters; where `llm.extract` is
    called reveals exactly what Claude reads.
  - `apps/api/app/providers/{llm,sanctions,sandbox,serper,places}.py`.
- **Areca 360 product:** `/Users/ujjwalkejriwal/Desktop/AI Apps/Areca 360`

---

## 8 · Change log (this build's sessions)

- Removed clickable `360.arecasteel.com` links from TopBar, Hero, Footer; Hero
  primary CTA became "The Claude layer".
- Rewrote the Credit brain cards in `ClaudeLayer.tsx` around the deterministic
  engine (7 pillars, hard stops, confidence-gated, entity-aware, per-tenant) and
  updated the `WhatClaudeProduces` verdict artifact to show all 7 pillars with
  the payment pillar gated ("n/a").
- Added `Areca360Deep.tsx` (seven AI builds) and `CreditSenseDeep.tsx` (deep
  credit section); wired both into `page.tsx`; updated nav & section numbering
  (01–06). No Lovable mention; "majorly built with Claude Code."
- Removed CreditSense commercialization: Platform "Business model" panel →
  "How it's built".
- Corrected CreditSense "Claude reads" to match real code (IBBI/NCLT, adverse
  media, Google reviews, rating agencies; sanctions & GSTN/MCA are not LLM).
- Removed "Applicant" label and "Onevia" from Footer credits.
- Replaced the "Claude reads" panel with "The scorer is not an LLM" + the full
  pillar-categorized data catalog.

> **Note:** `README.md` predates several of these changes and is partly stale
> (still lists the old section set, business model, "Onevia" applicant line, and
> live-link description). This `context.md` is the current source of truth; update
> README separately if a public-facing doc is needed.
