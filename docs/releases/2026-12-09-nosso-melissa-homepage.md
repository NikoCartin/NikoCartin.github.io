# Nosso Melissa homepage portfolio update

Date: December 9, 2026, Costa Rica.

Project lead: Nicolás Cartín Reyes (@NikoCartin), Lead Developer and Visual Designer. Manus assisted with implementation, QA and documentation.

## Authorized scope

The user requested the portfolio update after the new Nosso homepage work was completed. Add a collection-first Melissa hero case to the WordPress section, with independent Mobile, Desktop and Tablet previews. Show the separate Royal Plus promotion below the new case details. Retain the earlier campaign hero as a December 2026 snapshot, not as the current homepage lead.

The feature links to the sanitized [public case study](https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/melissa-collection-homepage.md) and the [live Nosso storefront](https://nossocr.com/). It credits the user's visual design and front-end development. Original product photography is preserved.

Only portfolio source, reviewed public screenshots, its README and this record change. No WordPress deployment, product data, stock, WhatsApp behavior, filters, checkout or other portfolio projects are changed.

## Implementation

`client/src/pages/Home.tsx` adds `#nosso-melissa-homepage` with an independent three-device selector. The initial view is Mobile up to 800 px and Desktop on larger screens. Preview buttons expose `aria-pressed`, and every screenshot links to Nosso in a new tab with `noopener noreferrer`. The new anchor uses the existing font-ready scrolling approach without changing the prior hero anchor.

`client/src/portfolio-cases.css` scopes the three-device gallery and secondary promotional layout to the new case. Other gallery controls retain their own state.

Four WebP files under `client/public/assets/` are conversions of public-interface screenshots reviewed during implementation. They retain their original dimensions and contain no product prices, stock values, internal identifiers, administrative sessions or client records. The campaign screenshot is labeled as a point-in-time project capture, not an evergreen offer.

## Local release QA

`pnpm check` and `pnpm build` passed. The existing package-manager metadata warning was observed; no dependency or configuration changes were made for it.

Playwright Chromium checked the built `dist/` site at `1440×900`, `390×844`, `768×1024`, `320×568`, `1024×768` and `820×1180`. All 21 checks per viewport passed, with no JavaScript page errors. These checks cover initial preview selection, all three device controls, exactly one visible preview, pressed state, loaded images, independence from the prior hero and collection-filter galleries, external links, case order, secondary promotion and horizontal bounds.

Desktop and mobile case captures were visually inspected before publication. The new feature retains the portfolio's existing typography, card treatment and responsive flow.

The copy cites the historical storefront implementation QA separately: ten viewport sizes per Chromium/WebKit for the collection hero and nine per engine for the lower promotion, including mobile CTA navigation. The portfolio's local checks do not represent a new test of WordPress, physical Safari devices, checkout or conversion performance.

## Publication and rollback

Publish source to `main` and use the existing `Build and publish portfolio` workflow. It compiles the Vite site and updates generated root assets for the existing branch-based GitHub Pages deployment. Verify the workflow, Pages response and new case on the canonical live URL before reporting the release complete.

To revert this feature, revert its source commit and let the same workflow regenerate the root output. Preserve unrelated later commits; do not hand-edit hashed generated bundles or change WordPress. The earlier campaign case and its anchor remain available.
