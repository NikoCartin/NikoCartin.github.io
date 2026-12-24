import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  ExternalLink,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Send,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";

const githubUrl = "https://github.com/NikoCartin";
const linkedInUrl = "https://www.linkedin.com/in/n%C3%ADcolas-cart%C3%ADn-reyes-6382852a/";

const engineeringCases = [
  {
    number: "01",
    eyebrow: "Shopify Plus · Product experience",
    title: "Multi-store commerce systems for fitness and equipment brands.",
    body: "Lead Shopify Plus development and e-commerce operations across regional storefronts. The work spans product data, inventory-aware buying paths, metafields, collections, financing, cart behavior, QA, and production releases.",
    image: "./assets/primal-storefront.jpg",
    tags: ["Shopify", "Liquid", "JavaScript", "Metafields", "Shopify CLI"],
    link: "https://github.com/NikoCartin/primal-strength-us-shopify",
    linkLabel: "View project overview",
  },
  {
    number: "02",
    eyebrow: "Shopify Functions · App extensions",
    title: "Checkout rules that fail safely, not silently.",
    body: "Built Rust/WASM Shopify Functions and extension-only app controls for membership-gated shipping and promotional gift logic. Eligibility is cart-line based, exclusions take precedence, and validation happens before payment.",
    image: "./assets/echelon-recovery.jpg",
    tags: ["Rust", "WASM", "GraphQL", "Polaris", "Checkout"],
    link: "https://github.com/NikoCartin/shopify-membership-shipping-discount-starter",
    linkLabel: "Explore the open-source starter",
  },
  {
    number: "03",
    eyebrow: "Commercial UX · Production recovery",
    title: "A commercial storefront hardened for real operational pressure.",
    body: "Maintained React-powered Shopify product experiences, quote flows, technical product data, routing, lead capture, and asset quality. Recovered a production JavaScript regression and introduced a controlled deployment and rollback baseline.",
    image: "./assets/echelon-commercial-hero.webp",
    tags: ["React", "Shopify", "Formspree", "QA", "Git"],
    link: "https://github.com/NikoCartin/echelon-commercial-portfolio",
    linkLabel: "Read the case-study overview",
  },
];

const capabilities = [
  {
    icon: Layers3,
    title: "Storefront architecture",
    text: "Dynamic product templates, data contracts, product and variant metafields, media rules, collections, membership selectors, companion-SKU logic, and regional merchandising.",
  },
  {
    icon: Workflow,
    title: "Commerce automation",
    text: "Shopify Functions, Admin GraphQL, apps, Flow design, fulfillment-aware rules, shipping controls, discounts, and controlled publishing workflows.",
  },
  {
    icon: Code2,
    title: "Full-stack foundations",
    text: "Liquid, TypeScript, JavaScript, React, Node.js, Ruby, Python, PHP, Laravel, REST, GraphQL, MySQL, HTML, CSS, and production-ready Git workflows.",
  },
  {
    icon: ShieldCheck,
    title: "Production discipline",
    text: "AWS and Linux troubleshooting, Nginx, SSL/TLS and Certbot recovery, targeted deployment, hash verification, QA matrices, documentation, and rollback readiness.",
  },
];

const emailSystems = [
  "Campaign concept, audience, copy, visual direction, and responsive HTML composition",
  "Shopify order-confirmation and post-purchase message improvements",
  "Klaviyo capture forms, footer embeds, and lifecycle-oriented conversion paths",
  "Deliverability-aware QA, links, CTAs, device checks, and campaign performance review",
];

const echelonWorkstreams = [
  {
    title: "Regional storefront operations",
    text: "Supported US, UK, Canada, France, Germany, and Ireland storefront experiences through Liquid, product operations, collection merchandising, apps, geo-routing, and release validation.",
    image: "./assets/echelon-storefront.jpg",
    tags: ["US · UK · CA", "Liquid", "Geo-routing"],
  },
  {
    title: "Dynamic product architecture",
    text: "Extended the reusable UK equipment template with native Liquid and progressive JavaScript, preserving the existing purchase controller while improving product content, reviews, financing and family-specific buying paths.",
    image: "./assets/echelon-recovery.jpg",
    tags: ["17 sections", "10 snippets", "Metafields"],
  },
  {
    title: "Commerce functions and promotional logic",
    text: "Built a Rust/WASM membership shipping Function and a fail-closed ThermaChill chair-gift workflow that protects paid garments and discounts only the marked gift line.",
    image: "./assets/echelon-storefront.jpg",
    tags: ["Rust/WASM", "Shopify Functions", "Cart QA"],
  },
  {
    title: "Commercial storefront hardening",
    text: "Improved product-data presentation, quote flows, Market Segment capture, specification downloads, navigation, technical SEO, runtime recovery, and stable production deployment for Echelon Commercial.",
    image: "./assets/echelon-commercial-catalog.webp",
    tags: ["React", "Formspree", "Production QA"],
  },
];

const earlierProjects = [
  {
    title: "Grupo Inmarca",
    type: "HTML/CSS/JavaScript · PHP/PHPMailer",
    text: "Led the redesign and development of Grupo Inmarca’s institutional and commercial website, combining editorial brand presentation with wholesale enquiries and retail shopping paths. Built a responsive 15-brand carousel, integrated a PHP/PHPMailer contact endpoint with WhatsApp fallback, and implemented visitor privacy preferences with consent-gated Google Maps and analytics configuration. Connected brand discovery to Nosso and Marbella storefronts.",
    image: "./assets/grupo-inmarca-current.webp",
    link: "https://github.com/NikoCartin/landing-page-grupo-inmarca",
  },
  {
    title: "MarbellaCR no-code e-commerce",
    type: "Lead Developer · Hostinger AI Website Builder",
    text: "Recreated MarbellaCR's lost e-commerce site after the original agency did not provide the backups. Built a no-code Hostinger AI Website Builder solution with custom styling, layout design, graphic editing, promotions, WhatsApp catalog, social content, and SEO.",
    image: "./assets/marbella-banner.png",
    link: "https://www.marbellacr.com/",
  },
  {
    title: "Laravel inventory system",
    type: "PHP · MySQL · MVC",
    text: "A complete inventory management system with products, suppliers, categories, CRUD operations, responsive UI, Blade templates, Eloquent ORM, and a clear MVC architecture.",
    image: "./assets/inventory-laravel.png",
    link: "https://github.com/NikoCartin/InventarioRapidoLaravel",
  },
  {
    title: "AJAX and PHP commerce systems",
    type: "Native web · Backend foundations",
    text: "Built shopping cart and e-commerce systems with PHP sessions, MySQL persistence, product management, checkout flows, Bootstrap, JavaScript, and AJAX state updates.",
    image: "./assets/ajax-cart.png",
    link: "https://github.com/NikoCartin/carrito-compras-ajax",
  },
];

const strategicDomains = [
  {
    number: "01",
    title: "Product, AI & automation",
    text: "Translate product goals into clear requirements, practical automation, AI-assisted workflows, and systems teams can operate with confidence.",
  },
  {
    number: "02",
    title: "Web & commerce",
    text: "Build and maintain storefronts, applications, APIs, product systems, and e-commerce paths across frontend, backend, and platform layers.",
  },
  {
    number: "03",
    title: "Growth & digital marketing",
    text: "Connect SEO, CRO, paid media, email marketing, content, and brand positioning to the customer journey and the commercial goal.",
  },
  {
    number: "04",
    title: "UX & creative systems",
    text: "Use design systems, accessibility, visual content, photography, video, and customer-centered thinking to make complex products easier to understand.",
  },
  {
    number: "05",
    title: "Business & operations",
    text: "Bring business analysis, customer operations, CRM and ERP experience, reporting, process improvement, and implementation judgment to technical work.",
  },
  {
    number: "06",
    title: "Communication & enablement",
    text: "Make technical work understandable through clear documentation, bilingual communication, training content, and cross-functional coordination.",
  },
];

type EchelonCommerceCase = {
  id?: string;
  title: string;
  area: string;
  image: string;
  imagePresentation?: "contain";
  link: string;
  liveUrl?: string;
  tags: string[];
  problem: string;
  solution: string;
  impact: string;
};

const echelonCommerceCases: EchelonCommerceCase[] = [
  {
    title: "Regional Shopify storefront operations",
    area: "Echelon US · UK · Canada · Germany · France",
    image: "./assets/echelon-us-primal-storefront.png",
    link: "https://echelonfit.com",
    tags: ["Shopify Plus", "Liquid", "Merchandising"],
    problem: "Regional storefronts needed consistent product, collection, inventory, app, and customer-facing updates across different markets.",
    solution: "Managed themes, products, metafields, collections, apps, workflows, QA, Shopify CLI, geo-routing, and cross-store troubleshooting.",
    impact: "Improved consistency and operational reliability across a multi-store commerce environment while keeping regional needs intact.",
  },
  {
    id: "uk-pdp-architecture",
    title: "UK dynamic equipment template",
    area: "Echelon UK · Product architecture",
    image: "./assets/echelon-storefront.jpg",
    link: "https://echelonfit.uk",
    tags: ["Shopify Liquid", "Progressive JavaScript", "Product data", "Regression QA"],
    problem: "Equipment pages needed a consistent experience without flattening important differences: membership plans, equipment-only purchases, genuine reviews, accessories and SKU-specific preorder messaging.",
    solution: "Extended the reusable Liquid architecture around the existing commerce controller, rather than replacing it. Product and family data drive relevant modules; native integrations keep their original equipment and review bindings. Stair Max retains three plans; Pilates remains equipment-only with optional FitPass.",
    impact: "Shipped scoped template improvements with representative bike, treadmill and rower checks, plus special-configuration coverage. Fresh backups, exact-file deployment, live readback and rollback records make the work maintainable without treating the entire theme as a release payload.",
  },
  {
    title: "Custom Shopify membership shipping app",
    area: "Echelon Fit US · Checkout logic",
    image: "./assets/echelon-premier-membership-selector.png",
    link: "https://github.com/NikoCartin/shopify-membership-shipping-discount-starter",
    tags: ["Rust/WASM", "App Home", "Shopify Functions"],
    problem: "Free equipment shipping needed to apply only to eligible Premier Yearly and 2-Year membership purchases, not generic customer or product tags.",
    solution: "Built a portable extension-only Shopify app with a Rust/WASM delivery discount Function, App Home configurator, Direct API Access, automatic discount metafield configuration, explicit exclusions, tests, and CI validation.",
    impact: "Created a reusable custom app architecture that controls checkout eligibility and fails closed when configuration or membership criteria are missing.",
  },
  {
    title: "Premier Monthly first-month-free checkout function",
    area: "Echelon Fit US · Automatic product discount",
    image: "./assets/echelon-premier-monthly-free-cart-validation-2026-10-27.png",
    imagePresentation: "contain",
    link: "https://echelonfit.com",
    tags: ["Rust/WASM", "Shopify Functions", "Dynamic metafields", "Cart QA"],
    problem: "Premier Monthly needed to become free for the first 30 days when it was added with qualifying equipment, without a discount code or a brittle manual equipment list.",
    solution: "Built an independent Shopify Product Discount Function that reads each equipment PDP's membership metafield at checkout, targets only the configured Premier Monthly line, and is administered through the extension-only app's App Home.",
    impact: "Validated a $39.99 automatic discount in cart and checkout while keeping equipment paid. New qualifying equipment can follow its PDP membership configuration instead of requiring a code change.",
  },
  {
    title: "Echelon Partners Program",
    area: "Echelon Fit US · Custom partner verification",
    image: "./assets/echelon-partners-program.webp",
    link: "https://echelonfit.com/pages/partners",
    tags: ["Node.js", "Customer Account API", "OAuth 2.0 + PKCE", "MySQL"],
    problem: "Partner benefits needed a verified, one-time path based on an approved corporate domain rather than a generic discount code or self-declared organization.",
    solution: "Built the Partners page and backend runtime with organization selection, Shopify Customer Accounts authentication, exact domain validation, idempotent MySQL benefit records, App Proxy security, and Shopify Admin GraphQL creation of a random, single-use 15% discount code for each new benefit. Previously issued 10% codes were left unchanged.",
    impact: "Delivered a custom partner experience that verifies eligibility, prevents repeat benefit issuance, applies a single-use 15% discount across the cart, and guides customers into a curated product path.",
  },
  {
    title: "ThermaChill configuration and chair gift",
    area: "Echelon Fit US · Cart and product experience",
    image: "./assets/thermachill-selector.png",
    link: "https://echelonfit.com/products/thermachill",
    tags: ["App Extension", "Cart logic", "Shopify Discount Function"],
    problem: "ThermaChill needed a configurable garment selector and a Recliner Chair gift without making the garments or ThermaChill free.",
    solution: "Built the product selector, automatic marked-chair cart line, one-chair safeguard, and a fail-closed discount Function that targets only the gift line.",
    impact: "Created a clear purchase flow where selected garments remain paid and the qualifying chair is free in the cart.",
  },
  {
    title: "WCAG 2.2 AA accessibility remediation",
    area: "Echelon US · Canada · UK · Theme accessibility",
    image: "./assets/echelon-accessibility-statement.webp",
    link: "https://github.com/NikoCartin/echelon-sops/blob/main/SOP-026-wcag22-theme-audit-remediation.md",
    liveUrl: "https://echelonfit.com/pages/accessibility-statement",
    tags: ["WCAG 2.2 AA", "axe-core", "Playwright", "Liquid"],
    problem: "Three regional themes needed to meet WCAG 2.2 AA across keyboard focus, accessible names, contrast, page structure, and carousel controls, with an accurate accessibility statement.",
    solution: "Audited each theme with axe-core and Playwright at mobile and desktop sizes, fixed issues in unpublished theme copies, released only the changed files with backups and pull-back verification, updated the statements, and packaged a handoff kit for a store without direct theme access.",
    impact: "Canada and UK moved from 46 and 60 automated rule violations across the tested pages to zero after release, and the process became a reusable SOP. Automated results are not a legal conformance certificate.",
  },
  {
    title: "Per-product pre-order messaging",
    area: "Echelon UK · Dynamic product template",
    image: "./assets/echelon-uk-preorder-message.webp",
    link: "https://github.com/NikoCartin/echelon-sops/blob/main/SOP-030-uk-per-product-preorder-message.md",
    liveUrl: "https://echelonfit.uk/products/echelon-stride-6s-auto-fold-connected-treadmill",
    tags: ["Liquid", "Metafields", "Product template"],
    problem: "The UK team needed to sell a treadmill before stock arrived, with a clear dispatch message, without changing any other product page.",
    solution: "Added an optional pre-order message metafield to the reusable UK product template. When it has a value, the page shows the approved message under the buy button and changes the label to Pre-order now; clearing it reverts the page.",
    impact: "Live on Stride-6s-10. Future pre-orders can be switched on or off from Shopify Admin without a theme release.",
  },
  {
    title: "Rower coaches from instructor metaobjects",
    area: "Echelon Fit US · Theme architecture",
    image: "./assets/echelon-rower-coaches-metaobjects.webp",
    link: "https://github.com/NikoCartin/echelon-sops/blob/main/SOP-032-metaobject-driven-sections.md",
    liveUrl: "https://echelonfit.com/collections/rower",
    tags: ["Liquid", "Metaobjects", "JavaScript"],
    problem: "The rower page listed its coaches in hardcoded JavaScript. The list had drifted from the real roster, showing instructors who had left or did not teach rowing.",
    solution: "Rebuilt the section to read the same instructor metaobjects used by the instructors page, filtered by the Row teaching category, and output them as JSON for the page script, with guards for missing names or photos.",
    impact: "Live with the eight current rowing instructors. The content team now updates the section from Shopify Admin without a theme release, and the pattern is documented as a reusable SOP.",
  },
  {
    title: "AWS Echelon Coach API recovery",
    area: "Echelon Coach · Backend and infrastructure",
    image: "./assets/echelon-coach-storefront.png",
    link: "https://github.com/NikoCartin/echelon-coach-ssl-recovery",
    liveUrl: "https://echeloncoach.com/virtualpt/",
    tags: ["AWS", "Linux", "Nginx", "SSL/TLS"],
    problem: "An expired SSL certificate interrupted the HTTPS path for an AWS-hosted Echelon Coach API.",
    solution: "Troubleshot the Linux and Nginx runtime, installed a Let’s Encrypt certificate with Certbot, validated HTTPS recovery, and confirmed automated renewal.",
    impact: "Restored the API’s secure connection and reduced the risk of the same certificate failure recurring.",
  },
  {
    title: "Session media reliability remediation",
    area: "Echelon Coach · Agora video sessions",
    image: "./assets/echelon-coach-storefront.png",
    link: "https://github.com/NikoCartin/echelon-coach-session-media-reliability",
    liveUrl: "https://echeloncoach.com/virtualpt/",
    tags: ["Agora", "JavaScript", "PHP", "Mobile video"],
    problem: "Customers could connect from desktop but miss trainer audio or video, while mobile sessions could render the trainer video sideways.",
    solution: "Diagnosed the asynchronous remote-track lifecycle and added defensive subscription and playback retries, missing-track guards, metadata-aware layout checks, autoplay recovery, and mobile orientation handling.",
    impact: "Improved resilience across desktop and mobile session clients while preserving the existing legacy Coach architecture and rollback discipline.",
  },
  {
    title: "Commercial storefront hardening",
    area: "Echelon Commercial · Frontend and production QA",
    image: "./assets/echelon-commercial.png",
    link: "https://echeloncommercial.com",
    tags: ["React", "Formspree", "Runtime recovery"],
    problem: "A production JavaScript runtime issue and storefront workflow gaps affected navigation, quote flows, and customer-facing product experiences.",
    solution: "Recovered the runtime, validated deployment assets with checksums, improved quote and specification flows, and tightened targeted release and rollback practices.",
    impact: "Restored a stable commercial storefront and made future changes safer to validate and release.",
  },
];

const primalCommerceCases = [
  {
    title: "Government purchasing (GSA) page",
    area: "Primal Strength US · B2B purchasing path",
    image: "./assets/primal-gsa-page.webp",
    link: "https://us.primalstrength.com/pages/gsa",
    tags: ["Liquid", "Page template", "B2B", "Responsive UX"],
    problem: "Government buyers needed a clear route to purchase Primal Strength equipment through the authorized GSA contract holder.",
    solution: "Built a responsive page with contract details, a three-step purchase path, a contract-terms link, and prefilled email and call actions, matched to approved copy and handed off for deployment with written instructions.",
    impact: "Live and verified on desktop and mobile with the approved wording, the correct contract link, and working contact actions.",
  },
  {
    title: "Quote template purchase-path remediation",
    area: "Primal Strength US · Quote products",
    image: "./assets/primal-quote-form.png",
    link: "https://us.primalstrength.com",
    tags: ["Liquid", "Templates", "POS"],
    problem: "Quote products displayed Request a Quote but some remained published to POS and retained an underlying Shopify cart path.",
    solution: "Removed quote-only products from POS and updated the live quote template so it no longer renders Shopify cart or checkout forms while preserving the quote flow.",
    impact: "Closed an unintended purchase route without removing Online Store visibility or quote-request functionality.",
  },
  {
    title: "Dynamic product video system",
    area: "Primal Strength US · Product content",
    image: "./assets/primal-see-it-in-action.png",
    link: "https://github.com/NikoCartin/primal-strength-us-shopify",
    tags: ["Metafields", "YouTube", "Vimeo", "Liquid"],
    problem: "Marketing needed to add product videos without hardcoding each product page or waiting for a theme release.",
    solution: "Created product metafields for YouTube/Vimeo URLs and direct Shopify video uploads, added rendering to the default and Quote templates, and assigned videos to matching PXD products.",
    impact: "Gave the team a repeatable way to manage product video content directly from Shopify Admin.",
  },
  {
    title: "Financing and US checkout adaptation",
    area: "Primal Strength US · Product and order experience",
    image: "./assets/primal-product-page.png",
    link: "https://us.primalstrength.com",
    tags: ["ChargeAfter", "SKU data", "Checkout", "Email"],
    problem: "The US storefront carried regional financing and fulfillment assumptions that did not match the intended US customer journey.",
    solution: "Adapted the financing integration to pass SKU and price dynamically, aligned product-page messaging, and updated order-confirmation content with US shipping and carrier rules.",
    impact: "Connected product pricing, financing, and post-purchase communication into a clearer US buying path.",
  },
  {
    title: "Formspree to HubSpot market routing",
    area: "Primal Strength US + Echelon Commercial · Lead operations",
    image: "./assets/primal-quote-form.png",
    link: "https://us.primalstrength.com",
    tags: ["Formspree", "HubSpot", "Workflows", "Market segments"],
    problem: "Quote and contact submissions needed to reach the designated owner by email while also creating a CRM record for structured sales follow-up.",
    solution: "Configured the Primal and Echelon Commercial Formspree forms to redirect submissions to the appropriate owner emails and create HubSpot contacts. Built a HubSpot workflow that uses the selected market segment to route each contact to the correct sales team owner.",
    impact: "Connected the form, email, CRM, and sales-routing layers so market-specific leads reach the right owner without manual triage.",
  },
  {
    title: "Klaviyo footer and collection merchandising",
    area: "Primal Strength US · Growth and discovery",
    image: "./assets/primal-home-gym-collection.png",
    link: "https://us.primalstrength.com",
    tags: ["Klaviyo", "Collections", "Merchandising"],
    problem: "The storefront needed an approved newsletter capture experience and a clearer way to surface in-stock products using the default template.",
    solution: "Replaced the footer capture with the approved Klaviyo form and updated collection sorting so eligible in-stock default-template products are easier to discover.",
    impact: "Connected acquisition capture with a more intentional product-discovery experience.",
  },
  {
    title: "See It in Action product media",
    area: "Primal Strength US · Product storytelling",
    image: "./assets/primal-home-strength.png",
    link: "https://us.primalstrength.com",
    tags: ["PDP content", "Video", "UX"],
    problem: "Technical equipment pages needed stronger product education without sacrificing a clean purchase path.",
    solution: "Added structured video and content placements for product demonstrations, FAQs, finance, shipping, and returns.",
    impact: "Made complex equipment easier to understand before purchase through a clearer content hierarchy.",
  },
];

function Tag({ children }: { children: string }) {
  return <span className="tag">{children}</span>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filterPreviewMode, setFilterPreviewMode] = useState<"mobile" | "desktop">("mobile");
  const [heroPreviewMode, setHeroPreviewMode] = useState<"mobile" | "desktop">("desktop");
  const [melissaPreviewMode, setMelissaPreviewMode] = useState<"mobile" | "desktop" | "tablet">(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 800px)").matches ? "mobile" : "desktop"
  );
  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!["nosso-royal-plus-hero", "nosso-melissa-homepage", "nosso-instagram-carousel", "nosso-royal-story", "nosso-site-visual-system"].includes(targetId)) return;
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
    return () => { cancelled = true; };
  }, []);
  const [geoPreviewMode, setGeoPreviewMode] = useState<"mobile" | "desktop">("mobile");
  const [financingRegion, setFinancingRegion] = useState<"us" | "ca" | "uk">("us");
  const financingLightbox = useRef<HTMLDialogElement>(null);
  const cartLightbox = useRef<HTMLDialogElement>(null);
  const [cartPreviewMode, setCartPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const cartPreviews = {
    desktop: { image: "./assets/portfolio-cart-desktop.webp", width: 1600, height: 1232, label: "Desktop", alt: "Live Echelon US cart in a laptop presentation frame, showing the compact financing chooser and yellow product-specific star ratings beside the cart items." },
    mobile: { image: "./assets/portfolio-cart-mobile.webp", width: 1000, height: 1509, label: "Mobile", alt: "Live Echelon US cart in a phone presentation frame, showing financing options above authentic membership and treadmill ratings, with checkout below." },
  };
  const cartPreview = cartPreviews[cartPreviewMode];
  const offerLightbox = useRef<HTMLDialogElement>(null);
  const [offerPreviewKey, setOfferPreviewKey] = useState<"panel" | "live">("panel");
  const offerPreviews = {
    panel: { image: "./assets/portfolio-thermachill-offer-panel.webp", width: 488, height: 1531, label: "Offer panel", detail: "Development preview at regular prices", alt: "ThermaChill builder development preview with the Buy more, save more panel showing 5%, 10% and 15% tiers, two garments selected and a $60 saving line above the configuration subtotal." },
    live: { image: "./assets/portfolio-thermachill-live-builder.webp", width: 750, height: 1710, label: "Live builder", detail: "Four garments on Black Friday pricing", alt: "Live ThermaChill builder in a two-by-two grid with Double Boots, Shoulder Arm, Vest and the new Hip and Lower Back garment, all selected, with a configuration subtotal of $2,484.95." },
  };
  const offerPreview = offerPreviews[offerPreviewKey];
  const financingPreviews = {
    us: { image: "./assets/portfolio-financing-us.webp", alt: "US product-page financing chooser with native Shop Pay and Echelon Financing, including small Bread Pay and Katapult marks.", caption: "US: provider-owned offers inside a shared comparison.", label: "US", detail: "Shop Pay / Affirm and Echelon Financing" },
    ca: { image: "./assets/portfolio-financing-ca.webp", alt: "Canadian product page with CAD pricing and native Shop Pay messaging beside the equipment price.", caption: "Canada: local currency and native Canadian offers.", label: "Canada", detail: "CAD pricing and native Shop Pay / Affirm" },
    uk: { image: "./assets/portfolio-financing-uk.webp", alt: "UK mobile financing chooser showing native Shop Pay and Newpay information.", caption: "UK: native Shop Pay and a separate Newpay entry.", label: "UK", detail: "Shop Pay / Affirm and Newpay" },
  };
  const financingPreview = financingPreviews[financingRegion];

  const closeMenu = () => setMenuOpen(false);
  const openWordPress = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeMenu();
    const target = document.getElementById("woocommerce");
    if (!target) return;
    if (window.location.hash !== "#woocommerce") window.history.pushState(null, "", "#woocommerce");
    // Keep this destination aligned while nearby lazy images settle.
    const align = () => target.scrollIntoView({ behavior: "instant", block: "start" });
    const observer = new ResizeObserver(align);
    const stop = () => {
      observer.disconnect();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
    observer.observe(document.querySelector("main") ?? document.body);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    window.setTimeout(stop, 1500);
    requestAnimationFrame(align);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Go to the top of the portfolio">
          <span className="brand-mark">N</span>
          <span>Nícolas Cartín Reyes</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <a href="#strategy" onClick={closeMenu}>Expertise</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#echelon" onClick={closeMenu}>Echelon</a>
          <a href="#case-studies" onClick={closeMenu}>CRO</a>
          <a href="#payments" onClick={closeMenu}>Payments</a>
          <a href="#shopify-work" onClick={closeMenu}>Shopify</a>
          <a href="#woocommerce" onClick={openWordPress}>WordPress</a>
          <a href="#email" onClick={closeMenu}>Email</a>
          <a href="#archive" onClick={closeMenu}>Earlier work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="nav-github" href={githubUrl} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-portrait" aria-hidden="true">
          <img src="./assets/nicolas-graduation-portrait.webp" alt="" loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="availability-pill"><span className="availability-dot" />Available for remote Shopify, CRO, full-stack &amp; digital strategy work</div>
          <p className="hero-kicker">Full Stack Developer &amp; Digital Strategist · Shopify Plus · CRO <span className="platform-label">· WordPress</span></p>
          <h1>I build commerce<br /><em>that works.</em></h1>
          <p className="hero-lede">
            Shopify Plus and WordPress development, conversion rate optimization and A/B testing, full-stack e-commerce, and lifecycle email for teams that need a reliable storefront and a clear path to purchase.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">View selected work <ArrowRight size={17} /></a>
            <a className="button button-quiet" href="https://mail.google.com/mail/?view=cm&fs=1&to=nicolascartinreyes@gmail.com&su=Portfolio%20inquiry&body=Hi%20N%C3%ADcolas%2C%0A%0AI%27d%20like%20to%20discuss%20a%20project%20with%20you." target="_blank" rel="noreferrer">Start a conversation <Mail size={17} /></a>
            <a className="resume-link" href="./assets/Nicolas-Cartin-Reyes-FlowCV-Resume-2026-10-12.pdf" target="_blank" rel="noreferrer">Resume PDF <ArrowUpRight size={15} /></a>
          </div>
          <a className="latest-case-link" href="#thermachill-buy-more">Latest case: tiered buy more, save more discount <ArrowRight size={15} /></a>
        </div>
        <aside className="hero-fact-card" aria-label="Professional overview">
          <span className="fact-label">Education</span>
          <strong>Valedictorian<br />Fidélitas graduate</strong>
          <div className="fact-divider" />
          <div className="fact-row"><span>Web Design &amp; Full Stack Development</span><b>Valedictorian</b></div>
          <div className="fact-row"><span>Business Administration · TEC</span><b>Honors</b></div>
          <div className="fact-row"><span>AI Product Management Specialization</span><b>Duke University</b></div>
        </aside>
        <div className="scroll-note"><span />Scroll to explore</div>
      </section>

      <section className="intro-strip">
        <p><strong>From checkout logic to campaign performance,</strong> I bridge development, product operations, UX, digital marketing, SEO, CRO, and growth work.</p>
        <div className="intro-tools" aria-label="Core technologies">
          <span>LIQUID</span><span>REACT</span><span>RUST/WASM</span><span>GRAPHQL</span><span>PYTHON</span><span>WORDPRESS</span><span>WOOCOMMERCE</span><span>DIGITAL MARKETING</span><span>SEO</span><span>CRO</span>
        </div>
      </section>

      <section className="education-section">
        <div className="section-shell education-grid">
          <div className="education-photo"><img src="./assets/nicolas-graduation-uia.jpg" alt="Nícolas Cartín Reyes at his graduation ceremony from UIA." loading="lazy" decoding="async" /></div>
          <div className="education-copy">
            <span className="eyebrow"><span className="eyebrow-dot" />Education &amp; selected credentials</span>
            <h2>A technical foundation with product and business context.</h2>
            <p>I graduated <strong>valedictorian</strong> from Universidad Fidélitas in the Web Design &amp; Full Stack Development Specialization, and graduated with honors from the Tecnológico de Costa Rica (TEC) with a Business Administration Technical Degree.</p>
            <p>My academic background also includes Software Engineering at Universidad Fidélitas from 2014 to 2016, Advertising Design at Universidad Americana (UAM), and a Professional Diploma in Digital Marketing from Universidad Internacional de las Américas (UIA).</p>
            <div className="education-highlight">
              <span>Featured specialization</span>
              <strong>AI Product Management Specialization</strong>
              <b>Duke University · 2024</b>
            </div>
            <div className="education-credentials">
              <div>
                <span>Selected certifications</span>
                <p>Managing Machine Learning Projects · Human Factors in AI · JavaScript Specialist Certification · MySQL 5.6 Database Administrator · Registered Scrum Basics™</p>
              </div>
              <div>
                <span>Continuing study</span>
                <p>Product management · Artificial intelligence · UX/UI · Cybersecurity · Digital marketing · Data science</p>
              </div>
            </div>
            <p>That mix shapes how I work: I care about the code, but also about the product decision, the customer journey, the team operating the system, and the result after launch.</p>
          </div>
        </div>
      </section>

      <section className="strategy-section" id="strategy">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Digital strategy across disciplines"
            title="How the disciplines show up in my work."
            text="The portfolio shows the output. These are the lenses I bring to each project, from product and automation to customer experience, growth, and operations."
          />
          <div className="strategy-grid">
            {strategicDomains.map((domain) => (
              <article className="strategy-card" key={domain.number}>
                <span>{domain.number}</span>
                <h3>{domain.title}</h3>
                <p>{domain.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work-section section-shell" id="work">
          <SectionHeading
            eyebrow="Selected engineering work"
            title="Built for the details that make e-commerce reliable."
            text="A selection of recent work across Shopify, e-commerce, product systems, and growth."
        />
        <div className="case-list">
          {engineeringCases.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-index">{project.number}</div>
              <div className="project-copy">
                <span className="project-eyebrow">{project.eyebrow}</span>
                <h3>{project.title}</h3>
                <p>{project.body}</p>
                <div className="tag-list">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                  {project.linkLabel} <ArrowUpRight size={16} />
                </a>
              </div>
              <a className="project-image" href={project.link} target="_blank" rel="noreferrer" aria-label={project.linkLabel}>
                <img src={project.image} alt="" loading="lazy" decoding="async" />
                <span className="image-arrow"><ArrowUpRight size={21} /></span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="echelon-section" id="echelon">
        <div className="section-shell">
          <div className="echelon-heading-row">
            <SectionHeading
              eyebrow="Echelon experience"
              title="A wider view of the work behind the storefront."
              text="Beyond individual fixes, I have worked across the storefront, product data, checkout rules, commercial UX, infrastructure recovery, integrations, and operating documentation that keep a multi-region commerce business moving."
            />
            <div className="echelon-stats" aria-label="Echelon experience summary">
              <div><b>8</b><span>storefronts &amp; related sites</span></div>
              <div><b>3</b><span>core Shopify regions in public profile</span></div>
              <div><b>17</b><span>sections in reusable UK template</span></div>
            </div>
          </div>
          <div className="echelon-work-grid">
            {echelonWorkstreams.map((workstream, index) => (
              <article className="echelon-card" key={workstream.title}>
                <div className="echelon-card-media"><img src={workstream.image} alt="" loading="lazy" decoding="async" /><span>0{index + 1}</span></div>
                <div className="echelon-card-body">
                  <span className="project-eyebrow">{workstream.tags.join(" · ")}</span>
                  <h3>{workstream.title}</h3>
                  <p>{workstream.text}</p>
                </div>
              </article>
            ))}
          </div>
          <article className="regional-financing-case cart-confidence-case" id="echelon-cart-confidence" aria-labelledby="cart-confidence-title">
            <div className="regional-case-heading">
              <span className="project-eyebrow">Echelon US · Shopify Liquid · Cart UX · Bazaarvoice</span>
              <h3 id="cart-confidence-title">Financing and social proof, together in the cart.</h3>
              <p>I refined the cart's financing presentation and brought genuine product ratings into the purchase decision, using the existing payment integrations and native review data.</p>
            </div>
            <dl className="cart-case-story">
              <div>
                <dt>Problem</dt>
                <dd>Financing widgets were too small to notice, and the cart had no product star ratings to support the purchase decision. Shoppers weighing a high-ticket purchase lacked clear payment visibility and product-specific social proof at the point of checkout.</dd>
              </div>
              <div>
                <dt>Solution</dt>
                <dd>I gave financing a clear “More ways to pay” panel, with recognizable provider logos beside a single “View financing options” action. The compact layout makes room directly below for yellow stars, real averages and review counts for the products in the cart, sourced dynamically from Bazaarvoice rather than hard-coded ratings.</dd>
              </div>
              <div>
                <dt>Verification</dt>
                <dd>Released after desktop and mobile review, then checked on the live storefront at 1440px and 390px. Ratings matched the native provider, the financing chooser opened and closed, and removing a product refreshed the review list. The existing payment widgets, checkout and membership logic were retained.</dd>
              </div>
            </dl>
            <div className="cart-case-gallery" aria-label="Live cart desktop and mobile screenshots">
              {(["desktop", "mobile"] as const).map((mode) => (
                <figure className={`cart-case-figure cart-case-figure--${mode}`} key={mode}>
                  <button type="button" className="cart-case-image-button" aria-label={`Enlarge ${mode} cart screenshot`} onClick={() => { setCartPreviewMode(mode); cartLightbox.current?.showModal(); }}>
                    <img src={cartPreviews[mode].image} alt={cartPreviews[mode].alt} width={cartPreviews[mode].width} height={cartPreviews[mode].height} loading="lazy" decoding="async" />
                  </button>
                  <figcaption><span>{cartPreviews[mode].label} view</span><button type="button" className="regional-enlarge" onClick={() => { setCartPreviewMode(mode); cartLightbox.current?.showModal(); }}>Enlarge <Search size={15} /></button></figcaption>
                </figure>
              ))}
            </div>
            <p className="regional-capture-note">Live storefront captures, November 15, 2026, presented in laptop and phone frames. Prices, offers and review counts reflect that capture, not current quotes or ratings.</p>
            <p className="regional-boundary">Live implementation verified within this scope. No order or financing application was submitted during QA, and no conversion or revenue uplift is claimed.</p>
            <dialog ref={cartLightbox} className="regional-lightbox" aria-labelledby="cart-lightbox-title" onClick={(event) => { if (event.target === event.currentTarget) cartLightbox.current?.close(); }}>
              <div className="regional-lightbox-header">
                <h4 id="cart-lightbox-title">Echelon US cart: {cartPreview.label.toLowerCase()} view</h4>
                <button type="button" aria-label="Close cart screenshot" onClick={() => cartLightbox.current?.close()}><X size={20} /></button>
              </div>
              <img src={cartPreview.image} alt={cartPreview.alt} width={cartPreview.width} height={cartPreview.height} decoding="async" />
              <p>Live capture, November 15, 2026. Device frame added for presentation; the cart UI and displayed ratings are from the actual storefront.</p>
            </dialog>
          </article>
          <article className="regional-financing-case cart-confidence-case offer-case" id="thermachill-buy-more" aria-labelledby="thermachill-buy-more-title">
            <div className="regional-case-heading">
              <span className="project-eyebrow">Echelon US · Shopify Functions · Rust/WASM · Liquid · App Home</span>
              <h3 id="thermachill-buy-more-title">Buy more, save more: a tiered recovery-system discount.</h3>
              <p>I turned a marketing request into a guarded product discount: each extra ThermaChill garment earns a deeper saving, priced by a Rust/WASM Function and explained inside the builder.</p>
            </div>
            <dl className="cart-case-story">
              <div>
                <dt>Problem</dt>
                <dd>Marketing wanted shoppers to build a fuller recovery system after Cyber Monday: an automatic discount that grows with each garment, no end date, and no stacking with Black Friday pricing or welcome codes. The builder also lacked the new Hip and Lower Back garment, and an expired chair-gift offer was still adding a $239.99 Recliner Chair to carts.</dd>
              </div>
              <div>
                <dt>Solution</dt>
                <dd>I added a second Function to the existing custom app: 5% on the first garment, 10% on the second and 15% from the third, counted in builder order and capped at 15%. Each unit's discount is the gap between its current price and the tiered regular price, so a garment already on sale gets nothing extra. Configuration lives in a discount metafield and the discount is scheduled from App Home. In the theme, the builder gained the Hip garment, a two-by-two grid, a date-gated "Buy more, save more" panel with a live saving line, and a one-line switch that pauses the chair gift.</dd>
              </div>
              <div>
                <dt>Verification</dt>
                <dd>Compiled WASM tests covered a full-kit cart ($22.50, $22.50, $33.75 and $33.75 off, by garment) and returned no discount on Black Friday prices; the existing shipping Function passed 19 of 19 checks. The app version was released with Shopify CLI, the theme files were pushed one by one with the live theme readback matching byte for byte, and a live cart confirmed five lines, no chair and the correct subtotal. The discount is scheduled for December 1, combining with shipping only.</dd>
              </div>
            </dl>
            <div className="offer-case-gallery" aria-label="ThermaChill builder screenshots">
              {(["panel", "live"] as const).map((key) => (
                <figure className="cart-case-figure" key={key}>
                  <button type="button" className="cart-case-image-button offer-case-image-button" aria-label={`Enlarge ${offerPreviews[key].label.toLowerCase()} screenshot`} onClick={() => { setOfferPreviewKey(key); offerLightbox.current?.showModal(); }}>
                    <img src={offerPreviews[key].image} alt={offerPreviews[key].alt} width={offerPreviews[key].width} height={offerPreviews[key].height} loading="lazy" decoding="async" />
                  </button>
                  <figcaption><span><b>{offerPreviews[key].label}</b> · {offerPreviews[key].detail}</span><button type="button" className="regional-enlarge" onClick={() => { setOfferPreviewKey(key); offerLightbox.current?.showModal(); }}>Enlarge <Search size={15} /></button></figcaption>
                </figure>
              ))}
            </div>
            <p className="regional-capture-note">Captures from November 25, 2026. The offer panel is a development preview with regular prices simulated; on the live store it appears from December 1, when Black Friday pricing ends.</p>
            <p className="regional-boundary">Released and scheduled within this scope. Live tier behavior will be confirmed on a real cart after December 1, and no conversion or revenue uplift is claimed.</p>
            <dialog ref={offerLightbox} className="regional-lightbox" aria-labelledby="offer-lightbox-title" onClick={(event) => { if (event.target === event.currentTarget) offerLightbox.current?.close(); }}>
              <div className="regional-lightbox-header">
                <h4 id="offer-lightbox-title">ThermaChill builder: {offerPreview.label.toLowerCase()}</h4>
                <button type="button" aria-label="Close builder screenshot" onClick={() => offerLightbox.current?.close()}><X size={20} /></button>
              </div>
              <img src={offerPreview.image} alt={offerPreview.alt} width={offerPreview.width} height={offerPreview.height} decoding="async" />
              <p>{offerPreview.detail}, November 25, 2026. Screenshots are from the actual storefront builder.</p>
            </dialog>
          </article>
          <div className="echelon-proof-bar">
            <span>Representative stack</span>
            <p>Shopify Plus · Liquid · JavaScript · TypeScript · React · Rust/WASM · GraphQL · Python · Shopify CLI · AWS · Linux · Nginx · SSL/TLS · GitHub</p>
            <a className="text-link" href="https://github.com/NikoCartin/echelon-sops" target="_blank" rel="noreferrer">Explore related documentation <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="woocommerce-section case-studies-section" id="case-studies">
        <div className="section-shell">
          <div className="woocommerce-heading-row">
            <SectionHeading
              eyebrow="Echelon · Case studies"
              title="From a storefront signal to a shipped fix."
              text="Regional product-page financing, consent-aware store routing, mobile checkout investigation and a rebuilt financing page, plus a sample CRO report with A/B test write-ups. Each case connects the implementation to its verification and release boundaries."
            />
          </div>
          <article className="regional-financing-case" id="native-financing" aria-labelledby="native-financing-title">
            <div className="regional-case-heading">
              <span className="project-eyebrow">Shopify Liquid · JavaScript · Regional integrations</span>
              <h3 id="native-financing-title">Native financing UX across three regional storefronts.</h3>
              <p>I brought a consistent financing experience to US, Canadian and UK product pages without replacing the providers' widgets, the membership system or the existing purchase flow.</p>
            </div>
            <div className="regional-case-grid">
              <div className="regional-gallery">
                <div className="regional-controls" role="group" aria-label="Regional financing screenshots">
                  {(["us", "ca", "uk"] as const).map((region) => (
                    <button key={region} type="button" aria-pressed={financingRegion === region} onClick={() => setFinancingRegion(region)}>{financingPreviews[region].label}</button>
                  ))}
                </div>
                <figure>
                  <div className={`regional-screenshot regional-screenshot--${financingRegion}`}>
                    <img src={financingPreview.image} alt={financingPreview.alt} loading="lazy" decoding="async" />
                  </div>
                  <figcaption aria-live="polite">{financingPreview.caption}</figcaption>
                </figure>
                <button className="regional-enlarge" type="button" onClick={() => financingLightbox.current?.showModal()}>Enlarge screenshot <Search size={15} /></button>
                <p className="regional-capture-note">Release QA captures, November 2026. Prices and financing offers shown are point-in-time provider outputs, not current quotes.</p>
              </div>
              <div className="regional-case-copy">
                <div className="regional-workstream">
                  <span>Integration</span>
                  <h4>A shared experience, not a rebuilt lender.</h4>
                  <p>Native components remain responsible for repayment terms, APR and eligibility. The interface improves placement, provider recognition and access to the original offer dialogs; Canadian pricing and regional providers stay local.</p>
                </div>
                <div className="regional-workstream">
                  <span>Commerce behavior</span>
                  <h4>The equipment quote stays with the equipment.</h4>
                  <p>Variant changes retain the equipment identity used by the native quote. Membership controls, authentic product-specific reviews and special purchase configurations remain part of the original commerce system.</p>
                </div>
                <div className="regional-workstream">
                  <span>Production delivery</span>
                  <h4>Small releases. Explicit verification.</h4>
                  <p>Reviewed draft previews, scoped file uploads, fresh backups and live readback kept the rollout separate from unrelated theme work. Responsive and dialog checks covered representative equipment rather than claiming every possible basket.</p>
                </div>
              </div>
            </div>
            <div className="regional-outcome">
              <div><strong>3 regions</strong><span>US, Canada and UK</span></div>
              <div><strong>Native offers</strong><span>Provider-owned amounts and terms</span></div>
              <div><strong>Scoped releases</strong><span>Backups, readback and rollback</span></div>
            </div>
            <div className="regional-engineering-details">
              <details>
                <summary>Engineering detail: recovering native review initialization</summary>
                <p>A delayed app-loader left the native review widget empty. I isolated the initialization failure and added a guarded loader for the already-configured provider script, without fabricating ratings, replaying unrelated app code or changing optimizer settings. Defensive checks covered duplicate requests, malformed configuration and untrusted script URLs. The evidence did not establish that financing code caused the original loader issue.</p>
              </details>
              <details>
                <summary>Release detail: preserving the surrounding storefront</summary>
                <p>Approved changes moved through existing development themes, with only reviewed paths uploaded to the existing live themes. Post-release comparisons checked the released bytes and protected files. Purchase controls, membership configurations and native integrations were checked separately from visual layout; rollback restores the relevant pre-release files rather than replacing the whole theme.</p>
              </details>
            </div>
            <p className="regional-boundary">Delivered and checked at the product-page layer. Final US/Canada checkout financing eligibility remains a separate investigation; no conversion or revenue uplift is claimed.</p>
            <a className="text-link regional-architecture-link" href="#uk-pdp-architecture">Explore the reusable UK product architecture <ArrowRight size={16} /></a>
            <dialog ref={financingLightbox} className="regional-lightbox" aria-labelledby="regional-lightbox-title" onClick={(event) => { if (event.target === event.currentTarget) financingLightbox.current?.close(); }}>
              <div className="regional-lightbox-header"><h4 id="regional-lightbox-title">{financingPreview.label}: {financingPreview.detail}</h4><button type="button" onClick={() => financingLightbox.current?.close()} aria-label="Close screenshot"><X size={22} /></button></div>
              <img src={financingPreview.image} alt={financingPreview.alt} />
              <p>{financingPreview.caption} Point-in-time release capture; offers may change.</p>
            </dialog>
          </article>
          <article className="woocommerce-filter-case" id="geo-store-routing" aria-labelledby="geo-routing-title">
            <div className="woocommerce-filter-intro">
              <div className="woocommerce-filter-gallery" role="group" aria-label="Desktop and mobile geo store suggestion screenshots" data-active-preview={geoPreviewMode}>
                <div className="woocommerce-filter-preview-controls" role="group" aria-label="Choose a geo store suggestion preview">
                  <button type="button" aria-pressed={geoPreviewMode === "mobile"} onClick={() => setGeoPreviewMode("mobile")}>Mobile view</button>
                  <button type="button" aria-pressed={geoPreviewMode === "desktop"} onClick={() => setGeoPreviewMode("desktop")}>Desktop view</button>
                </div>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--desktop">
                  <a className="image-link" href="https://github.com/NikoCartin/shopify-geo-store-suggestion" target="_blank" rel="noopener noreferrer" aria-label="View the open-source geo store suggestion from the desktop preview">
                    <img src="./assets/echelon-geo-store-suggestion-desktop.webp" alt="Desktop Echelon rower collection page with a centered dialog asking Shopping from Canada?, a Canadian flag, a Go to Echelon Canada button and a Stay on Echelon US button." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Desktop: a centered store suggestion for a visitor from Canada.</figcaption>
                </figure>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--mobile">
                  <a className="image-link" href="https://github.com/NikoCartin/shopify-geo-store-suggestion" target="_blank" rel="noopener noreferrer" aria-label="View the open-source geo store suggestion from the mobile preview">
                    <img src="./assets/echelon-geo-store-suggestion-mobile.webp" alt="Mobile Echelon page with the Shopping from Canada? dialog, flags, and stacked Go to Echelon Canada and Stay on Echelon US buttons." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Mobile: the same choice with stacked actions.</figcaption>
                </figure>
              </div>
              <div className="woocommerce-catalog-copy">
                <span className="project-eyebrow">Lead Developer · Shopify Liquid · Internationalization · Privacy</span>
                <h3 id="geo-routing-title">Consent-aware geo store routing.</h3>
                <p>Replaced an IP auto-redirect with a store suggestion built on Shopify's own country detection. Visitors choose their regional store, links open the same product when it exists there, and the choice is stored only as cookie consent allows.</p>
                <div className="tag-list"><Tag>Shopify Liquid</Tag><Tag>JavaScript</Tag><Tag>Customer Privacy API</Tag><Tag>OneTrust</Tag><Tag>WCAG 2.2</Tag><Tag>Playwright</Tag><Tag>axe-core</Tag></div>
                <div className="woocommerce-filter-links">
                  <a className="text-link" href="https://github.com/NikoCartin/shopify-geo-store-suggestion" target="_blank" rel="noreferrer">Explore the open-source starter <ArrowUpRight size={15} /></a>
                  <a className="text-link" href="https://github.com/NikoCartin/shopify-geo-store-suggestion/blob/main/docs/design-decisions.md" target="_blank" rel="noreferrer">Read the design decisions <ArrowUpRight size={15} /></a>
                </div>
              </div>
            </div>
            <dl className="woocommerce-catalog-workstreams woocommerce-filter-facts">
              <div className="woocommerce-catalog-workstream">
                <dt>Problem</dt>
                <dd>The previous script called a rate-limited third-party IP API on every page view and redirected visitors and crawlers without a choice. Same-path redirects could land on 404s where product handles differ between regional stores, and the stored choice did not follow cookie consent.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Solution</dt>
                <dd>Built two Liquid snippets: a centered, focus-trapped dialog with country flags, verified deep links with a home-page fallback, a 14-day memory tied to OneTrust and Shopify Customer Privacy consent, crawler and checkout exclusions, and footer region links with hreflang. Benchmarked the design against Shopify, Google, Baymard, and peer storefronts.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Impact</dt>
                <dd>Validated on an unpublished theme for Canada, UK, Ireland, Germany, France, US, and unmapped visitors at desktop and mobile sizes, with zero axe-core WCAG 2.2 AA violations on the dialog and no third-party IP requests. Released to the live US, Canada, UK, Germany, and France storefronts after the same checks passed on production; no conversion impact is claimed.</dd>
              </div>
            </dl>
          </article>
          <article className="woocommerce-catalog-case cro-case" id="mobile-checkout-cro" aria-labelledby="cro-case-title">
            <div className="woocommerce-catalog-media">
              <img src="./assets/echelon-cro-mobile-pdp.webp" alt="Mobile Echelon Stride-6 product page showing the title, price, a monthly Shop Pay price, and the chat launcher raised above the sticky Add to cart button." loading="lazy" decoding="async" />
            </div>
            <div className="woocommerce-catalog-copy">
              <span className="project-eyebrow">Echelon Fit US · CRO · Mobile checkout · Analytics</span>
              <h3 id="cro-case-title">Mobile checkout CRO, from analytics signal to live fixes.</h3>
              <p>When the checkout-to-cart rate fell to roughly half of its summer level, I validated the tracking, tested checkout on real phones and social in-app browsers, and shipped the theme fixes that removed friction between the product page and payment.</p>
              <div className="woocommerce-catalog-workstreams" aria-label="Measurement, testing, and fixes">
                <div className="woocommerce-catalog-workstream">
                  <span>01 · Measurement</span>
                  <p>Matched a controlled live mobile checkout against Triple Whale and Shopify Analytics. The attribution platform under-counted checkouts and over-counted add-to-carts, so Shopify Analytics became the source of truth for the metric.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>02 · Real-device testing</span>
                  <p>Tested the full path on a physical iPhone and inside the Instagram, Facebook, and Snapchat browsers without real purchases. Wallets and express checkout worked; a financing window issue was routed to its vendor.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>03 · Live fixes</span>
                  <p>Raised the chat launcher above sticky actions, moved the monthly membership option up on phones, stopped a game popup from loading once the cart has items, and restored a price and financing area hidden at 1024 px and below.</p>
                </div>
              </div>
              <div className="woocommerce-catalog-metrics" aria-label="Project scope">
                <div><strong>7</strong><span>friction points mapped</span></div>
                <div><strong>3</strong><span>in-app browsers tested</span></div>
                <div><strong>4</strong><span>express payment methods verified</span></div>
                <div><strong>2–4</strong><span>week measurement window</span></div>
              </div>
              <p className="cro-note">Paid-social landing-page findings were handed to the performance team that owns those pages. No conversion uplift is claimed yet.</p>
              <div className="woocommerce-filter-links">
                <a className="text-link" href="https://github.com/NikoCartin/echelon-triple-whale-analytics-public/blob/main/docs/05-mobile-cro-remediation.md" target="_blank" rel="noreferrer">Read the CRO case study <ArrowUpRight size={15} /></a>
                <a className="text-link" href="https://github.com/NikoCartin/echelon-triple-whale-analytics-public" target="_blank" rel="noreferrer">View the analytics investigation <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </article>
          <article className="woocommerce-catalog-case cro-case" id="financing-page" aria-labelledby="financing-case-title">
            <div className="woocommerce-catalog-media">
              <img src="./assets/echelon-financing-page-mobile.webp" alt="Mobile Echelon financing page with the heading Train now. Pay over time., a Shop equipment button, a Check your rate button and a photo of a rider on a Connect bike." loading="lazy" decoding="async" />
            </div>
            <div className="woocommerce-catalog-copy">
              <span className="project-eyebrow">Echelon Fit US · Shopify Liquid · Consumer financing · Mobile UX</span>
              <h3 id="financing-case-title">Consumer financing page, rebuilt as a theme section.</h3>
              <p>The financing page still described a previous lender setup, repeated merchant-facing FAQs, and ran to roughly nine phone screens. I rebuilt it as a configurable section aligned with the current ChargeAfter checkout flow.</p>
              <div className="woocommerce-catalog-workstreams" aria-label="Audit, build, and release">
                <div className="woocommerce-catalog-workstream">
                  <span>01 · Audit</span>
                  <p>Reviewed the live page at desktop and phone sizes, traced each Apply button to its financing flow, and removed leftover commercial lender code from the consumer theme.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>02 · Build</span>
                  <p>Wrote a schema-driven Liquid section with product cards, ways-to-pay cards, an accessible FAQ, and a readable disclosure. The ChargeAfter script loads only on click, through a button handler that still works when the theme's speed app delays inline scripts.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>03 · Release</span>
                  <p>Validated on an unpublished theme, released as two new files with no existing files changed, and switched the page template with a one-step rollback. Interim copy reuses the lender's existing disclosure until finance approves APR wording.</p>
                </div>
              </div>
              <div className="woocommerce-catalog-metrics" aria-label="Project scope">
                <div><strong>~35%</strong><span>shorter on phones</span></div>
                <div><strong>2</strong><span>new theme files</span></div>
                <div><strong>0</strong><span>existing files changed</span></div>
                <div><strong>1</strong><span>step rollback</span></div>
              </div>
              <p className="cro-note">No conversion impact is claimed. Monthly payment estimates stay off until finance confirms the APR wording.</p>
              <div className="woocommerce-filter-links">
                <a className="text-link" href="https://echelonfit.com/pages/echelon-financing" target="_blank" rel="noreferrer">View the live page <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </article>
          <article className="woocommerce-catalog-case sample-report-case" id="sample-cro-report" aria-labelledby="sample-report-title">
            <a className="woocommerce-catalog-media sample-report-cover" href="./assets/Nico-Cartin-Reyes-Sample-CRO-Report.pdf" target="_blank" rel="noreferrer" aria-label="Open the sample CRO report PDF">
              <img src="./assets/sample-cro-report-p1.webp" alt="First page of the sample CRO report: delivery numbers, a seven-step process diagram and charts of a mobile cart-to-checkout drop." width={900} height={1165} loading="lazy" decoding="async" />
            </a>
            <div className="woocommerce-catalog-copy">
              <span className="project-eyebrow">CRO · A/B testing · Shopify · Reporting</span>
              <h3 id="sample-report-title">Sample CRO report, from diagnosis to A/B test decision.</h3>
              <p>A four-page report showing how I diagnose, fix, test and report conversion work for a multi-region DTC fitness brand on Shopify. The brand is anonymized.</p>
              <div className="woocommerce-catalog-workstreams" aria-label="Report contents">
                <div className="woocommerce-catalog-workstream">
                  <span>01 · Process and diagnosis</span>
                  <p>A seven-step process, then a real mobile cart-to-checkout investigation with funnel and device charts, the friction found and the fixes shipped.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>02 · Released fixes</span>
                  <p>Six purchase-path changes, each with problem, cause and verified result: a double add-to-cart, outlet checkout, financing, cart reviews, a Shopify Function trial offer and a hidden paid item.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>03 · A/B test reports</span>
                  <p>Two test write-ups with hypothesis, design, confidence intervals, segment results, guardrails and a ship decision, plus sample-size planning and fix-or-test prioritization.</p>
                </div>
              </div>
              <ul className="sample-report-pages" aria-label="Report pages">
                {[1, 2, 3, 4].map((page) => (
                  <li key={page}>
                    <a href={`./assets/Nico-Cartin-Reyes-Sample-CRO-Report.pdf#page=${page}`} target="_blank" rel="noreferrer" aria-label={`Open page ${page} of the sample CRO report`}>
                      <img src={`./assets/sample-cro-report-p${page}.webp`} alt="" width={900} height={1165} loading="lazy" decoding="async" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="cro-note">Pages 1 and 2 describe real, released work. The A/B test pages use illustrative data to show the reporting format and are labeled as such.</p>
              <div className="woocommerce-filter-links">
                <a className="button button-primary sample-report-download" href="./assets/Nico-Cartin-Reyes-Sample-CRO-Report.pdf" download="Nico-Cartin-Reyes-Sample-CRO-Report.pdf">Download the PDF <ArrowDown size={16} /></a>
                <a className="text-link" href="./assets/Nico-Cartin-Reyes-Sample-CRO-Report.pdf" target="_blank" rel="noreferrer">View in browser <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="woocommerce-section payments-section" id="payments">
        <div className="section-shell">
          <div className="woocommerce-heading-row">
            <SectionHeading
              eyebrow="Echelon · Payments and checkout"
              title="Payments, financing and checkout integrations."
              text="HSA/FSA checkout, consumer financing providers, native installment handoffs, and checkout shipping rules across the US, Canada, UK and Primal storefronts. Each release was tested on real carts without placing orders or submitting applications."
            />
          </div>
          <div className="capability-grid">
            <article className="capability-card">
              <ShieldCheck size={23} strokeWidth={1.8} />
              <h3>HSA/FSA checkout</h3>
              <p>Maintain Truemed HSA/FSA checkout on the US store, including its checkout method and HSA pages, and corrected the page content to use estimated savings of about 30% with the tax-savings caveats intact. Compared Truemed with Redo, which presents HSA/FSA inside the merchant checkout, and installed Redo on the storefront.</p>
            </article>
            <article className="capability-card">
              <Layers3 size={23} strokeWidth={1.8} />
              <h3>Financing providers</h3>
              <p>Worked with ChargeAfter, Bread Pay, Katapult, Newpay, Affirm and Shop Pay Installments. Built the Primal ChargeAfter display in an unpublished theme, added provider recognition on US product pages, restored the official Newpay branding in the UK, and recorded Newpay as visible in checkout for 18 of 20 main equipment models.</p>
            </article>
            <article className="capability-card">
              <Workflow size={23} strokeWidth={1.8} />
              <h3>Installment handoffs</h3>
              <p>On US and Canada membership product pages, Shop Pay Installments opened with the equipment only. The page now adds its own membership first, then hands off through the cart with installments preselected. Two small files per store, read back byte for byte, with equipment-only pages left on the native path.</p>
            </article>
            <article className="capability-card">
              <Code2 size={23} strokeWidth={1.8} />
              <h3>Checkout logic</h3>
              <p>Built Rust/WASM Shopify Functions for membership free shipping and first-month-free discounts, with an App Home control panel and fail-closed behavior. Tested a 12-case checkout matrix before release, and verified UK membership free shipping on the live product page and cart.</p>
            </article>
            <article className="capability-card">
              <Database size={23} strokeWidth={1.8} />
              <h3>Shipping rates at checkout</h3>
              <p>Restored checkout rates for outlet and open-box equipment with narrow, reversible shipping-app rules, retested neighbouring carts, and documented the rollback. Researched negotiated freight checkout for Primal and audited its tax-inclusive pricing setup.</p>
            </article>
            <article className="capability-card">
              <Check size={23} strokeWidth={1.8} />
              <h3>Guardrails</h3>
              <p>Provider branding preserved, no unverified APR or 0% promises, authentic product ratings only, and an approved scope for every live release. No customer payment data, applications or orders were used in testing.</p>
            </article>
          </div>
          <div className="woocommerce-filter-links">
            <a className="text-link" href="#native-financing">Native financing across three stores <ArrowRight size={15} /></a>
            <a className="text-link" href="#echelon-cart-confidence">Financing and reviews in the cart <ArrowRight size={15} /></a>
            <a className="text-link" href="#financing-page">Rebuilt financing page <ArrowRight size={15} /></a>
            <a className="text-link" href="https://github.com/NikoCartin/shopify-membership-shipping-discount-starter" target="_blank" rel="noreferrer">Membership shipping starter <ArrowUpRight size={15} /></a>
          </div>
          <p className="cro-note">No conversion or revenue uplift is claimed. Provider availability and eligibility remain the providers' decisions.</p>
        </div>
      </section>

      <section className="shopify-cases-section" id="shopify-work">
        <div className="section-shell">
          <div className="shopify-cases-intro">
            <SectionHeading
              eyebrow="Shopify work · Problem / Solution / Impact"
              title="The work behind the storefronts."
              text="A closer look at the product, frontend, backend, infrastructure, and growth projects delivered across Echelon and Primal."
            />
            <div className="case-count"><b>{echelonCommerceCases.length + primalCommerceCases.length}</b><span>selected initiatives</span></div>
          </div>

          <div className="featured-app">
            <div className="featured-app-mark"><Code2 size={23} /></div>
            <div className="featured-app-copy">
              <span>Featured custom app</span>
              <h3>Shopify Membership Shipping Discount Starter</h3>
              <p>A reusable extension-only app architecture with a Rust/WASM delivery discount Function, App Home configurator, Direct API Access, automatic discount configuration, explicit exclusions, safe failure, tests, and CI.</p>
              <div className="tag-list"><Tag>Rust/WASM</Tag><Tag>Shopify Functions</Tag><Tag>App Home</Tag><Tag>Direct API Access</Tag><Tag>CI</Tag></div>
            </div>
            <a className="featured-app-link" href="https://github.com/NikoCartin/shopify-membership-shipping-discount-starter" target="_blank" rel="noreferrer">View repository <ArrowUpRight size={17} /></a>
          </div>
          <div className="featured-app">
            <div className="featured-app-mark"><ShieldCheck size={23} /></div>
            <div className="featured-app-copy">
              <span>Featured custom program</span>
              <h3>Echelon Partners Program</h3>
              <p>A custom partner-verification experience that combines Shopify Customer Accounts, OAuth 2.0 with PKCE, corporate-domain eligibility, MySQL benefit state, App Proxy security, and single-use 15% discount issuance.</p>
              <div className="tag-list"><Tag>Node.js</Tag><Tag>Customer Account API</Tag><Tag>OAuth 2.0 + PKCE</Tag><Tag>MySQL</Tag><Tag>Admin GraphQL</Tag></div>
            </div>
            <a className="featured-app-link" href="https://echelonfit.com/pages/partners" target="_blank" rel="noreferrer">See live experience <ArrowUpRight size={17} /></a>
          </div>
          <div className="featured-app" id="freight-quote-app">
            <div className="featured-app-mark"><Workflow size={23} /></div>
            <div className="featured-app-copy">
              <span>Custom app creation</span>
              <h3>Echelon Freight Quote</h3>
              <p>A full-stack quoting tool for sales teams. It searches Shopify products by SKU, plans shipments across two warehouses, chooses parcel or LTL by weight, compares live ShipDuo carrier rates and creates draft orders, with a confirmation-gated booking flow. The public repository is a sanitized, store-neutral starter version.</p>
              <div className="tag-list"><Tag>Python</Tag><Tag>FastAPI</Tag><Tag>Admin GraphQL</Tag><Tag>ShipDuo API</Tag><Tag>Responsive UI</Tag></div>
            </div>
            <a className="featured-app-link" href="https://github.com/NikoCartin/shopify-shipduo-freight-quote" target="_blank" rel="noreferrer">View public repository <ArrowUpRight size={17} /></a>
          </div>
          <div className="featured-app">
            <div className="featured-app-mark"><Layers3 size={23} /></div>
            <div className="featured-app-copy">
              <span>Open-source starter</span>
              <h3>Domain-Verified Partner Benefits Starter</h3>
              <p>Generalized the partner-verification architecture into a reusable Shopify starter for employee, alumni, membership, and B2B programs. It includes Customer Account API authentication, OAuth 2.0 with PKCE, exact domain eligibility, MySQL persistence, encrypted token storage, App Proxy security, and one-time discount issuance.</p>
              <div className="tag-list"><Tag>Node.js</Tag><Tag>Shopify Liquid</Tag><Tag>OAuth 2.0 + PKCE</Tag><Tag>MySQL</Tag><Tag>Security tests</Tag></div>
            </div>
            <a className="featured-app-link" href="https://github.com/NikoCartin/shopify-domain-verified-partner-benefits-starter" target="_blank" rel="noreferrer">View public repository <ArrowUpRight size={17} /></a>
          </div>
          <div className="featured-app">
            <div className="featured-app-mark"><Code2 size={23} /></div>
            <div className="featured-app-copy">
              <span>Open-source starter</span>
              <h3>First Month Free Discount Function Starter</h3>
              <p>A store-neutral Shopify Functions starter for membership first-month-free product discounts. It demonstrates a Rust/WASM Product Discount Function, dynamic eligibility through product metafields, discount-owned JSON configuration, fail-closed matching, and unit tests.</p>
              <div className="tag-list"><Tag>Rust/WASM</Tag><Tag>Shopify Functions</Tag><Tag>GraphQL</Tag><Tag>Dynamic eligibility</Tag><Tag>Unit tests</Tag></div>
            </div>
            <a className="featured-app-link" href="https://github.com/NikoCartin/shopify-first-month-free" target="_blank" rel="noreferrer">View public repository <ArrowUpRight size={17} /></a>
          </div>
          <div className="featured-app">
            <div className="featured-app-mark"><Globe2 size={23} /></div>
            <div className="featured-app-copy">
              <span>Open-source starter</span>
              <h3>Shopify Geo Store Suggestion</h3>
              <p>A store-neutral, MIT-licensed replacement for IP auto-redirect scripts. It uses Shopify's own country detection, suggests the regional store in an accessible dialog, deep-links only to pages that exist, and stores the visitor's choice according to cookie consent.</p>
              <div className="tag-list"><Tag>Shopify Liquid</Tag><Tag>JavaScript</Tag><Tag>Customer Privacy API</Tag><Tag>WCAG 2.2</Tag><Tag>Open source</Tag></div>
            </div>
            <a className="featured-app-link" href="https://github.com/NikoCartin/shopify-geo-store-suggestion" target="_blank" rel="noreferrer">View public repository <ArrowUpRight size={17} /></a>
          </div>
          <div className="featured-app" id="seo">
            <div className="featured-app-mark"><Search size={23} /></div>
            <div className="featured-app-copy">
              <span>Featured technical SEO work</span>
              <h3>Echelon Fit US SEO improvements</h3>
              <p>Audited metadata, social markup, Product JSON-LD, semantic H1 coverage, and product-card rendering. Delivered a narrow five-file Liquid release through duplicate-theme QA, controlled production deployment, pull-back verification, a site-wide crawl, and mobile Lighthouse benchmarking.</p>
              <div className="tag-list"><Tag>Technical SEO</Tag><Tag>Shopify Liquid</Tag><Tag>JSON-LD</Tag><Tag>Core Web Vitals</Tag><Tag>Lighthouse</Tag><Tag>Release engineering</Tag></div>
            </div>
            <a className="featured-app-link" href="https://github.com/NikoCartin/echelon-sops/blob/main/SEO-CASE-STUDY-echelon-fit-us-2026-10.md" target="_blank" rel="noreferrer">Read public case study <ArrowUpRight size={17} /></a>
          </div>
          <div className="featured-app">
            <div className="featured-app-mark"><Workflow size={23} /></div>
            <div className="featured-app-copy">
              <span>Shopify Flow · Sales-channel control</span>
              <h3>Inventory-aware Amazon channel automation</h3>
              <p>A scheduled workflow finds inventory-state-tagged products and removes them from a selected marketplace channel without changing Online Store publication or product data.</p>
              <div className="tag-list"><Tag>Shopify Flow</Tag><Tag>Sales channels</Tag><Tag>Inventory operations</Tag><Tag>Advanced query</Tag><Tag>Release controls</Tag></div>
            </div>
            <a className="featured-app-link" href="https://github.com/NikoCartin/echelon-sops/blob/main/SOP-018-scheduled-sales-channel-publication-flow.md" target="_blank" rel="noreferrer">Read public SOP <ArrowUpRight size={17} /></a>
          </div>

          <div className="case-group">
            <div className="case-group-heading"><span>01 / Echelon</span><h3>Commerce, infrastructure, and customer experience across regional storefronts.</h3></div>
            <div className="case-study-grid">
              {echelonCommerceCases.map((project) => (
                <article className="case-study-card" key={project.title} id={project.id}>
                  <a className={project.imagePresentation === "contain" ? "case-study-media case-study-media-snapshot" : "case-study-media"} href={project.liveUrl ?? project.link} target="_blank" rel="noreferrer" aria-label={`${project.title} (opens in a new tab)`}><img src={project.image} alt="" loading="lazy" decoding="async" /><span><ArrowUpRight size={17} /></span></a>
                  <div className="case-study-body">
                    <span className="case-study-area">{project.area}</span>
                    <h4>{project.title}</h4>
                    <div className="tag-list">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                    <dl className="case-facts">
                      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                      <div><dt>Solution</dt><dd>{project.solution}</dd></div>
                      <div><dt>Impact</dt><dd>{project.impact}</dd></div>
                    </dl>
                    <div className="case-study-links">
                      <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.link.includes("github.com") ? "View technical case" : "See storefront"} <ArrowUpRight size={15} /></a>
                      {project.liveUrl ? <a className="text-link case-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">Visit live platform <ArrowUpRight size={15} /></a> : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="case-group case-group-primal">
            <div className="case-group-heading"><span>02 / Primal Strength</span><h3>Product templates, content systems, lead capture, and conversion paths.</h3></div>
            <div className="case-study-grid">
              {primalCommerceCases.map((project) => (
                <article className="case-study-card" key={project.title}>
                  <a className="case-study-media" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.title} (opens in a new tab)`}><img src={project.image} alt="" loading="lazy" decoding="async" /><span><ArrowUpRight size={17} /></span></a>
                  <div className="case-study-body">
                    <span className="case-study-area">{project.area}</span>
                    <h4>{project.title}</h4>
                    <div className="tag-list">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                    <dl className="case-facts">
                      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                      <div><dt>Solution</dt><dd>{project.solution}</dd></div>
                      <div><dt>Impact</dt><dd>{project.impact}</dd></div>
                    </dl>
                    <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.link.includes("github.com") ? "View related code" : "See storefront"} <ArrowUpRight size={15} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="build-notes section-shell">
        <div className="notes-panel">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" />Working method</span>
            <h2>Ship narrowly.<br />Validate broadly.</h2>
          </div>
          <div className="notes-copy">
            <p>For production Shopify work, I use controlled file scopes, fresh baselines, targeted deployment, pull-back validation, customer-safe tests, and documented rollback paths.</p>
            <a className="text-link" href="https://github.com/NikoCartin/shopify-dynamic-pdp-playbook" target="_blank" rel="noreferrer">Explore the dynamic PDP playbook <ArrowUpRight size={16} /></a>
          </div>
          <div className="steps" aria-label="Deployment workflow">
            <span><b>01</b> Map the source of truth</span>
            <span><b>02</b> Build the smallest safe change</span>
            <span><b>03</b> Validate on a controlled path</span>
            <span><b>04</b> Release, verify, document</span>
          </div>
        </div>
      </section>

      <section className="email-section" id="email">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Email marketing & lifecycle"
            title="Email is not a send button. It is a product surface."
            text="I combine campaign strategy, copy, design, platform configuration, responsive implementation, and performance review to create email experiences that feel connected to the storefront."
          />
          <div className="email-feature-grid">
            <article className="campaign-card">
              <div className="campaign-card-top">
                <div><span className="campaign-mini-label">Campaign performance</span><h3>Mid-Year Promo</h3></div>
                <span className="campaign-status"><Check size={13} /> Sent</span>
              </div>
              <div className="metric-grid">
                <div><b>40%</b><span>Open rate</span></div>
                <div><b>4.29%</b><span>Click rate</span></div>
                <div><b>10.71%</b><span>CTOR</span></div>
                <div><b>0%</b><span>Unsubscribe</span></div>
              </div>
              <div className="campaign-proof">
                <a className="image-link" href="https://hablemosdemma.com/" target="_blank" rel="noreferrer" aria-label="Visit Hablemos de MMA">
                  <img src="./assets/hmma-midyear-campaign-metrics.png" alt="Performance dashboard for the Hablemos de MMA Mid-Year Promo email campaign." loading="lazy" decoding="async" />
                </a>
              </div>
              <p className="campaign-caption">Hablemos de MMA · 70 recipients · July 2026. The performance snapshot also recorded a 5.7% bounce rate, a useful signal for list hygiene and deliverability review.</p>
            </article>
            <aside className="email-system-card">
              <div className="email-icon"><Send size={24} /></div>
              <h3>Lifecycle work across campaign and commerce touchpoints.</h3>
              <ul>
                {emailSystems.map((item) => <li key={item}><Check size={16} />{item}</li>)}
              </ul>
              <div className="email-system-footer">
                <span>Tools in the mix</span>
                <div><Tag>Shopify</Tag><Tag>Klaviyo</Tag><Tag>MailerLite</Tag><Tag>HTML</Tag></div>
              </div>
            </aside>
          </div>
          <div className="email-workbench">
            <div className="email-design-case">
              <div className="email-case-copy">
                <span className="campaign-mini-label">Email design example</span>
                <h3>Promotional storytelling designed for the inbox.</h3>
                <p>A loyalty-focused Hablemos de MMA campaign with a clear offer, readable product imagery, a promotional code, and one direct purchase CTA. The layout was built to stay focused on a narrow mobile screen.</p>
                <div className="case-detail-list">
                  <span><Check size={15} />Offer hierarchy</span>
                  <span><Check size={15} />Product-forward creative</span>
                  <span><Check size={15} />Mobile-first composition</span>
                </div>
              </div>
              <div className="email-phone-preview"><a className="image-link" href="https://hablemosdemma.com/" target="_blank" rel="noreferrer" aria-label="Visit Hablemos de MMA"><img src="./assets/hmma-midyear-email-design.png" alt="Mid-year promotional email designed for Hablemos de MMA customers." loading="lazy" decoding="async" /></a></div>
            </div>
            <div className="campaign-history-case">
              <span className="campaign-mini-label">Campaign portfolio</span>
              <h3>A repeatable campaign practice, with measurable learnings.</h3>
              <p>The campaign library includes welcome, promotion, loyalty, and seasonal Black November sends. Results are reviewed across open rate, click rate, CTOR, recipients, and list quality to guide the next iteration.</p>
              <a className="image-link" href="https://hablemosdemma.com/" target="_blank" rel="noreferrer" aria-label="Visit Hablemos de MMA"><img src="./assets/hmma-campaign-history.png" alt="Hablemos de MMA campaign history showing performance metrics across promotional, welcome, and seasonal emails." loading="lazy" decoding="async" /></a>
            </div>
          </div>
          <div className="email-proof-row">
            <article>
              <span>Shopify transactional email</span>
              <h4>Clear post-purchase communication for real fulfillment paths.</h4>
              <p>Updated a regional Shopify order-confirmation experience to align dispatch guidance, carrier expectations, support routes, and purchase context.</p>
              <a className="proof-link" href="https://github.com/NikoCartin/primal-strength-us-shopify/blob/main/templates/order-confirmation-email.html" target="_blank" rel="noreferrer">See the public code record <ArrowUpRight size={14} /></a>
            </article>
            <article>
              <span>On-site capture</span>
              <h4>Newsletter forms that belong to the conversion path.</h4>
              <p>Implemented approved Klaviyo footer capture and kept form behavior aligned with site templates and customer acquisition flows.</p>
            </article>
            <article>
              <span>Campaign craft</span>
              <h4>Design, code, and performance in the same workflow.</h4>
              <p>Created promotional email experiences for product launches, seasonal offers, and loyalty activation with clear CTA hierarchy and mobile-aware layouts.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="archive-section" id="archive">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Earlier work"
            title="The foundation is broader than Shopify."
            text="Before leading Shopify storefront work, I built websites, e-commerce systems, landing pages, inventory tools, and UX improvements across multiple stacks. These projects show the range behind the current practice."
          />
          <div className="archive-grid">
            {earlierProjects.map((project) => (
              <article className="archive-card" key={project.title}>
                <a className="archive-media" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.title} (opens in a new tab)`}><img src={project.image} alt="" loading="lazy" decoding="async" /><span><ArrowUpRight size={17} /></span></a>
                <div className="archive-copy">
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <a className="text-link" href={project.link} target="_blank" rel="noreferrer">View project record <ArrowUpRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
          <div className="ux-case-strip">
            <a className="image-link" href="https://www.3m.com/" target="_blank" rel="noreferrer" aria-label="Visit 3M.com"><img src="./assets/three-m-ux.png" alt="3M Annual Report page redesign example from a UX design portfolio case." loading="lazy" decoding="async" /></a>
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" />3M UX design stretch assignment</span>
              <h3>Design-system thinking for complex, content-heavy experiences.</h3>
              <p>Contributed to key 3M.com page redesign work using the Modular Design System, Figma research and prototypes, accessibility considerations, documentation, and validation with the global UX team.</p>
              <a className="text-link" href="https://www.3m.com/" target="_blank" rel="noreferrer">Visit 3M.com <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="woocommerce-section" id="woocommerce">
        <div className="section-shell">
          <div className="woocommerce-heading-row">
            <SectionHeading
              eyebrow="NossoCR · WordPress &amp; WooCommerce"
              title="WordPress development meets campaign design."
              text="As Lead Developer, I design, build, and manage the NossoCR storefront for a Costa Rican multi-brand fashion retailer. The work connects Elementor, custom PHP and CSS, WooCommerce product discovery, campaign design, and customer acquisition paths."
            />
            <a className="text-link" href="https://nossocr.com/" target="_blank" rel="noreferrer">Visit NossoCR <ArrowUpRight size={16} /></a>
          </div>
          <div className="woocommerce-feature">
            <a className="woocommerce-feature-media image-link" href="https://nossocr.com/" target="_blank" rel="noreferrer" aria-label="Visit NossoCR"><img src="./assets/nosso-storefront.png" alt="NossoCR WordPress and WooCommerce storefront homepage." loading="lazy" decoding="async" /></a>
            <div className="woocommerce-feature-copy">
              <span className="project-eyebrow">NossoCR · WordPress &amp; WooCommerce</span>
              <h3>Product discovery, promotions, and direct customer contact in one storefront.</h3>
              <p>Built the customer-facing experience from scratch with Elementor, WordPress theme selection and customization, and custom PHP, HTML, and CSS. Connected product catalogs, promotional content, WhatsApp commerce, search visibility, and visual merchandising.</p>
              <div className="woocommerce-facts">
                <div><span>Platform</span><b>WordPress · WooCommerce · Elementor</b></div>
                <div><span>Growth</span><b>SEO · Promotions · Social content</b></div>
                <div><span>Commerce</span><b>Catalogs · Merchandising · WhatsApp</b></div>
              </div>
              <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress" target="_blank" rel="noreferrer">View public case study <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <article className="woocommerce-filter-case nosso-melissa-case" id="nosso-melissa-homepage" aria-labelledby="nosso-melissa-title">
            <div className="woocommerce-filter-intro">
              <div className="woocommerce-filter-gallery" role="group" aria-label="Melissa collection homepage screenshots" data-active-preview={melissaPreviewMode}>
                <div className="woocommerce-filter-preview-controls" role="group" aria-label="Choose a Melissa homepage preview">
                  <button type="button" aria-pressed={melissaPreviewMode === "mobile"} onClick={() => setMelissaPreviewMode("mobile")}>Mobile view</button>
                  <button type="button" aria-pressed={melissaPreviewMode === "desktop"} onClick={() => setMelissaPreviewMode("desktop")}>Desktop view</button>
                  <button type="button" aria-pressed={melissaPreviewMode === "tablet"} onClick={() => setMelissaPreviewMode("tablet")}>Tablet view</button>
                </div>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--desktop">
                  <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the desktop Melissa collection preview">
                    <img src="./assets/nosso-melissa-collection-desktop.webp" width="1440" height="900" alt="Nosso homepage with a pale pink Melissa collection hero, plum and fuchsia Poppins typography, three staggered pastel product circles, and a collection CTA." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Desktop: collection-led storytelling with a direct shopping path. December 2026.</figcaption>
                </figure>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--mobile">
                  <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the mobile Melissa collection preview">
                    <img src="./assets/nosso-melissa-collection-mobile.webp" width="390" height="844" alt="Mobile Melissa hero with the collection headline, three pastel product circles and a prominent Ver la colección button arranged below the Nosso navigation." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Mobile: readable copy, product imagery and a clear collection CTA.</figcaption>
                </figure>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--tablet">
                  <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the tablet Melissa collection preview">
                    <img src="./assets/nosso-melissa-collection-tablet.webp" width="768" height="1024" alt="Portrait tablet version of the Melissa collection hero with responsive typography, three circular product images and the collection button." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Tablet: adjusted spacing and stagger without squeezing the products.</figcaption>
                </figure>
              </div>
              <div className="woocommerce-catalog-copy">
                <span className="project-eyebrow">Latest Nosso work · Lead Developer · Visual design</span>
                <h3 id="nosso-melissa-title">A collection-first homepage, from design to responsive code.</h3>
                <p>I brought the Melissa collection concept into production with a responsive Elementor hero. Pastel product circles, Poppins typography and a direct collection CTA introduce the range, while Royal Plus has its own promotional section below the newest products.</p>
                <div className="tag-list"><Tag>Elementor</Tag><Tag>HTML / CSS</Tag><Tag>CSS Grid</Tag><Tag>Visual design</Tag><Tag>Responsive QA</Tag></div>
                <div className="woocommerce-filter-links">
                  <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/melissa-collection-homepage.md" target="_blank" rel="noreferrer">Read the design &amp; development case <ArrowUpRight size={15} /></a>
                  <a className="text-link" href="https://nossocr.com/" target="_blank" rel="noreferrer">Explore the live storefront <ArrowUpRight size={15} /></a>
                </div>
              </div>
            </div>
            <dl className="woocommerce-catalog-workstreams woocommerce-filter-facts">
              <div className="woocommerce-catalog-workstream">
                <dt>Visual hierarchy</dt>
                <dd>A pink canvas, plum and fuchsia type, and staggered lilac, mint and pink circles give the collection a distinct identity. The layout preserves the original product photography and adapts the supplied desktop and mobile concepts.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Front-end implementation</dt>
                <dd>Scoped HTML and CSS Grid inside the existing Elementor page, with portrait-tablet and compact-landscape adjustments. Semantic headings, useful image descriptions and a real collection link, without a JavaScript-dependent hero or a storefront rebuild.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Release verification</dt>
                <dd>The collection hero passed checks at 10 viewport sizes in both Chromium and WebKit. The lower promotion passed nine sizes per engine. Mobile CTA navigation was tested for both, with visual review on phone, tablet and desktop.</dd>
              </div>
            </dl>
            <div className="nosso-secondary-showcase">
              <div>
                <span className="project-eyebrow">Homepage merchandising</span>
                <h4>A separate space for product promotions.</h4>
                <p>Royal Plus sits after the newest-product grid, with its own image and product CTA. The collection stays the lead story. Campaign snapshot, December 2026.</p>
              </div>
              <figure>
                <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the Royal Plus promotional section preview">
                  <img src="./assets/nosso-royal-plus-section.webp" width="1440" height="481" alt="Separate Royal Plus promotional section with chocolate and cream typography, a product CTA on the left and original shoe photography on the right." loading="lazy" decoding="async" />
                </a>
                <figcaption>Secondary homepage promotion, not the collection hero.</figcaption>
              </figure>
            </div>
          </article>
          <article className="woocommerce-filter-case nosso-hero-case" id="nosso-royal-plus-hero" aria-labelledby="nosso-hero-title">
            <div className="woocommerce-filter-intro">
              <div className="woocommerce-filter-gallery" role="group" aria-label="Desktop and mobile Royal Plus campaign screenshots" data-active-preview={heroPreviewMode}>
                <div className="woocommerce-filter-preview-controls" role="group" aria-label="Choose a Royal Plus hero preview">
                  <button type="button" aria-pressed={heroPreviewMode === "mobile"} onClick={() => setHeroPreviewMode("mobile")}>Mobile view</button>
                  <button type="button" aria-pressed={heroPreviewMode === "desktop"} onClick={() => setHeroPreviewMode("desktop")}>Desktop view</button>
                </div>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--desktop">
                  <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the desktop Royal Plus hero preview">
                    <img src="./assets/nosso-royal-plus-desktop.webp" width="1311" height="603" alt="Royal Plus desktop campaign hero with cream and coral typography on chocolate brown, a direct product CTA on the left, and edge-to-edge product photography on the right." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Desktop: split composition with a product-focused CTA. Published December 2026.</figcaption>
                </figure>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--mobile">
                  <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the mobile Royal Plus hero preview">
                    <img src="./assets/nosso-royal-plus-mobile.webp" width="390" height="844" alt="Royal Plus mobile campaign hero with both shoes fully visible above centered promotional copy and the Comprar Royal Plus button, all within the first screen." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Mobile: photography, centered copy, and CTA in one view. Published December 2026.</figcaption>
                </figure>
              </div>
              <div className="woocommerce-catalog-copy">
                <span className="project-eyebrow">Earlier campaign hero · December 2026 snapshot</span>
                <h3 id="nosso-hero-title">Royal Plus, from campaign design to responsive code.</h3>
                <p>I designed and developed the Royal Plus homepage hero, bringing campaign art direction and front-end implementation into one focused, product-led experience. The layout adapts from a horizontal desktop composition to photography above centered copy on mobile.</p>
                <div className="tag-list"><Tag>Elementor</Tag><Tag>HTML / CSS</Tag><Tag>Art direction</Tag><Tag>Responsive UX</Tag><Tag>Browser QA</Tag></div>
                <div className="woocommerce-filter-links">
                  <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/royal-plus-responsive-hero.md" target="_blank" rel="noreferrer">Read the design &amp; development case <ArrowUpRight size={15} /></a>
                  <a className="text-link" href="https://nossocr.com/" target="_blank" rel="noreferrer">Explore the live storefront <ArrowUpRight size={15} /></a>
                </div>
              </div>
            </div>
            <dl className="woocommerce-catalog-workstreams woocommerce-filter-facts">
              <div className="woocommerce-catalog-workstream">
                <dt>Design direction</dt>
                <dd>Edge-to-edge original photography, Poppins typography, and a chocolate, cream, and coral palette. Clear promotional hierarchy without decorative frames, with refined mobile framing that keeps both shoes complete.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Front-end development</dt>
                <dd>Scoped HTML and CSS inside the existing Elementor hero, with viewport-aware sizing, orientation-specific layouts, an SVG arrow, and a direct Royal Plus product CTA. No storefront rebuild.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Responsive verification</dt>
                <dd>The final mobile-framing release passed WebKit checks at 11 viewport sizes across phone, tablet, and desktop: image loaded, no photo-copy overlap, and CTA visible within the first screen. Browser-based QA, not a conversion-lift claim.</dd>
              </div>
            </dl>
          </article>
          <article className="woocommerce-filter-case" id="nosso-collection-filters" aria-labelledby="woocommerce-filter-title">
            <div className="woocommerce-filter-intro">
              <div className="woocommerce-filter-gallery" role="group" aria-label="Desktop and mobile collection filter screenshots" data-active-preview={filterPreviewMode}>
                <div className="woocommerce-filter-preview-controls" role="group" aria-label="Choose a collection filter preview">
                  <button type="button" aria-pressed={filterPreviewMode === "mobile"} onClick={() => setFilterPreviewMode("mobile")}>Mobile view</button>
                  <button type="button" aria-pressed={filterPreviewMode === "desktop"} onClick={() => setFilterPreviewMode("desktop")}>Desktop view</button>
                </div>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--desktop">
                  <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the desktop collection filter preview">
                    <img src="./assets/nosso-collection-filters.webp" alt="Desktop NossoCR collection page showing contextual Color and Talla filters in a left sidebar beside the product grid." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Desktop: contextual filters in the collection sidebar.</figcaption>
                </figure>
                <figure className="woocommerce-filter-proof woocommerce-filter-proof--mobile">
                  <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the mobile filter drawer preview">
                    <img src="./assets/nosso-mobile-filter-drawer.webp" alt="Mobile NossoCR collection filter bottom sheet with Color and Talla options, a close control, Clear link, and View results button." loading="lazy" decoding="async" />
                  </a>
                  <figcaption>Mobile: a filter drawer with clear and apply actions.</figcaption>
                </figure>
              </div>
              <div className="woocommerce-catalog-copy">
                <span className="project-eyebrow">Lead Developer · WordPress engineering · Responsive UX</span>
                <h3 id="woocommerce-filter-title">Responsive collection filters for WooCommerce.</h3>
                <p>Extended the WooCommerce archive with targeted PHP hooks and responsive CSS, connecting Color and Size filters to the collection a shopper is viewing. The experience adapts from a desktop sidebar to a mobile and tablet filter drawer.</p>
                <div className="tag-list"><Tag>WordPress</Tag><Tag>WooCommerce</Tag><Tag>Elementor Pro</Tag><Tag>PHP hooks</Tag><Tag>CSS Grid</Tag><Tag>YITH AJAX</Tag><Tag>Release QA</Tag></div>
                <div className="woocommerce-filter-links">
                  <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/collection-filter-sidebar.md" target="_blank" rel="noreferrer">Read the engineering case <ArrowUpRight size={15} /></a>
                  <a className="text-link" href="https://nossocr.com/product-category/tienda-mujer/bottoms-mujer/" target="_blank" rel="noreferrer">Explore the live collection <ArrowUpRight size={15} /></a>
                </div>
              </div>
            </div>
            <dl className="woocommerce-catalog-workstreams woocommerce-filter-facts">
              <div className="woocommerce-catalog-workstream">
                <dt>Problem</dt>
                <dd>Shoppers needed focused color and size navigation without cluttering parent categories or losing a usable filtering experience on smaller screens.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Solution</dt>
                <dd>Scoped contextual checkbox filters to leaf categories and brand archives. Kept the sidebar above 1024 px and added a mobile and tablet bottom sheet at 1024 px and below, with backdrop and Escape dismissal, focus handling, scroll lock, clear and apply actions, and session state preserved through YITH AJAX updates.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Impact</dt>
                <dd>Deployed and verified 19 of 19 checks across canonical category and brand URLs at 390, 768, and 1280 px. Parent categories stayed hidden, brand archives remained eligible, and the Verde Musgo selection, AJAX refresh, apply, and clear worked as expected. No sales or conversion uplift is claimed.</dd>
              </div>
            </dl>
          </article>
          <article className="woocommerce-catalog-case" aria-labelledby="woocommerce-catalog-title">
            <div className="woocommerce-catalog-media">
              <img src="./assets/nosso-melissa-reels-en.webp" alt="Vertical Melissa collection campaign artwork designed for NossoCR Instagram Reels." loading="lazy" decoding="async" />
            </div>
            <div className="woocommerce-catalog-copy">
              <span className="project-eyebrow">NossoCR · WooCommerce · Catalog · SEO · Creative</span>
              <h3 id="woocommerce-catalog-title">Melissa catalog, SEO, and campaign update</h3>
              <p>Three connected workstreams to prepare a more accurate product catalog, search-ready copy, and campaign creative for NossoCR.</p>
              <div className="woocommerce-catalog-workstreams" aria-label="Bulk import, SEO update, and design work">
                <div className="woocommerce-catalog-workstream">
                  <span>01 · Bulk import</span>
                  <p>Audited 840 catalog rows and prepared WooCommerce CSV templates for 21 new products and updates to 22 existing ones. Used Python/pandas to validate variations, SKUs, prices, attributes, and image links; 117 relevant photos were linked. Final import status was not confirmed.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>02 · SEO update</span>
                  <p>Replaced generic long-description copy in the prepared update with 21 distinct Spanish short descriptions (55–72 words) and standardized titles. Used confirmed product facts, aligned each title with its copy, and script-validated all 21 pairs. The final import was not confirmed.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>03 · Design</span>
                  <p>Explored layouts with Gemini, then built the final Spanish and English 9:16 Reels designs in Python/Pillow with Poppins, original logos, and the product cutout. Kept the copy and benefits in Instagram safe zones; no generated logos or product imagery.</p>
                </div>
              </div>
              <div className="woocommerce-catalog-metrics" aria-label="Project results">
                <div><strong>840</strong><span>catalog rows analyzed</span></div>
                <div><strong>21</strong><span>new product records prepared</span></div>
                <div><strong>117</strong><span>photos linked</span></div>
                <div><strong>21</strong><span>SEO title and description pairs</span></div>
              </div>
              <div className="tag-list"><Tag>WooCommerce</Tag><Tag>WordPress</Tag><Tag>Python · pandas</Tag><Tag>Data validation</Tag><Tag>SEO</Tag><Tag>Design</Tag></div>
              <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/woocommerce-bulk-catalog-upload.md" target="_blank" rel="noreferrer">Read the catalog case study <ArrowUpRight size={15} /></a>
            </div>
          </article>
          <article className="woocommerce-catalog-case instagram-carousel-case" id="nosso-instagram-carousel" aria-labelledby="nosso-instagram-title">
            <div className="instagram-carousel-strip" role="group" aria-label="Five Instagram carousel slides, in swipe order">
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-instagram-carousel-1.webp?v=20261216" width="540" height="960" alt="Cover announcing the new Melissa collection at Nosso, with a model wearing red jelly mules and a swipe prompt." loading="lazy" decoding="async" />
                  <figcaption>1 · Cover</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-instagram-carousel-2.webp?v=20261216" width="540" height="960" alt="Color slide with a model wearing a translucent blue jelly sandal and a row of color swatches." loading="lazy" decoding="async" />
                  <figcaption>2 · Colors</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-instagram-carousel-3.webp?v=20261216" width="540" height="960" alt="Four model photos of different styles, each labeled with its original Melissa model name." loading="lazy" decoding="async" />
                  <figcaption>3 · Styles</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-instagram-carousel-4.webp?v=20261216" width="540" height="960" alt="Mini Melissa slide with three photos of children wearing the kids line." loading="lazy" decoding="async" />
                  <figcaption>4 · Mini line</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-instagram-carousel-5.webp?v=20261216" width="540" height="960" alt="Closing slide with a model photo, three buying benefits and the nossocr.com call to action." loading="lazy" decoding="async" />
                  <figcaption>5 · Buy online</figcaption>
                </figure>
            </div>
            <div className="woocommerce-catalog-copy">
              <span className="project-eyebrow">NossoCR · Design · Social marketing · Copywriting</span>
              <h3 id="nosso-instagram-title">Instagram carousel and launch caption for a new collection</h3>
              <p>A five-slide 9:16 carousel and a Spanish caption that announce a new Melissa collection at Nosso and push customers toward buying online. Creative direction by Nícolas Cartín Reyes, with Claude assisting layout and copy.</p>
              <div className="woocommerce-catalog-workstreams" aria-label="Design, copy and limits">
                <div className="woocommerce-catalog-workstream">
                  <span>01 · Design</span>
                  <p>Built the slides in the Nosso look: cream background, Poppins, one rose accent and rounded photo frames. Used model photography to show products worn, kept content inside Instagram safe zones, and used a Nosso-only header because Melissa Costa Rica is a separate project.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>02 · Hook and call to action</span>
                  <p>Wrote two Spanish caption variants in the brand's voseo tone. Hook example: "¿Cuál de estas va a ser tu próxima Melissa?" Call to action: "Comprá en nossocr.com (link en la bio)". Both end with a five-hashtag set, matching Instagram's per-post limit.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>03 · Scope and limits</span>
                  <p>Artwork and caption are prepared. Live publication and performance are not confirmed, and no reach, engagement or sales impact is claimed. Each slide was reviewed as a 1080 × 1920 export, not inside the Instagram app on a device. No prices, stock or unverified claims appear in the copy.</p>
                </div>
              </div>
              <div className="tag-list"><Tag>Instagram</Tag><Tag>Visual design</Tag><Tag>Copywriting</Tag><Tag>Social marketing</Tag><Tag>HTML / CSS</Tag></div>
              <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/instagram-carousel-campaign.md" target="_blank" rel="noreferrer">Read the carousel case study <ArrowUpRight size={15} /></a>
            </div>
          </article>
          <article className="woocommerce-catalog-case instagram-carousel-case" id="nosso-royal-story" aria-labelledby="nosso-royal-story-title">
            <div className="instagram-carousel-strip instagram-story-strip" role="group" aria-label="Six Instagram Story screens, in viewing order">
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-royal-story-1.webp?v=20261218b" width="540" height="960" alt="Story opening screen asking which style is yours, with three side views of the same loafer in brown, beige and black." loading="lazy" decoding="async" />
                  <figcaption>1 · Hook</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-royal-story-2.webp?v=20261218b" width="540" height="960" alt="Brown color screen with a full-outfit model photo and a close-up inset of the shoes." loading="lazy" decoding="async" />
                  <figcaption>2 · Brown</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-royal-story-3.webp?v=20261218b" width="540" height="960" alt="Beige color screen with a model photo of the shoes and a second inset." loading="lazy" decoding="async" />
                  <figcaption>3 · Beige</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-royal-story-4.webp?v=20261218b" width="540" height="960" alt="Black color screen with a seated model in a zebra-print outfit and a close-up inset." loading="lazy" decoding="async" />
                  <figcaption>4 · Black</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-royal-story-5.webp?v=20261218b" width="540" height="960" alt="Details screen on a dark brown background with three round product photos and a numbered list of four design details." loading="lazy" decoding="async" />
                  <figcaption>5 · Details</figcaption>
                </figure>
                <figure className="instagram-carousel-slide">
                  <img src="./assets/nosso-royal-story-6.webp?v=20261218b" width="540" height="960" alt="Closing screen with three color swatches, five size options and the nossocr.com call to action." loading="lazy" decoding="async" />
                  <figcaption>6 · Closing</figcaption>
                </figure>
            </div>
            <div className="woocommerce-catalog-copy">
              <span className="project-eyebrow">NossoCR · Lead Developer · Design · Social marketing · Copywriting</span>
              <h3 id="nosso-royal-story-title">Six Stories, one shoe, three colors.</h3>
              <p>A six-screen 9:16 Instagram Story that presents one Melissa model by letting people choose a color. I led the direction, supplied and approved the photography and reviewed every screen, with Claude assisting layout, Spanish copy and export.</p>
              <div className="woocommerce-catalog-workstreams" aria-label="Concept, build, decisions and limits">
                <div className="woocommerce-catalog-workstream">
                  <span>01 · Concept</span>
                  <p>One product in three colors only works as a story if it has an arc. I chose a hook that asks a question, one screen per color, a details screen and a closing call to action. The hook leaves room for an Instagram poll sticker, so viewers vote before they see the rest.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>02 · How the slides were built</span>
                  <p>Each screen is a 1080 × 1920 HTML and CSS layout in the Nosso palette of cream, brown and terracotta, set in Poppins and exported to PNG with Playwright. For the hook, the three side views were cropped to the measured outline of each shoe, so every color sits at the same size and position.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>03 · Photography decisions</span>
                  <p>I supplied the beige and black photos, and we checked each one against the product before using it. A loafer without fringe was a different model and was left out, and a 447 px group photo was too small for a full screen. A full-outfit photo plus a close-up inset now repeats on the brown, beige and black screens, so the shoe is always visible.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>04 · Copy</span>
                  <p>Short Spanish headlines in the brand voseo tone, written to the Melissa verbal guide: inviting verbs instead of sales prompts, and the product name kept to the small eyebrow lines instead of repeating it in every headline. No prices, promotions or unconfirmed claims, and no hashtags on the artwork. The closing line invites viewers to share the story.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>05 · Review and revisions</span>
                  <p>My first review found that the brown screen cropped the shoes out of the model photo, so it was rebuilt. Two headlines overlapped their photos and were shortened to fit, and I asked for a visible vote prompt on the hook. Each fix was re-rendered and checked before the next step.</p>
                </div>
                <div className="woocommerce-catalog-workstream">
                  <span>06 · Verification and limits</span>
                  <p>Every screen was reviewed as a 1080 × 1920 export and this section was checked at desktop and phone widths. The sequence was not posted or tested inside the Instagram app, and no reach, engagement or sales impact is claimed. Photography belongs to its owners and is shown for portfolio purposes only.</p>
                </div>
              </div>
              <div className="tag-list"><Tag>Instagram Stories</Tag><Tag>Visual design</Tag><Tag>Copywriting</Tag><Tag>Social marketing</Tag><Tag>HTML / CSS</Tag><Tag>Playwright</Tag></div>
              <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/instagram-carousel-campaign.md#royal-plus-color-story-instagram-stories" target="_blank" rel="noreferrer">Read the Stories case study <ArrowUpRight size={15} /></a>
            </div>
          </article>
          <article className="woocommerce-filter-case nosso-system-case" id="nosso-site-visual-system" aria-labelledby="nosso-system-title">
            <div className="woocommerce-catalog-copy">
              <span className="project-eyebrow">Latest Nosso work · Lead Developer · Visual design</span>
              <h3 id="nosso-system-title">One visual system across the whole storefront.</h3>
              <p>A dynamic product-page template for every product, a shared palette and type system across the header, footer, collections, cart, account and contact pages, and a homepage with clearer paths to buy. I led the direction and approved each step, with Claude assisting design, copy, code and verification.</p>
              <div className="tag-list"><Tag>WordPress</Tag><Tag>WooCommerce</Tag><Tag>Elementor</Tag><Tag>PHP / CSS</Tag><Tag>Visual design</Tag><Tag>Buyer journey</Tag></div>
              <div className="woocommerce-filter-links">
                <a className="text-link" href="https://github.com/NikoCartin/nossocr-wordpress/blob/main/case-studies/site-visual-system-and-product-page.md" target="_blank" rel="noreferrer">Read the design &amp; development case <ArrowUpRight size={15} /></a>
                <a className="text-link" href="https://nossocr.com/" target="_blank" rel="noreferrer">Explore the live storefront <ArrowUpRight size={15} /></a>
              </div>
            </div>
            <dl className="woocommerce-catalog-workstreams woocommerce-filter-facts">
              <div className="woocommerce-catalog-workstream">
                <dt>Product template</dt>
                <dd>Designed and approved as a mockup first, then built once as a dynamic template. A brown brand band adapts to products with zero, one or several extra photos, and its general copy uses only claims the store can verify.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Photo centering</dt>
                <dd>All 244 Melissa catalog photos were measured. Nine across six products were off-center, so the template now measures each photo once and corrects it. Every slide of the six products was re-measured on the live page.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Buyer journey</dt>
                <dd>A trust strip, category entry points, a family-story section, WhatsApp size help on every product page and a 30-day exchange and returns block that links to a full policy page. The family-story copy still awaits owner confirmation.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Policy pages</dt>
                <dd>Exchanges and returns, terms, FAQ and privacy pages built on a basic template, linked from a new footer help column and a checkout note. They are working drafts that await owner and legal review.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Category and brand heroes</dt>
                <dd>Every category and brand page now opens with its own hero: custom copy plus photos pulled automatically from in-stock products, with a safe fallback for any term without copy.</dd>
              </div>
              <div className="woocommerce-catalog-workstream">
                <dt>Verification and limits</dt>
                <dd>Checked with screenshots at 1440 and 390 px. Checkout was not exercised and no orders were created. No conversion or revenue impact was measured, and implementation code stays in the private maintenance repository.</dd>
              </div>
            </dl>
            <div className="nosso-secondary-showcase">
              <div>
                <span className="project-eyebrow">Product page</span>
                <h4>A consistent, centered product page.</h4>
                <p>Thumbnails, a rounded gallery, pill sizes and clear trust details. Price hidden in this snapshot.</p>
              </div>
              <figure>
                <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the product page preview">
                  <img src="./assets/nosso-pdp-top.webp" width="1200" height="833" alt="Nosso product page with a thumbnail column, a rounded main photo of a jelly mule centered in its frame, color swatches, round size options and a cream and chocolate palette." loading="lazy" decoding="async" />
                </a>
                <figcaption>Product page template, desktop, December 2026.</figcaption>
              </figure>
            </div>
            <div className="nosso-secondary-showcase">
              <div>
                <span className="project-eyebrow">Homepage</span>
                <h4>Clear ways into the catalog.</h4>
                <p>Four category tiles lead to Melissa, Women, Men and Kids. Snapshot of one section, December 2026.</p>
              </div>
              <figure>
                <a className="image-link" href="https://nossocr.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit NossoCR from the homepage category preview">
                  <img src="./assets/nosso-home-categories.webp" width="1200" height="577" alt="Homepage section titled Elegí por dónde empezar with four rounded photo tiles for Melissa, Mujer, Hombre and Niños." loading="lazy" decoding="async" />
                </a>
                <figcaption>Homepage category entry points.</figcaption>
              </figure>
            </div>
          </article>
        </div>
      </section>

      <section className="platform-section section-shell" id="systems">
        <div className="platform-header">
          <SectionHeading
            eyebrow="Systems I work in"
            title="The overlap is the advantage."
            text="I bring engineering depth to marketing and operational judgment to product decisions."
          />
          <div className="stack-callout"><Sparkles size={19} /><span>Commerce work that respects the customer, the team, and production.</span></div>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <article className="capability-card" key={title}>
              <Icon size={23} strokeWidth={1.8} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="toolbelt">
          <div><span className="toolbelt-label">Commerce</span><p>Shopify Plus · Shopify Functions · Liquid · App Extensions · Shopify CLI · Klaviyo · ChargeAfter · Formspree</p></div>
          <div><span className="toolbelt-label">Engineering</span><p>TypeScript · JavaScript · React · Rust/WASM · Python · Ruby · PHP/Laravel · REST · GraphQL · MySQL</p></div>
          <div><span className="toolbelt-label">Infrastructure &amp; quality</span><p>AWS · Linux/Ubuntu · Nginx · SSL/TLS · Certbot · Git · GitHub · QA · Deployment validation · Rollback</p></div>
        </div>
      </section>

      <section className="woocommerce-section hmma-case-section" id="hmma">
        <div className="section-shell">
          <div className="woocommerce-heading-row">
            <SectionHeading
              eyebrow="Beyond client systems · Founder project"
              title="Hablemos de MMA: a store, a newsroom and a community."
              text="A Spanish-language platform for the martial arts community in Costa Rica. It sells equipment, publishes fight news and interviews, and keeps the community connected through video, a gallery, WhatsApp and email. I run it end to end: catalog, content, design, campaigns and support. Alongside it I have built e-commerce, landing-page, inventory and frontend projects in WordPress, WooCommerce, PHP, Laravel, React and native JavaScript."
            />
          </div>
          <div className="hmma-shots">
            <figure><a className="image-link" href="https://hablemosdemma.com/" target="_blank" rel="noreferrer"><img src="./assets/hmma-site-home.webp" alt="Hablemos de MMA home page with the HMMA10 announcement bar, main navigation and the Tu comunidad de artes marciales en Costa Rica hero." loading="lazy" decoding="async" /></a><figcaption>Home · announcement bar, shop categories, language selector</figcaption></figure>
            <figure><a className="image-link" href="https://hablemosdemma.com/tienda-hmma" target="_blank" rel="noreferrer"><img src="./assets/hmma-site-store.webp" alt="Hablemos de MMA store page with a product search, sort menu and a grid of boxing gloves, head guards, pads and apparel priced in colones." loading="lazy" decoding="async" /></a><figcaption>Store · search, sorting, pre-order and new badges, paginated catalog</figcaption></figure>
            <figure><a className="image-link" href="https://hablemosdemma.com/blog-hmma" target="_blank" rel="noreferrer"><img src="./assets/hmma-site-blog.webp" alt="Hablemos de MMA blog with articles about TNX MMA events, a judo medal and a fighter contract statement, with categories, authors and reading time." loading="lazy" decoding="async" /></a><figcaption>Blog · event coverage and news with categories, authors and reading time</figcaption></figure>
            <figure><a className="image-link" href="https://hablemosdemma.com/comunidad-hmma" target="_blank" rel="noreferrer"><img src="./assets/hmma-site-community.webp" alt="Hablemos de MMA community page with an event photo gallery and a contact form." loading="lazy" decoding="async" /></a><figcaption>Community · event gallery, contact form and WhatsApp</figcaption></figure>
          </div>
          <div className="woocommerce-catalog-workstreams hmma-streams" aria-label="What the platform includes">
            <div className="woocommerce-catalog-workstream">
              <span>01 · Commerce</span>
              <p>Equipment catalog in four areas (training, gloves, protection and apparel) from brands such as RDX, Adidas, Fitpark and Title. Prices in colones, pre-order and new badges, product search, sorting, a cart, a first-purchase code (HMMA10), and published privacy, terms and returns pages.</p>
            </div>
            <div className="woocommerce-catalog-workstream">
              <span>02 · Content</span>
              <p>A blog covering Costa Rican MMA, judo and boxing events, with categories, bylines and reading times, plus a YouTube section for interviews, tutorials and fight analysis. The content brings the audience to the store, and the store funds the content.</p>
            </div>
            <div className="woocommerce-catalog-workstream">
              <span>03 · Community</span>
              <p>An event photo gallery, a contact form, WhatsApp chat, a newsletter signup, and Facebook, Instagram, YouTube and TikTok links in the header and footer. A language selector and a cookie consent banner are built in.</p>
            </div>
            <div className="woocommerce-catalog-workstream">
              <span>04 · Email</span>
              <p>A Mid-Year loyalty campaign with a narrow-screen layout, one offer and one call to action, plus performance tracking. See the email section above for the design and metrics.</p>
            </div>
          </div>
          <div className="woocommerce-filter-links">
            <a className="text-link" href="https://hablemosdemma.com/" target="_blank" rel="noreferrer">Visit the site <ArrowUpRight size={15} /></a>
            <a className="text-link" href="https://hablemosdemma.com/tienda-hmma" target="_blank" rel="noreferrer">Store <ArrowUpRight size={15} /></a>
            <a className="text-link" href="https://hablemosdemma.com/blog-hmma" target="_blank" rel="noreferrer">Blog <ArrowUpRight size={15} /></a>
            <a className="text-link" href="#email">Email campaign <ArrowRight size={15} /></a>
            <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer">Browse GitHub projects <ArrowUpRight size={15} /></a>
          </div>
          <p className="cro-note">Built on a hosted website builder rather than custom code. No sales or traffic figures are claimed. Screenshots taken from the live site on November 25, 2026.</p>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-top section-shell">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" />Let&apos;s build</span>
            <h2>Have a commerce problem worth solving?</h2>
            <p>I&apos;m based in Costa Rica and work remotely with international teams on Shopify Plus, full-stack e-commerce, UX, and lifecycle systems.</p>
          </div>
          <a className="contact-email" href="mailto:nicolascartinreyes@gmail.com">nicolascartinreyes@gmail.com <ArrowUpRight size={20} /></a>
        </div>
        <div className="footer-bottom section-shell">
          <span>© {new Date().getFullYear()} Nícolas Cartín Reyes</span>
          <div>
            <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={linkedInUrl} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="mailto:nicolascartinreyes@gmail.com"><Mail size={17} /> Email</a>
          </div>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href="https://wa.me/50660336576"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Nícolas on WhatsApp"
        title="Chat on WhatsApp"
      >
        <img src="./assets/whatsapp-official.svg" alt="" aria-hidden="true" />
      </a>
    </main>
  );
}
