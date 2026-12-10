# WordPress menu link to Nosso

Date: December 9, 2026, Costa Rica.

Lead Developer: Nicolás Cartín Reyes (@NikoCartin). Manus assisted with implementation and QA.

The user requested a WordPress menu item leading to the Nosso section. The shared desktop/mobile navigation now places **WordPress** after Shopify and links to `#woocommerce`, the existing NossoCR WordPress and WooCommerce section. No project content or WordPress site configuration changes.

Selecting the item closes the mobile menu. Its real anchor retains modified-click behavior. Normal activation updates the URL and aligns the section, with a brief ResizeObserver correction while nearby lazy-loaded images settle. The observer disconnects after 1.5 seconds or when the user scrolls, touches or presses a key. This correction applies only to the new menu item.

Desktop navigation gaps reduce from 28 px to 18 px only between 1121 and 1280 px, avoiding crowding at the desktop/mobile transition. The existing mobile breakpoint is unchanged.

TypeScript checks and production build passed. Local Chromium QA passed seven viewport sizes: 1440×900, 1280×800, 1130×800, 1120×800, 768×1024, 390×844 and 320×568. Checks cover the unique link, correct anchor, visibility, header bounds, brand clearance, actual destination alignment, menu dismissal, retained new hero and absence of horizontal overflow. Narrow-desktop and mobile header captures were visually inspected.

The initial QA found brand crowding at 1130 px and lazy-image layout shifts after native anchor navigation. Both were corrected within the menu scope and the same cases passed. These tests do not certify physical devices or other menu anchors.

Deploy through the existing GitHub Actions and GitHub Pages workflow. Revert the source commit and regenerate through the same workflow to remove the new item and its scoped adjustments.
