# Nosso Instagram carousel portfolio update

Date: December 12, 2026, Costa Rica.

Project lead: Nícolas Cartín Reyes (@NikoCartin), Lead Developer and Visual Designer. Claude assisted with layout, copywriting and portfolio implementation.

## Authorized scope

The user asked to add the Nosso Instagram carousel and its post caption to the portfolio as a design and marketing contribution. This update adds one case, `#nosso-instagram-carousel`, to the WordPress section, directly after the Melissa catalog, SEO and campaign case. It links to the sanitized [public case study](https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/instagram-carousel-campaign.md).

Only portfolio source, five reviewed slide images, its stylesheet rules and this record change. No WordPress deployment, product data, stock, prices, checkout or other portfolio projects are changed.

## Implementation

`client/src/pages/Home.tsx` adds the case with a five-slide strip in swipe order, descriptive alt text per slide, and three short workstream notes (design, hook and call to action, scope and limits). The new anchor joins the existing font-ready hash scrolling list. `client/src/portfolio-cases.css` scopes a five-column strip on wide screens and a horizontal scroll-snap strip at 800 px and below.

Five WebP files under `client/public/assets/` are 540 x 960 conversions of the reviewed JPG exports. They contain no prices, stock values, internal identifiers or client records. Brand logos, trademarks and product photography belong to their owners and are shown for portfolio purposes only. The Melissa Costa Rica logo is not used because it is a separate project.

## Claims and limits

The case states that artwork and caption are prepared. Live publication and performance are not confirmed, and no reach, engagement, traffic or sales impact is claimed. Slides were reviewed as 1080 x 1920 exports, not inside the Instagram app on a device.

## Local release QA

`pnpm check` and `pnpm build` passed. Playwright Chromium loaded the built site at 1440 x 900 and 390 x 844: all five slide images loaded, there was no horizontal page overflow and no JavaScript page errors. Both captures were visually inspected. These checks do not test other browsers, physical devices or the other portfolio sections.

## Publication and rollback

Publish source to `main` and use the existing `Build and publish portfolio` workflow, which compiles the site and regenerates the root output for GitHub Pages. Verify the workflow, the Pages response and the new case on the canonical live URL before reporting the release complete. To revert, revert the source commit and let the workflow regenerate the root output; do not hand-edit hashed generated bundles.
