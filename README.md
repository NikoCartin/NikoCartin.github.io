# Nicolás Cartín Reyes Portfolio

Personal portfolio for **Nicolás Cartín Reyes**, Shopify Plus developer, full-stack e-commerce engineer, and digital strategist.

<p align="center">
  <a href="https://nikocartin.github.io/">
    <img src="client/public/assets/commerce-systems-hero.jpg" alt="Nicolás Cartín Reyes commerce systems portfolio" width="100%"/>
  </a>
</p>

## Published site

The site is published through GitHub Pages at:

- `https://nikocartin.github.io/`

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- GitHub Actions
- GitHub Pages

## Local development

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm check
pnpm build
```

The production output is generated in `dist/` and contains the static files deployed to GitHub Pages.

## Deployment

GitHub Pages serves the generated static files from the root of `main`. Every push to `main` runs `.github/workflows/deploy-pages.yml`, builds the Vite site, refreshes the root `index.html` and `assets/` output, and pushes the generated files back with a skip-CI commit.

## Portfolio focus

The portfolio presents selected work across:

- Shopify Plus storefront architecture and Liquid development
- WordPress and WooCommerce storefront engineering, Elementor, PHP hooks, and responsive collection filtering
- Shopify Functions, Rust/WASM, GraphQL, and custom apps
- E-commerce frontend, backend, and infrastructure work
- AWS, Linux, Nginx, SSL/TLS, and production recovery
- Internationalization, consent-aware geolocation, and WCAG 2.2 AA accessibility
- Digital marketing, SEO, CRO, email marketing, and CRM workflows
- Primal Strength, Echelon Fitness, Echelon Coach, and earlier web projects

## Echelon case studies

- **Regional product-page financing:** Native Shopify Liquid and JavaScript presentation across the US, Canada and UK, retaining provider-owned offers, equipment identity, membership controls and authentic product reviews. Includes regional screenshot switching, an enlargement dialog, native review initialization recovery and scoped-release safeguards. Screenshots are point-in-time captures; no conversion/revenue uplift or final checkout activation is claimed.
- **UK reusable product architecture:** Expanded case study on product/family-driven Liquid components and progressive enhancements around the existing commerce controller, including Stair Max membership choices, equipment-only Pilates with optional FitPass, native integration bindings and release verification.
- **Consent-aware geo store routing:** replaces an IP auto-redirect with a Shopify-native, accessible store suggestion, consent-based storage, and safe deep links. Shown with a desktop and mobile switch. Open-source starter: [shopify-geo-store-suggestion](https://github.com/NikoCartin/shopify-geo-store-suggestion).
- **Consumer financing page rebuild:** schema-driven Liquid section for the Echelon Fit US financing page, with click-loaded ChargeAfter, an accessible FAQ, readable disclosure, and a template-swap release with one-step rollback. Live page: [echelonfit.com/pages/echelon-financing](https://echelonfit.com/pages/echelon-financing).
- **Mobile checkout CRO:** tracking validation, real-device and in-app browser checkout testing, and live mobile friction fixes. [Case study](https://github.com/NikoCartin/echelon-triple-whale-analytics-public/blob/main/docs/05-mobile-cro-remediation.md).

## NossoCR WordPress engineering

The WordPress section includes a collection-filtering contribution led by **Nícolas Cartín Reyes, Lead Developer**, using the site's existing WooCommerce, Elementor Pro, and YITH stack with targeted PHP hooks and responsive CSS. The case covers leaf-category and brand eligibility, contextual Color and Size filters, a desktop sidebar above 1024 px, and a mobile and tablet bottom-sheet drawer at 1024 px and below. It records 19 verified checks across canonical pages and 390, 768, and 1280 px viewports.

- Portfolio section: https://nikocartin.github.io/#woocommerce
- [Public engineering case study](https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/collection-filter-sidebar.md)
- Desktop screenshot: `client/public/assets/nosso-collection-filters.webp`
- Mobile drawer screenshot: `client/public/assets/nosso-mobile-filter-drawer.webp`
- Both screenshots show the public interface; prices and result counts are omitted, and no administrative session data is included.
- On mobile, a Mobile/Desktop switch presents one preview at a time, defaulting to Mobile for a balanced layout. Wider screens show both captures together.
- Production code, import files, and operating records remain in the private maintenance repository. No conversion uplift is claimed.

### Melissa collection homepage, December 9, 2026

The latest NossoCR feature presents a collection-first homepage led by **Nicolás Cartín Reyes, Lead Developer and Visual Designer**. It adapts the supplied desktop and mobile concepts into scoped HTML/CSS in Elementor, with Poppins typography, three staggered pastel product circles, CSS Grid, and a direct Melissa collection CTA. Royal Plus is a separate promotional section below the newest-product grid.

- Portfolio anchor: https://nikocartin.github.io/#nosso-melissa-homepage
- [Public design and development case](https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/melissa-collection-homepage.md).
- Desktop, Mobile and Tablet controls have independent state from the earlier hero and filter galleries. Small screens initially show Mobile; larger screens show Desktop.
- Public-interface captures: `client/public/assets/nosso-melissa-collection-desktop.webp`, `nosso-melissa-collection-mobile.webp`, `nosso-melissa-collection-tablet.webp`, and `nosso-royal-plus-section.webp`. No catalog prices, internal identifiers or administrative session data are shown.
- Implementation QA covered 10 viewport sizes per Chromium/WebKit for the main hero and nine per engine for the secondary section. Real mobile CTA navigation was tested for both components. Portfolio release QA is recorded separately in `docs/releases/2026-12-09-nosso-melissa-homepage.md`.
- Original photography is preserved. This portfolio release does not change WordPress, pricing, inventory, filters or WhatsApp; no measured conversion uplift is claimed.

### Royal Plus responsive homepage hero

An earlier NossoCR case feature documents the Royal Plus homepage hero, designed and implemented by **Nicolás Cartín Reyes, Lead Developer and Visual Designer**, in the existing Elementor HTML widget. It uses scoped HTML, CSS, and viewport JavaScript, with a responsive edge-to-edge split layout on desktop and landscape, and stacked, image-centered copy on mobile. Its independent device selector appears within `#woocommerce` at `#nosso-royal-plus-hero`. The December 2 snapshot is retained as historical work; the current collection hero and lower promotion have separate evidence.

- [Public hero case study](https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/royal-plus-responsive-hero.md) · [Live NossoCR site](https://nossocr.com/)
- Desktop snapshot: `client/public/assets/nosso-royal-plus-desktop.webp` (1311 × 603); mobile snapshot: `client/public/assets/nosso-royal-plus-mobile.webp` (390 × 844).
- Approved December 2, 2026. The campaign imagery is a published December 2026 project snapshot, not an evergreen active offer. No WordPress, catalog, pricing, stock, or WhatsApp changes are included; no CRO or revenue uplift is claimed.

Developed and maintained by **Nicolás Cartín Reyes, Lead Developer**.

## Regional financing portfolio release

The November 3, 2026 preview was explicitly approved for live deployment. See the [release record](docs/releases/2026-11-03-regional-financing-portfolio.md) for scope, deployment method, verification and rollback boundaries.
