# Nosso Royal Plus portfolio update

## Feature and role

The NossoCR portfolio entry documents a new Royal Plus homepage hero designed and implemented by **Nicolás Cartín Reyes, Lead Developer and Visual Designer**. The hero was built in the site's existing Elementor HTML widget with HTML, CSS, and viewport-scoped JavaScript, using Poppins and a chocolate, cream, and coral palette.

The portfolio feature belongs inside `#woocommerce` and has its own `#nosso-royal-plus-hero` anchor and independent Mobile/Desktop selector. The hero uses an edge-to-edge photo with a responsive split composition on desktop and landscape, then stacks the image and centered copy on mobile. An SVG arrow leads directly to the product. Mobile framing keeps the ankle tights and complete shoes visible.

The hero was approved by the user on December 2, 2026. Public references: [Royal Plus responsive hero case study](https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/royal-plus-responsive-hero.md) and [live NossoCR site](https://nossocr.com/).

## Portfolio screenshots

The original public homepage captures are point-in-time project imagery:

- Desktop: `client/public/assets/nosso-royal-plus-desktop.webp` (1311 × 603)
- Mobile: `client/public/assets/nosso-royal-plus-mobile.webp` (390 × 844)

Label campaign imagery as a **published December 2026 project snapshot**, not as an evergreen active offer.

## Scope and verification limits

This is a portfolio documentation and presentation update only. It does not change WordPress, the product catalog, prices, stock, or WhatsApp behavior. Existing portfolio sections remain in place. No CRO or revenue uplift is claimed.

The initial simplified hero's historical responsive QA covered 11 viewport sizes in Chromium and WebKit; the final mobile ankle/tights framing was checked at 11 viewport sizes in WebKit. These viewport checks are not physical-device certification.

## Portfolio validation, December 4, 2026

`pnpm check`, `pnpm build`, and `git diff --check` passed. The production build passed separate automated portfolio checks in Chromium and WebKit at 375 × 667, 390 × 844, 768 × 1024, 820 × 1180, 1024 × 768, 1311 × 603, and 1440 × 900: 14 browser/viewport combinations.

Checks covered screenshot loading, both device controls and their pressed states, keyboard activation, links to the live storefront, no horizontal overflow, no JavaScript runtime errors, and independence from the existing collection-filter preview controls. Mobile, tablet, and desktop captures were also visually reviewed. These portfolio tests are separate from the historical 11-viewport Nosso hero checks.
