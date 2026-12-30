# Framer Export — stylianos Portfolio

Framer does not expose a native `.framer` project-file import format, so this bundle gives you everything needed to recreate and connect the full portfolio inside Framer cleanly:

- **`cms/`** — Ready-to-import UTF-8 CSV collections (`case-studies.csv`, `case-studies-relative-assets.csv`, `experience.csv`, `timeline.csv`, `hero-slides.csv`) plus a complete `portfolio-data.json`.
- **`code-components/`** — Standalone React Code Components written specifically for Framer (`addPropertyControls` + inline styles, zero Tailwind required):
  - `ArcProjectCarousel.tsx` — Fanned arc project carousel with drag/swipe, arrow keys, category filters, and light/dark mode.
  - `PortfolioFooter.tsx` — Shared footer with end-to-end brand wordmark, capabilities, and navigation links.
  - `StylianosLogo.tsx` — Standalone wordmark with light/dark invert toggle and custom logo override.
  - `FloatingShapesBackdrop.tsx` — Ambient drifting geometric shapes with reduced-motion support.
- **`tokens/`** — `design-tokens.json` (light, dark, and accent palettes, font scale, radii, elevation) and `framer-styles.css` (CSS variables & keyframes).
- **`assets/`** — All 44 active images and brand logo SVG (no unused mockups).

---

## Option 1: Import Case Studies into Framer CMS (Recommended)

1. Open your Framer project → **CMS** → **+ New Collection** → name it `Case Studies`.
2. Add fields matching the column names you want from `cms/case-studies.csv` (67 columns total). Suggested field types:
   - **Plain Text**: `slug`, `title`, `case_study_headline`, `eyebrow`, `pill_label`, `category`, `client`, `year`, `impact_label`, `summary`, `lead`, `role`, `timeline`, `team`, `tools`, `cover_caption`, `overview_text`, `overview_footnote`, `kpi_1_value`..`kpi_3_label`, `audit_caption`, `role_summary`, `role_quote`, `process_intro`, `process_caption`, `decisions_intro`, `solution_intro`, `solution_caption_1`..`solution_caption_6`, `testimonial_quote`, `testimonial_source`, `quick_look_*`, `prev_*`, `next_*`
   - **Number**: `sort_order`
   - **Toggle**: `featured`
   - **Image**: `cover_image`, `audit_image`, `process_image`, `solution_image_1`..`solution_image_6`
   - **Formatted Text (Rich Text)**: `context_html`, `goals_html`, `constraints_html`, `process_html`, `decisions_html`, `solution_gallery_html`, `results_html`, `lessons_html`
3. Click **Import** in the collection menu and select **`cms/case-studies.csv`**.
   - **Tip on image URLs**: `case-studies.csv` uses absolute URLs pointing to the shared preview app so Framer can download images automatically. If that preview URL requires authentication for external fetches, upload `assets/` to a public host (e.g. your Framer site, GitHub, Cloudflare R2, or S3), find-and-replace the base URL in `case-studies.csv`, or swap images manually using `case-studies-relative-assets.csv` as a reference.
4. Repeat optionally for `cms/experience.csv`, `cms/timeline.csv`, and `cms/hero-slides.csv`.

*(Framer's built-in AI Agent can also ingest `cms/case-studies.csv` or `cms/portfolio-data.json` directly in chat to auto-create collections and bind rows.)*

---

## Option 2: Paste Code Components into Framer

1. In Framer, open **Assets** (left panel) → **Code** → **Create Code File**.
2. Create one file for each component and paste the contents from `code-components/`:
   - `ArcProjectCarousel.tsx`
   - `PortfolioFooter.tsx`
   - `StylianosLogo.tsx`
   - `FloatingShapesBackdrop.tsx`
3. Drag each component onto your canvas and customize colors, copy, dark mode, images, and links directly from the right-hand Properties panel.
4. `StylianosLogo.tsx` and `PortfolioFooter.tsx` include the embedded `stylianos` SVG wordmark so they render immediately, with an optional **Custom Logo** picker to swap it anytime.

---

## Option 3: Quick Layout Import with "HTML to Framer"

To pull rendered page layouts directly onto the Framer canvas, use Framer's official **HTML to Framer** Chrome extension against the live preview routes:

- Home: `#/`
- Case Studies: `#/case-studies`
- About: `#/about`
- Contact: `#/contact`
- Individual Case Studies: `#/case-study/cro-ab`, `#/case-study/suricata`, `#/case-study/ai-personalisation`, `#/case-study/currys-ar`, `#/case-study/id-mobile`, `#/case-study/app-redesign`, `#/case-study/beyond-checkout`

Then swap in the native Code Components (`ArcProjectCarousel`, `PortfolioFooter`, `FloatingShapesBackdrop`) and bind the CMS collection for dynamic case study pages.

---

## Typography & Colors

All three fonts are built into Framer (Google Fonts):
- **Display & Body**: `Plus Jakarta Sans` (400, 500, 600, 700, 800)
- **Editorial Serif**: `Newsreader` (400, 500)
- **Monospace**: `JetBrains Mono` (400, 500)

Key colors (full list in `tokens/design-tokens.json`):
- Light background (Cream): `#f7f5ee` · Surface: `#ffffff` · Border: `#e2ddd2` · Ink: `#161513` · Muted: `#5d5b55`
- Dark background: `#0b0b0c` · Surface: `#16171a` · Border: `#2b2d32` · Ink: `#f4f2ec` · Muted: `#a6a39a`
- Accents: Navy `#121b28` · Mint `#38eb84` · Amber `#f4b83a` · Blue `#4c8bf5` · Pink `#d9a0b0` · Magenta `#f08be8`
