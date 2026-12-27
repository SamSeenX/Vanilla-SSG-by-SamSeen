# Changelog

All notable changes to VanillaSSG are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.5.0] - 2026-12-27

### Added
- **Pre-Flight Health Checker (`npm run check`)**: Added `scripts/check-health.js` validating sub-200-line `.js`/`.css` limits, `public/.well-known/ard.json` schema compliance, `public/llms.txt` header, and broken internal HTML links.
- **Local & Live Lighthouse Runner (`npm run audit`)**: Added `scripts/run-audit.js` running headless Lighthouse against local `vite preview` (or a live URL) with clean ANSI output and zero stray root report files.
- **Interactive Site Initializer (`npm run init`)**: Added `scripts/init-site.js` zero-dependency CLI prompting for site name, domain, archetype (1-9), and default theme, then running `clean:demo` and configuring `site-config.js`.
- **Drop-In UI Snippets (`docs/SNIPPETS.md`)**: Added reusable FAQ accordion, 2-tier pricing grid, cookie-free analytics slot, and minimal PWA manifest starter.
- **ZenIMG Archetype Artwork & Thumbnails**: Added `showcase-keyart.png` and `magazine-cover.png` (compiled via `scripts/optimize-images.js`), plus 14 lightweight `public/media/*.png` thumbnails for `styles/directory.html` (6), `styles/studio.html` (4), `styles/showcase.html` (3), and `styles/cozy-pastel.html` (1).
- **Theme-Aware Monochrome Icons**: Added crisp inline SVG icons to `styles/service.html`, `styles/cozy-pastel.html`, and `styles/playful.html`.

### Fixed
- **Directory Thumbnail Aspect Ratio**: Added `height: auto` to `.dir-thumb` in `src/styles/archetypes/directory.css` so HTML `width`/`height` attributes never stretch or crop card previews vertically.

### Changed
- **Synced `/ai` Prompt & Skill**: Updated `ai/index.html` and `vanilla-ssg-samseen` skill to instruct using `SamSeenX/ZenIMG` for images, infographics, diagrams, icons, favicons, and OG cards plus enforcing `width: 100%; height: auto; aspect-ratio` constraints.

---

## [1.4.3] - 2026-12-27

### Changed
- **Theme-Universal Favicons (ZenIMG)**: Replaced legacy dark neon-green `favicon.svg`, `apple-touch-icon.png` (180x180), and `favicon.ico` (32x32) with a balanced deep teal (`#0f766e`), white bolt, and coral dot (`#ff6440`) mark that reads cleanly on both light and dark browser tabs.

---

## [1.4.2] - 2026-12-27

### Added
- **Dedicated `/ai` Agent Endpoint**: Added minimal `ai/index.html` containing the complete AI coding agent & vibe coding prompt (repo URL, `npm run clean:demo`, 9 archetypes + Custom, ZenIMG, Lighthouse 100/100 rules, and upstream update check), indexed in `sitemap.xml` (20 URLs total).
- **Dev CLI | Vibe Prompt Toggle**: Added a segmented pill toggle above the copy card on `index.html` so developers copy `npx degit` and vibe coders copy `use ssg.samseen.dev/ai to vibe code me an awesome landing page`.

### Changed
- **Updated `README.md` Quick Prompt & `public/llms.txt`**: Synced both with all `v1.4.x` standards, `/ai/`, `/styles/`, `SamSeenX/ZenIMG`, and `ard.json` guidelines.

---

## [1.4.1] - 2026-12-27

### Fixed
- **ARD Manifest Media Type**: Updated `public/.well-known/ard.json` `text/markdown` entry to include `profile="urn:air:agent-skills"` to satisfy Lighthouse 13 CLI validation (Agentic Browsing 100/100).
- **Upstream Update Checker Fallback**: Updated `scripts/check-updates.js` to fall back to `raw.githubusercontent.com/SamSeenX/Vanilla-SSG-by-SamSeen/main/package.json` when no formal GitHub Release exists, and print the upstream `CHANGELOG.md` URL when a newer version is available.
- **Git Hygiene Safeguard**: Added `*.report.html`, `*.report.json`, and `temp/` to `.gitignore` so Lighthouse reports and draft ZenIMG SVGs are never committed accidentally.

---

## [1.4.0] - 2026-12-27

### Added
- **9 Landing Page Archetypes & Gallery (`/styles/`)**: Added live responsive demos for Technical Spec (`/`), Big Hero Launch (`/styles/hero-launch.html`), Editorial Magazine (`/styles/magazine.html`), Web Directory (`/styles/directory.html` with `0.94 KB` vanilla JS live search & category filter), Cozy Pastel (`/styles/cozy-pastel.html`), Playful & Tactile (`/styles/playful.html`), Visual Studio (`/styles/studio.html`), Game & App Showcase (`/styles/showcase.html` with Play Online, Download, and Store CTAs), and Service & Booking (`/styles/service.html`).
- **ZenIMG Brand Assets (Light & Dark)**: Generated fresh theme-matched Calm Paper Studio and Dark Graphite Studio architecture hero graphics (`hero-architecture.png`, `hero-architecture-dark.png`) plus updated `og-image.png` and `og-thumbnail.png` using `SamSeenX/ZenIMG`.
- **Multi-Bundle Asset Inliner**: Extracted `scripts/vite-inliner.js` so each archetype's isolated CSS (`1.92 KB` to `6.24 KB` raw) and JS inline cleanly without expanding `main.css` past the 24 KB Lighthouse budget.

### Changed
- **Upgraded `scripts/clean-demo.js`**: `npm run clean:demo` now also removes template-only pages/dirs (`ui-ux-playbook.html`, `changelog.html`, `styles/`) and resets `nav.js` and `footer.js` to minimal generic links so new sites never leak demo content.
- **Navigation, Footer & Sitemap**: Added `/styles/` links in `nav.js`, `footer.js`, and `index.html`, and extended `scripts/generate-sitemap.js` to index all `/styles/` routes (19 canonical URLs total).

---

## [1.3.1] - 2026-12-07

### Fixed
- **100/100 Lighthouse Performance & Accessibility**: Raised `CSS_INLINE_LIMIT` to `24 KB` in `vite.config.js` with `[Lighthouse Guard]` budget warnings to eliminate render-blocking CSS, tightened hero `<picture>` `sizes` to prevent oversized `1200w` downloads, and added `--color-accent-soft-ink` for `>= 5.6:1` contrast on status pills and badges.

---

## [1.3.0] - 2026-12-07

### Added
- **3-Style `data-ui` Design System**: Added `paper` (Calm Paper Studio), `expressive` (Material Expressive), and `graphite` (Dark Graphite Studio) palettes in `src/styles/tokens.css` with zero-FOUC OS dark-mode auto-detection and a visual split-tone swatch pill switcher.
- **Generalized Secondary Accent Tokens**: Standardized `--color-accent-2`, `--color-accent-2-soft`, and `--color-accent-2-ink` across all three themes for passive metadata and categorization.
- **UI/UX & Theming Playbook**: Added `docs/UI_UX_PLAYBOOK.md` and interactive `/ui-ux-playbook.html` page (indexed in `sitemap.xml` and linked from `index.html`, `/items/`, and footer) featuring live themed modal, toast, segmented pill, and custom checkbox demos plus Do's and Don'ts.

### Changed
- **Tonal Depth & Frosted Chrome**: Redesigned `index.html` and shared stylesheets (`layout.css`, `nav.css`, `components.css`, `cards.css`, `showcase.css`, `prose.css`, `playbook.css`, `overlay.css`) with frosted sticky headers, recessed tinted cover trays, sentence-case headings, and monochrome inline SVG icons in place of boxed wireframe borders and emojis.

---

## [1.2.0] - 2026-11-07

### Added
- **Agentic Browsing & AI Discoverability**: Implemented compliant `public/llms.txt` documentation manifest following the official standard with required `# Title` header and verified links.
- **Agentic Resource Discovery (ARD)**: Added machine-readable `public/.well-known/ard.json` manifest linked via `<link rel="ard">` in `src/core/templates/seo.js` to eliminate malformed HTML-fallback 404 errors during AI agent crawls.
- **LLM Content Manifest Link**: Registered `<link rel="alternate" type="text/plain" href="/llms.txt">` in HTML document heads for automated agent indexation.
- **Framework Update Manager**: Added `scripts/check-updates.js` (cached 24-hr GitHub release checker) and `scripts/update-framework.js` (`npm run update`) to allow downstream sites to pull template upgrades safely via Git upstream merge.

### Fixed
- **Cumulative Layout Shift (CLS) on Hero Element**: Locked `.hero-image-wrap`, `.responsive-figure`, and `<img>` to explicit `aspect-ratio: 16 / 9` and `width: 100%` inline and in stylesheet rules, eliminating layout movement during viewport resize and mobile agent crawls.
- **Smart Asset Inlining**: Upgraded `vite.config.js` to automatically inline tiny runtime JS modules (under 5 KB) alongside critical CSS (under 20 KB), eliminating chained render-blocking requests in Lighthouse audits.

---

## [1.1.0] - 2026-10-24

### Added
- **Automated Responsive Image Pipeline**: Integrated `sharp` to compile master assets from `src/assets/images/` into 6 modern variants across `public/images/480w/` and `public/images/1200w/`.
- **Modern Format Support**: Automated simultaneous AVIF and WebP generation alongside highly compressed JPEG fallbacks.
- **Zero-CLS Layout Registry**: Built `src/core/image-manifest.json` recording native dimensions and aspect ratios to prevent Cumulative Layout Shifts.
- **Markdown Image Transformer**: Updated `scripts/markdown-parser.js` to automatically convert markdown images into zero-hydration responsive `<picture>` tags.
- **Picture Sub-Template**: Created reusable `src/core/templates/picture.js` component for static page templates.
- **Multi-Platform Favicons**: Added pre-rendered 32x32 `favicon.ico` and 180x180 `apple-touch-icon.png` in kinetic lime and signal orange.
- **Public Changelog**: Added `CHANGELOG.md` and dedicated static `/changelog.html` showcase page.

---

## [1.0.3] - 2026-10-23

### Changed
- **Contact Workflow**: Replaced legacy contact form page with direct GitHub Issues links across all navigation menus and footers.
- **Route Pruning**: Removed `contact.html` to eliminate dead form inputs and maintenance overhead.
- **Sitemap Sync**: Updated canonical sitemap from 9 to 8 verified routes.

---

## [1.0.2] - 2026-10-23

### Fixed
- **WhatsApp Link Previews**: Constrained OpenGraph thumbnail dimensions to 256x256 under 300KB to reliably trigger compact side-by-side cards.
- **XML Parsing Exception**: Replaced invalid HTML `&bull;` entities in `public/og-thumbnail.svg` with native unicode bullets to prevent crawler parse errors.

### Added
- **Automated 256x256 Thumbnail Engine**: Added high-density raster generation pipeline via `rsvg-convert`.

---

## [1.0.1] - 2026-10-23

### Added
- **Architectural Spec-Sheet Theme**: Complete visual overhaul featuring a technical grid aesthetic, monospaced metadata badges, and high-contrast palettes.
- **Kinetic Color System**: Introduced Kinetic Lime Green (`#22c55e`) primary and Signal Orange (`#f97316`) accent tokens.
- **Clean Demo Reset**: Added `scripts/clean-demo.js` (`npm run clean:demo`) allowing developers to wipe starter content in one command.
- **Open Source Licensing**: Added official MIT `LICENSE` file and declared package metadata.

---

## [1.0.0] - 2026-10-21

### Added
- **Zero-Hydration SSG Engine**: Production-ready static site generator built on top of Vite and vanilla JavaScript with zero runtime framework overhead.
- **Custom Markdown Compiler**: Zero-dependency parser with YAML frontmatter support, word count calculation, and reading time estimation.
- **Pretty URL Generator**: Automated pretty routing (`/items/<slug>/index.html`) alongside flat alias compatibility.
- **Full SEO & Syndication Suite**: Automated dynamic sitemaps, robots.txt, and RSS 2.0 feed generation with live filesystem timestamps.
- **Cloudflare Edge Ready**: Zero-cost serverless hosting compatibility on Cloudflare Pages.
