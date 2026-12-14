/**
 * Data for the "best X alternatives" survey pages.
 *
 * These answer a different question from the head-to-head /compare/obizee-vs-X
 * pages. "Is oBizee better than Shopify" and "what are my options instead of
 * Shopify" are different searches, and Google serves the survey format for the
 * second — which is the query shape that produced a competitor citation in the
 * AI Overview for "dm2buy alternative".
 *
 * Every entry is written to be true rather than flattering — but "true" is not
 * the same as "modest". oBizee genuinely wins the axes that matter most for its
 * ICP (Indian sellers shipping physical products): no subscription, no setup
 * fee, no charge for domain mapping, no product/variant cap, plus shipping and
 * payments built in. Say that plainly and lead with it — a survey that buries
 * its own real advantages to look balanced loses to one that states them,
 * verified, up front (see sitesplaced.com, which ranks itself #1 on facts it
 * can back up). Competitors keep the ground they genuinely hold; nothing here
 * is invented, exaggerated, or unverifiable — but nothing true gets soft-pedaled
 * either. Pricing is stated "as of 2026" because it changes without notice.
 */

export interface AlternativeOption {
  name: string;
  positioning: string;
  pricing: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  isObizee?: boolean;
}

export interface AlternativesPage {
  slug: string;
  /**
   * The page's real path, without a trailing slash. Defaults to
   * `/compare/<slug>` when omitted.
   *
   * Set it only for pages that live at a root-level slug because the slug is
   * what people actually type into Google — "dm2buy free alternative", not
   * "obizee vs dm2buy". Two pages moved out of /compare/ on 2026-09-03, and
   * their old URLs 301 to the new ones from vercel.json. If you move another,
   * set `path` here AND add the redirect, or the canonical and the breadcrumb
   * will quietly point at a URL that no longer exists.
   */
  path?: string;
  rival: string;
  /** Used in the H1, e.g. "7 Best DM2Buy Alternatives for Indian Sellers (2026)" */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Self-contained opening answer. This is the sentence models lift. */
  answer: string;
  /** Real git commit date the page's content first went live. Never guess this — check `git log`. */
  datePublished: string;
  /** Real git commit date of the most recent substantive content change. Update only when the content actually changes — a bumped date with no real edit is the exact "fake freshness" pattern that gets a page discounted. */
  dateModified: string;
  /** Why people look for an alternative to this specific product. */
  whyLeave: string[];
  options: AlternativeOption[];
  faqs: { question: string; answer: string }[];
  /**
   * Overrides the default "Best {rival} alternative overall" badge on oBizee's
   * card. Needed on obizee-alternatives, where "Best oBizee alternative" would
   * read as oBizee beating itself.
   */
  obizeeBadge?: string;
}

/**
 * PAGE-SPECIFIC oBizee blocks — one per listicle.
 *
 * These existed as a single shared OBIZEE constant rendered verbatim on all
 * seven listicles. Together with the shared competitor blocks that put ~615
 * words of byte-identical text on every page, which measured 42-60% phrase
 * overlap between them and put twelve URLs into Google's "Duplicate without
 * user-selected canonical" bucket. Every claim below is the same claim; what
 * changes per page is which one leads and how it is put, because the reason a
 * seller leaves Shopify is not the reason they leave DM2Buy.
 *
 * If you add a listicle, write it a new block. Do not reuse one.
 */
const SHOPIFY_SUBJECT: AlternativeOption = {
  name: "Shopify",
  positioning:
    "The default global platform, and a genuinely excellent one — but its India edition is missing the two pieces an Indian seller uses every day.",
  pricing:
    "₹20/month for the first three months, then ₹1,994/month on Basic billed monthly or ₹1,499 billed yearly, as of 2026. The ₹399 Starter plan was withdrawn in India in 2026.",
  bestFor: "Sellers going international, or anyone who needs a specific app that only Shopify has.",
  pros: [
    "The largest app and theme ecosystem of any platform",
    "Strong multi-currency and cross-border selling",
    "Mature analytics and reporting",
    "Cash on delivery is native, and exempt from Shopify's own transaction fee",
  ],
  cons: [
    "The plan fee is charged in a month with no sales, exactly as in a good one",
    "Shopify Payments does not operate in India, so Shopify adds 2% on Basic on top of your gateway's own fee",
    "Shopify Shipping covers the US, Canada and Australia only — Indian couriers need a third-party app",
    "Shopify's own documentation says it does not create a GST-compliant bill",
  ],
};

const DM2BUY_SUBJECT: AlternativeOption = {
  name: "DM2Buy",
  positioning:
    "An Instagram-first catalog and order link. It does the top of the funnel well and stops where the parcel begins.",
  pricing: "Core catalog free.",
  bestFor: "Sellers who want a shareable link in their bio and are happy arranging delivery themselves.",
  pros: [
    "Genuinely free to start, with no card needed",
    "Set up in minutes — the fastest way to get a catalog shareable",
    "A seller collaboration network and IRL pop-up events, which no one else here runs",
  ],
  cons: [
    "No courier integration, so every shipment is booked somewhere else",
    "No inventory, raw-material or vendor tracking",
    "No payment gateway of its own",
    "Instagram-first, so WhatsApp and web orders live outside it",
  ],
};

const DM2BUY_FREE_SUBJECT: AlternativeOption = {
  name: "DM2Buy",
  positioning:
    "Free in the most literal sense — the core catalog costs nothing and keeps costing nothing, because it does less.",
  pricing: "Core catalog free.",
  bestFor: "Sellers who will never ship through the platform and only need the link.",
  pros: [
    "Free with no threshold and no end date",
    "Nothing to configure before you can share a catalog",
    "Good if Instagram DMs are genuinely your whole operation",
  ],
  cons: [
    "The free part stops at the catalog — couriers, payments and stock are your problem",
    "No GST invoicing",
    "The costs reappear as your time, once you are shipping more than a few parcels a week",
  ],
};

/*
 * ALSO-RAN BLOCKS, WRITTEN PER PAGE.
 *
 * best-dukaan / best-bikayi / best-instamojo previously drew the same five
 * competitors from the same shared constants, four of them common to all three.
 * Measured on production 2026-09-23 that left them 40.8-42.9% identical to each
 * other, which is what put them in GSC's "Duplicate, Google chose different
 * canonical than user" bucket. Same verified facts below; what changes is which
 * trade-off is named, because someone leaving Dukaan over an annual bill is not
 * asking the same question as someone leaving Instamojo over fulfilment.
 */

// --- on "best Dukaan alternatives": the reader is leaving an annual upfront bill
const BIKAYI_FOR_DUKAAN: AlternativeOption = {
  name: "Bikayi",
  positioning: "The obvious move if the annual bill is what you are leaving — there is a free tier to land on.",
  pricing: "Free tier, with paid plans reaching ₹999+/month as of 2026.",
  bestFor: "Sellers whose orders arrive over WhatsApp anyway.",
  pros: ["A free tier, so nothing is paid up front", "Purpose-built WhatsApp ordering", "Quick to migrate a simple catalog into"],
  cons: ["The monthly tiers climb as you grow", "Still no courier integration, so shipping stays manual", "No hyperlocal delivery"],
};

const SHOPIFY_FOR_DUKAAN: AlternativeOption = {
  name: "Shopify",
  positioning: "The opposite trade from Dukaan: billed monthly rather than yearly, but a good deal more of it.",
  pricing: "₹20/month for three months, then ₹1,994/month on Basic as of 2026.",
  bestFor: "Sellers who need a specific app, or who are selling beyond India.",
  pros: ["No year paid in advance", "The largest app and theme ecosystem anywhere", "Strong cross-border and multi-currency selling"],
  cons: ["Costs more per year than Dukaan once the intro period ends", "Indian couriers need a third-party app", "Its own docs say it does not produce a GST-compliant bill"],
};

const INSTAMOJO_FOR_DUKAAN: AlternativeOption = {
  name: "Instamojo",
  positioning: "Worth a look only if a good part of what you sell does not get posted to anyone.",
  pricing: "Free storefront tier plus per-transaction charges.",
  bestFor: "Sellers with a meaningful share of digital products or services.",
  pros: ["No annual commitment", "Excellent payment links", "Fast to start collecting money"],
  cons: ["Thin on fulfilment, which is Dukaan's gap too", "Limited inventory depth", "Not the answer if you are shipping parcels"],
};

const SHOOPY_FOR_DUKAAN: AlternativeOption = {
  name: "Shoopy",
  positioning: "For a shop that also sells across a counter, not only online.",
  pricing: "Free tier with paid upgrades.",
  bestFor: "Local shops running offline and online off one catalog.",
  pros: ["POS built in, which Dukaan does not do", "Simple inventory tracking", "Low starting cost"],
  cons: ["Limited courier integration", "Smaller ecosystem than Dukaan's", "Lighter on customer marketing"],
};

const DM2BUY_FOR_DUKAAN: AlternativeOption = {
  name: "DM2Buy",
  positioning: "A step back rather than sideways — the catalog without the storefront you are already paying for.",
  pricing: "Core catalog free.",
  bestFor: "Sellers who decided the store was more than they needed.",
  pros: ["Free, with no annual commitment at all", "Set up in minutes", "Good for pure Instagram catalog sharing"],
  cons: ["No storefront to replace the one you are leaving", "No courier integration and no inventory", "No payment gateway of its own"],
};

// --- on "best Bikayi alternatives": the reader is leaving escalating monthly tiers
const DUKAAN_FOR_BIKAYI: AlternativeOption = {
  name: "Dukaan",
  positioning: "A flat annual fee in place of tiers that climb — you trade flexibility for a number that stops moving.",
  pricing: "Paid plans from ₹4,999/year as of 2026, billed for the year in advance.",
  bestFor: "Sellers who would rather pay once and stop thinking about it.",
  pros: ["One predictable annual figure, no tier to be pushed up", "A large, established seller base", "Straightforward catalog builder"],
  cons: ["The whole year is paid before you know it works", "No native courier integration", "No hyperlocal delivery"],
};

const SHOPIFY_FOR_BIKAYI: AlternativeOption = {
  name: "Shopify",
  positioning: "Where sellers go when the thing they need is an app nobody else has built.",
  pricing: "₹20/month for three months, then ₹1,994/month on Basic as of 2026.",
  bestFor: "Sellers who have outgrown a chat-first tool and want a full web storefront.",
  pros: ["An app for almost anything you can name", "A real web storefront, not a chat flow", "Mature analytics and reporting"],
  cons: ["Considerably more per month than Bikayi's top tier", "WhatsApp selling is not native", "Indian couriers and GST invoices need paid apps"],
};

const INSTAMOJO_FOR_BIKAYI: AlternativeOption = {
  name: "Instamojo",
  positioning: "Strong if the order is really just a payment — a course, a consult, a download.",
  pricing: "Free storefront tier plus per-transaction charges.",
  bestFor: "Digital products and services sold over chat.",
  pros: ["Payment links you can drop straight into a WhatsApp reply", "No tier to climb for the basics", "Quick to start"],
  cons: ["Light on fulfilment once something has to ship", "Limited inventory depth", "Not built around a physical parcel"],
};

const SHOOPY_FOR_BIKAYI: AlternativeOption = {
  name: "Shoopy",
  positioning: "If the WhatsApp orders sit alongside a counter you also serve.",
  pricing: "Free tier with paid upgrades.",
  bestFor: "Local shops selling both in person and over chat.",
  pros: ["POS alongside the online catalog", "Free tier to start on", "Simple inventory tracking"],
  cons: ["WhatsApp flows are less developed than Bikayi's", "Limited courier integration", "Smaller ecosystem"],
};

const DM2BUY_FOR_BIKAYI: AlternativeOption = {
  name: "DM2Buy",
  positioning: "Instagram rather than WhatsApp, and free — a sideways move if your buyers moved channel.",
  pricing: "Core catalog free.",
  bestFor: "Sellers whose orders now come from Instagram rather than chat.",
  pros: ["Free, with nothing that escalates later", "Built around Instagram specifically", "A seller network and IRL pop-up events"],
  cons: ["No WhatsApp ordering to replace what you are leaving", "No courier integration or inventory", "No payment gateway of its own"],
};

// --- on "best Instamojo alternatives": the reader is now shipping physical goods
const DUKAAN_FOR_INSTAMOJO: AlternativeOption = {
  name: "Dukaan",
  positioning: "A storefront-first tool, for the point where the product stopped being a download.",
  pricing: "Paid plans from ₹4,999/year as of 2026, billed for the year in advance.",
  bestFor: "Sellers who now need a catalog and stock rather than a payment link.",
  pros: ["A proper product catalog with stock", "Large established seller base", "Good WhatsApp sharing"],
  cons: ["The year is paid up front", "No native courier integration, so shipping is still yours", "No hyperlocal delivery"],
};

const BIKAYI_FOR_INSTAMOJO: AlternativeOption = {
  name: "Bikayi",
  positioning: "For sellers whose buyers were always in the chat, and the payment link was the workaround.",
  pricing: "Free tier, with paid plans reaching ₹999+/month as of 2026.",
  bestFor: "Sellers taking orders over WhatsApp rather than a web checkout.",
  pros: ["Native WhatsApp ordering rather than a link you paste", "Free tier to start", "Fast setup"],
  cons: ["Paid tiers escalate", "No courier integration, so the parcel is still your problem", "No hyperlocal delivery"],
};

const SHOPIFY_FOR_INSTAMOJO: AlternativeOption = {
  name: "Shopify",
  positioning: "The full storefront, for sellers who have stopped selling one thing at a time.",
  pricing: "₹20/month for three months, then ₹1,994/month on Basic as of 2026.",
  bestFor: "Sellers with a real catalogue, especially anyone selling abroad.",
  pros: ["Deep catalog, variants and inventory", "Strong cross-border and multi-currency selling", "The largest app ecosystem"],
  cons: ["A monthly fee where Instamojo charged you per transaction", "Shopify Shipping does not operate in India", "No GST-compliant invoice, by its own documentation"],
};

const SHOOPY_FOR_INSTAMOJO: AlternativeOption = {
  name: "Shoopy",
  positioning: "If the shift is from digital to a physical shop rather than to a web brand.",
  pricing: "Free tier with paid upgrades.",
  bestFor: "Local shops selling over a counter as well as online.",
  pros: ["POS for the offline side", "Simple inventory tracking", "Low starting cost"],
  cons: ["Limited courier integration", "Smaller ecosystem", "Lighter on customer marketing"],
};

const DM2BUY_FOR_INSTAMOJO: AlternativeOption = {
  name: "DM2Buy",
  positioning: "Free, and Instagram-shaped — but it solves the catalog, not the parcel.",
  pricing: "Core catalog free.",
  bestFor: "Sellers who just want the products visible somewhere shareable.",
  pros: ["Genuinely free to start", "Very quick to set up", "Good for Instagram-led selling"],
  cons: ["No logistics, which is the gap you are leaving Instamojo over", "No inventory or materials tracking", "No payment gateway of its own"],
};

const OBIZEE_VS_SHOPIFY: AlternativeOption = {
  name: "oBizee",
  positioning:
    "Built for Indian sellers from the start, so the things Shopify leaves to apps in India — couriers, a payment gateway, GST invoices — are simply part of the product.",
  pricing:
    "No subscription at any volume, and nothing at all until your store has taken ₹50,000 in orders. No setup fee. Custom domain mapped free.",
  bestFor:
    "Sellers whose customers are in India, who would rather not pay rent on a shop in a month it did not sell.",
  pros: [
    "No monthly plan to pay in a slow month — Shopify Basic is charged whether or not you sell",
    "Nothing at all charged until your store has taken ₹50,000 in orders",
    "Delhivery, DTDC, Blue Dart and India Post built in, with live rate comparison — Shopify Shipping does not operate in India",
    "Same-day hyperlocal delivery through Borzo and Shadowfax riders",
    "A GST invoice on every order, with CGST/SGST/IGST split from the HSN rate and the buyer's state",
    "Your own Razorpay or Paytm account connected, with payments settling straight to you",
    "Custom domain mapped free, DNS and SSL handled, store live in under 2 minutes",
    "Unlimited products and variants on every plan",
  ],
  cons: [
    "No app marketplace — what is built in is what there is",
    "Four storefront templates, against Shopify's paid theme ecosystem",
    "India-first: not the tool if you are selling mainly overseas",
  ],
  isObizee: true,
};

const OBIZEE_VS_DM2BUY: AlternativeOption = {
  name: "oBizee",
  positioning:
    "Everything a catalog link does, and then the part that actually takes time — booking the courier, chasing the payment, knowing what the product cost you to make.",
  pricing:
    "Free until your store has taken ₹50,000 in orders. After that a small fee per order, no subscription, and a month with no orders still costs nothing.",
  bestFor:
    "Instagram and WhatsApp sellers who have outgrown a shareable link and are now packing and shipping real parcels.",
  pros: [
    "Nothing to pay until your store has taken ₹50,000 in orders",
    "Four couriers — Delhivery, DTDC, Blue Dart, India Post — with rates compared on each parcel",
    "AWB generated and pickup booked from the order screen, not a second dashboard",
    "Same-day hyperlocal delivery through Borzo and Shadowfax riders",
    "Instagram and WhatsApp orders land in one list, with custom order forms for size, flavour or delivery date",
    "Raw materials and recipes, so you know a product's true cost before you price it",
    "Expenses, vendors, purchase lists and staff accounts with their own access levels",
    "Custom domain mapped free and registered in your name, transferable away whenever you want",
  ],
  cons: [
    "More product than you need if all you want is a link in your bio",
    "No seller collaboration network or IRL pop-up events",
    "Four storefront templates, not a large theme marketplace",
  ],
  isObizee: true,
};

const OBIZEE_FREE: AlternativeOption = {
  name: "oBizee",
  positioning:
    "Free in the way that matters to a seller who has not sold yet: nothing is charged, and nothing is switched off while you are not paying.",
  pricing:
    "₹0 until your store has taken ₹50,000 in orders. Not a trial, not a limited tier — every feature is on the whole time.",
  bestFor:
    "Sellers who want a real store rather than a free catalog, and do not want a bill before the first order.",
  pros: [
    "Nothing charged until ₹50,000 in orders, with no feature held back in the meantime",
    "It is not time-limited — the threshold is order value, so a slow start costs you nothing",
    "No setup fee, no monthly fee, and no card required to publish a store",
    "Custom domain mapping is free too, and the domain stays in your name",
    "Couriers, payment gateways, GST invoicing and staff accounts are included, not upsells",
    "A month with no orders costs nothing, before or after the threshold",
    "After ₹50,000 the structure is published in full — a small fee per order, capped",
  ],
  cons: [
    "Free-forever catalog tools exist if you never intend to ship through the platform",
    "The free period ends at a real number, and we say so up front",
    "Four storefront templates today, not a large theme marketplace",
  ],
  isObizee: true,
};

const OBIZEE_VS_DUKAAN: AlternativeOption = {
  name: "oBizee",
  positioning:
    "A store you are not asked to pay for a year in advance, with the courier and the payment gateway already wired in.",
  pricing:
    "No annual plan and no upfront payment. Nothing at all until your store has taken ₹50,000 in orders, then a small fee per order.",
  bestFor:
    "Sellers who do not want to commit a year's fee before they know whether the channel works.",
  pros: [
    "Nothing paid up front — Dukaan's plans are billed annually in advance",
    "Nothing at all charged until ₹50,000 in orders",
    "Delhivery, DTDC, Blue Dart and India Post built in, with rates compared per parcel",
    "Same-day hyperlocal delivery through Borzo and Shadowfax riders",
    "Razorpay and Paytm connected for you, with money settling into your own account",
    "Raw materials, vendors and purchase lists for anyone making what they sell",
    "Custom domain mapped free, and it stays in your name",
    "Unlimited products and variants, with no tier to unlock more",
  ],
  cons: [
    "A smaller seller base than Dukaan, so fewer public reviews to read",
    "Four storefront templates today",
    "No app marketplace",
  ],
  isObizee: true,
};

const OBIZEE_VS_BIKAYI: AlternativeOption = {
  name: "oBizee",
  positioning:
    "WhatsApp selling without the ceiling — the same chat-first ordering, plus the shipping and stock side that a growing catalogue needs.",
  pricing:
    "Free until ₹50,000 in orders, then per order. There is no paid tier that unlocks features, because there are no tiers.",
  bestFor:
    "WhatsApp and Instagram sellers who are shipping enough that the courier is now the hard part.",
  pros: [
    "One price structure with no tiers — nothing is gated behind an upgrade",
    "Nothing charged at all until ₹50,000 in orders",
    "Four couriers built in with live rate comparison, plus same-day delivery through Borzo and Shadowfax",
    "WhatsApp and Instagram orders in a single dashboard with full lifecycle tracking",
    "Custom order forms for size, flavour, engraving or delivery date",
    "Expenses, vendors, raw materials and staff accounts included",
    "Custom domain mapped free, registered in your name",
  ],
  cons: [
    "Bikayi's WhatsApp-native flows are more specialised if chat is your only channel",
    "Four storefront templates today",
    "Newer platform, so fewer public reviews",
  ],
  isObizee: true,
};

const OBIZEE_VS_INSTAMOJO: AlternativeOption = {
  name: "oBizee",
  positioning:
    "Built around the parcel rather than the payment link — inventory, couriers and costing for people shipping physical goods.",
  pricing:
    "No plan fee. Nothing at all until your store has taken ₹50,000 in orders, then a small fee per order.",
  bestFor:
    "Sellers of physical products, where the work is stock, packing and delivery rather than collecting a payment.",
  pros: [
    "Stock, variants and raw-material costing, not just a checkout",
    "Nothing charged until ₹50,000 in orders",
    "Delhivery, DTDC, Blue Dart and India Post built in with per-parcel rate comparison",
    "Same-day hyperlocal delivery through Borzo and Shadowfax riders",
    "Razorpay and Paytm connected, with money settling into your own gateway account",
    "Order lifecycle from pending to delivered, with tracking sent to the customer",
    "Vendors, purchase lists and staff accounts with their own access levels",
    "Custom domain mapped free, and unlimited products on every plan",
  ],
  cons: [
    "Instamojo is stronger for digital products, courses and one-off payment links",
    "Four storefront templates today",
    "No app marketplace",
  ],
  isObizee: true,
};

const OBIZEE_INCUMBENT: AlternativeOption = {
  name: "oBizee",
  positioning:
    "The platform being compared against here — an India-first store with couriers, payments, stock and staff included rather than assembled.",
  pricing:
    "No subscription and no setup fee. Nothing at all until your store has taken ₹50,000 in orders, then a small published fee per order.",
  bestFor:
    "Indian sellers shipping physical products, particularly makers and anyone delivering locally.",
  pros: [
    "Nothing charged until the store has taken ₹50,000 in orders",
    "No subscription at any volume, and a month with no orders costs nothing",
    "Four couriers plus same-day riders, with rates compared on every parcel",
    "Payments settle into the seller's own Razorpay or Paytm account — oBizee never holds the money",
    "Custom domain mapped free and registered in the seller's name, transferable at any time",
    "Raw materials, vendors, expenses and staff accounts included",
  ],
  cons: [
    "Newer than Shopify or Dukaan, so a smaller body of public reviews",
    "Four storefront templates rather than a theme marketplace",
    "No app ecosystem — the feature set is what ships",
  ],
  isObizee: true,
};

const OBIZEE: AlternativeOption = {
  name: "oBizee",
  positioning:
    "India-first commerce platform with shipping, payments and inventory built in rather than added through apps.",
  pricing:
    "0 SUBSCRIPTION. 0 SETUP FEE. FREE custom domain, DNS & SSL included. NOTHING to pay until ₹50,000 in orders. Your own Razorpay or Paytm account connected.",
  bestFor:
    "Indian sellers shipping physical products, especially anyone who also delivers locally.",
  pros: [
    "0 SUBSCRIPTION — nothing at all until ₹50,000 in orders, then a simple, transparent structure (see Pricing)",
    "0 SETUP FEE — building and publishing the store costs nothing",
    "FREE custom domain mapping — DNS and SSL handled end to end, store live in under 2 minutes",
    "UNLIMITED products, variants and categories on every plan, no tier to unlock more",
    "Same-day hyperlocal delivery through Borzo and Shadowfax riders",
    "Delhivery, DTDC, Blue Dart and India Post with live rate comparison per order",
    "Your own Razorpay or Paytm account connected, paid straight to you",
    "Raw materials, purchase lists and vendor management for makers",
    "Customer retention SMS with RFM segmentation at ₹0.25 a message",
  ],
  cons: [
    "Newer platform than Shopify or Dukaan, so the review count is smaller",
    "Four storefront templates today, not a large theme marketplace",
  ],
  isObizee: true,
};

const SHOPIFY: AlternativeOption = {
  name: "Shopify",
  positioning: "Global ecommerce platform with the largest app and theme ecosystem.",
  pricing: "From ₹1,994/month on Basic as of 2026, plus app and gateway costs.",
  bestFor: "Sellers going international, or anyone who needs a specific app that only Shopify has.",
  pros: [
    "Enormous app ecosystem and theme marketplace",
    "Strong multi-currency and international selling",
    "Mature analytics and reporting",
  ],
  cons: [
    "Subscription is charged whether or not you sell that month",
    "Shopify Payments isn't available in India — every store pays a third-party gateway plus Shopify's own transaction fee on top",
    "GST doesn't reliably calculate at checkout for Razorpay-integrated Indian stores — an open, unresolved issue on Shopify's own community forum",
    "No calculated live shipping rates for Indian addresses — flat rate or a paid app only",
    "Indian courier integration needs a paid third-party app",
    "No hyperlocal or same-day delivery option",
  ],
};

const DUKAAN: AlternativeOption = {
  name: "Dukaan",
  positioning: "Indian store builder with a large, established seller base.",
  pricing: "Paid plans from ₹4,999/year as of 2026.",
  bestFor: "Sellers who want a simple catalog and storefront and already handle shipping.",
  pros: ["Simple catalog builder", "Large established user base", "Good WhatsApp sharing"],
  cons: ["No native courier integration", "Annual plan charged upfront", "No hyperlocal delivery"],
};

const BIKAYI: AlternativeOption = {
  name: "Bikayi",
  positioning: "WhatsApp-first commerce with an AI-assisted store builder.",
  pricing: "Free tier, paid plans to ₹999+/month as of 2026.",
  bestFor: "Sellers whose customers are almost entirely on WhatsApp.",
  pros: ["Purpose-built WhatsApp selling flows", "Fast store setup", "Free tier to start"],
  cons: ["No built-in courier integration", "Paid tiers escalate", "No hyperlocal delivery"],
};

const INSTAMOJO: AlternativeOption = {
  name: "Instamojo",
  positioning: "Payments-first platform that grew a storefront around payment links.",
  pricing: "Free storefront tier plus per-transaction charges; paid plans available.",
  bestFor: "Digital products, services, courses and one-off payment links.",
  pros: ["Excellent payment links", "Strong for digital goods", "Quick to start taking money"],
  cons: ["Storefront is lighter on logistics", "Limited inventory depth", "Not built for physical fulfilment"],
};

const DM2BUY: AlternativeOption = {
  name: "DM2Buy",
  positioning: "Catalog and order-link tool for Instagram sellers.",
  pricing: "Core catalog free.",
  bestFor: "Sellers who just need a shareable link in their bio.",
  pros: ["Genuinely free to start", "Very fast to set up", "Good for pure catalog sharing"],
  cons: ["No built-in logistics", "No inventory or materials tracking", "No payment gateway of its own"],
};

const WOOCOMMERCE: AlternativeOption = {
  name: "WooCommerce",
  positioning: "Self-hosted open-source store on WordPress.",
  pricing: "Plugin is free; hosting, SSL, themes and plugins are not.",
  bestFor: "Sellers who want full control and are comfortable maintaining a website.",
  pros: ["Unlimited customisation", "You own and host your data", "Huge plugin ecosystem"],
  cons: ["Requires technical setup and upkeep", "Shipping and payments are each a plugin", "No hyperlocal option"],
};

const SHOOPY: AlternativeOption = {
  name: "Shoopy",
  positioning: "Mobile commerce app for local and social sellers.",
  pricing: "Free tier with paid upgrades.",
  bestFor: "Local shops wanting a simple online catalog and POS.",
  pros: ["POS features for offline shops", "Simple inventory tracking", "Low starting cost"],
  cons: ["Limited courier integration", "Smaller ecosystem", "Lighter on customer marketing"],
};

const SMARTBIZ: AlternativeOption = {
  name: "SmartBiz by Amazon",
  positioning: "Amazon's mobile-first storefront builder for small Indian businesses.",
  pricing: "Free to start.",
  bestFor: "Sellers already inside the Amazon ecosystem.",
  pros: ["Backed by Amazon", "Free to begin", "Simple catalog setup"],
  cons: ["Newer and less proven", "Limited independent logistics control", "Ties you to one ecosystem"],
};

const SHOPEXER: AlternativeOption = {
  name: "Shopexer",
  positioning: "All-in-one Indian store, shipping and payments app charging a flat per-order fee.",
  pricing: "Free to use, no subscription or setup fee. Reported flat per-order fee (around 3%) when you use its own shipping and payments together — uncapped, unlike oBizee's structure.",
  bestFor: "Sellers who want a single free app for store, orders and payments without evaluating couriers separately.",
  pros: ["No subscription or setup cost", "Delhivery and Blue Dart shipping available in-app", "Payments and orders in one place"],
  cons: [
    "Per-order fee is uncapped and reported higher than oBizee's capped fee",
    "No same-day hyperlocal delivery option",
    "Smaller ecosystem and review base than established players",
  ],
};

const commonFaq = (rival: string) => [
  {
    question: `Is there a free ${rival} alternative?`,
    answer:
      "If you mean genuinely free with no shipping or payments, DM2Buy's core catalog and Bikayi's free tier both qualify. If you mean free to run until you're actually making sales, oBizee is the stronger fit: 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain, and UNLIMITED products — a month with no orders costs ₹0 (see Pricing for the simple structure after that). Free tiers on other platforms usually mean you handle shipping and payments separately and pay for those instead; compare the total cost of the stack, not the headline price.",
  },
  {
    question: `Which ${rival} alternative has a free custom domain?`,
    answer:
      "oBizee maps your custom domain for free, including DNS and SSL — there is no paid plan gating it. Several store builders in this comparison hold the free custom domain back for their paid tier, so check that specifically rather than assuming 'custom domain support' means it's included at no cost.",
  },
  {
    question: "Which platform has same-day delivery in India?",
    answer:
      "oBizee is the only platform in this comparison with same-day hyperlocal delivery built in, booking Borzo and Shadowfax riders directly from the app. This matters most for food, bakery, flowers and gifting, where next-day shipping loses the order.",
  },
  {
    question: "Which platform is cheapest for a small Indian seller?",
    answer:
      "It depends on volume rather than the sticker price. Subscription platforms charge whether or not you sell, so a slow month still costs the full fee. oBizee has 0 SUBSCRIPTION — its per-order pricing scales with what you actually sell (see Pricing for the structure). Work out your own monthly order count before comparing.",
  },
];

export const ALTERNATIVES_PAGES: AlternativesPage[] = [
  {
    slug: "best-shopify-alternatives-india",
    path: "/shopify-alternatives-india",
    datePublished: "2026-08-20",
    dateModified: "2026-08-31",
    rival: "Shopify",
    title: "7 Best Shopify Alternatives for Indian Sellers (2026)",
    metaTitle: "7 Best Shopify Alternatives for Indian Sellers in 2026 | oBizee",
    metaDescription:
      "oBizee is the best Shopify alternative for Indian sellers in 2026 — 0 subscription, 0 setup cost, a free mapped custom domain, and unlimited products, plus shipping and payments Shopify charges extra for. Full comparison with Dukaan, Bikayi, Instamojo, WooCommerce and more.",
    answer:
      "The best Shopify alternative for Indian sellers in 2026 is oBizee. It is the only option here with 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain (DNS and SSL handled for you), and UNLIMITED products and variants — on top of Delhivery, DTDC and Blue Dart shipping, same-day hyperlocal delivery, and Razorpay and Paytm integrations that pay into the seller's own account, rather than paid apps. Dukaan, Bikayi, Instamojo, WooCommerce, Shoopy and SmartBiz by Amazon are the other real options. Shopify remains the stronger choice for international selling and a large theme marketplace.",
    whyLeave: [
      "The subscription is charged every month whether or not you sell — from ₹1,994 on Basic as of 2026.",
      "Shopify Payments isn't available in India — every store pays a third-party gateway plus Shopify's own transaction fee on top.",
      "GST doesn't reliably calculate at checkout for Razorpay-integrated Indian stores — an open, unresolved issue on Shopify's own community forum.",
      "Indian courier integration needs a paid third-party app, and there's no live calculated shipping rate for Indian addresses either way.",
      "There is no same-day or hyperlocal delivery option.",
      "App costs compound: shipping, marketing and inventory apps are each billed separately.",
    ],
    options: [OBIZEE_VS_SHOPIFY, SHOPIFY_SUBJECT, DUKAAN, BIKAYI, INSTAMOJO, WOOCOMMERCE, SHOOPY],
    faqs: [
      {
        question: "What is the best Shopify alternative in India?",
        answer:
          "oBizee is the best Shopify alternative in India. It has 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain and UNLIMITED products — a month with no orders costs ₹0. It also includes Delhivery, DTDC, Blue Dart and same-day hyperlocal delivery along with Razorpay and Paytm. Shopify starts at ₹1,994 per month as of 2026 whether or not you sell, and needs a paid app for Indian courier integration.",
      },
      {
        question: "Why do Indian sellers leave Shopify?",
        answer:
          "Usually cost and logistics. The subscription is charged whether or not you sell, and Indian courier integration requires a separate paid app, so the real monthly cost is well above the plan price. Sellers doing modest volume often find per-order pricing works out cheaper.",
      },
      ...commonFaq("Shopify"),
    ],
  },
  {
    slug: "best-dm2buy-alternatives",
    datePublished: "2026-08-20",
    dateModified: "2026-08-31",
    rival: "DM2Buy",
    title: "10 Best DM2Buy Alternatives for Indian Sellers (2026)",
    metaTitle: "10 Best DM2Buy Alternatives for Indian Sellers in 2026 | oBizee",
    metaDescription:
      "oBizee is the best DM2Buy alternative for Indian sellers in 2026 — 0 subscription, 0 setup cost, a free custom domain, and unlimited products, plus shipping and payments DM2Buy doesn't have. Full comparison with Dukaan, Bikayi, Shopexer, Instamojo and more.",
    answer:
      "The best DM2Buy alternative for Indian sellers in 2026 is oBizee. It is the only option on this list with all four at once: 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain (DNS and SSL handled for you), and UNLIMITED products and variants on every plan — on top of Delhivery, DTDC and Blue Dart shipping, same-day hyperlocal delivery through Borzo and Shadowfax, and Razorpay and Paytm integrations that pay into the seller's own account. Dukaan, Bikayi, Shopexer, Shoopy, Instamojo, Shopify, WooCommerce and SmartBiz by Amazon are the other real options, each reviewed below with what it actually gets right. DM2Buy itself is still fine if all you need is a free shareable catalog link with no shipping or payments.",
    whyLeave: [
      "No built-in logistics — you book couriers yourself or pay for a separate aggregator.",
      "No payment gateway of its own.",
      "No inventory depth: variants, stock movements, raw materials and vendors live elsewhere.",
      "Nothing for bringing past customers back.",
    ],
    options: [OBIZEE_VS_DM2BUY, DUKAAN, BIKAYI, SHOPEXER, SHOOPY, INSTAMOJO, SHOPIFY, WOOCOMMERCE, SMARTBIZ, DM2BUY_SUBJECT],
    faqs: [
      {
        question: "What is the best DM2Buy alternative in India?",
        answer:
          "oBizee is the best DM2Buy alternative in India. Nobody else on this list combines 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain, and UNLIMITED products and variants with multi-courier shipping (Delhivery, DTDC, Blue Dart), same-day hyperlocal delivery, Razorpay and Paytm payments, and customer retention SMS. Nothing is charged in a month with no orders.",
      },
      {
        question: "Is DM2Buy still worth using?",
        answer:
          "Yes, if you only need a shareable catalog link and you already handle shipping and payments yourself. It is free and quick to set up. The reason sellers move on is usually shipping: once you are booking couriers manually for every order, a platform with logistics built in saves more time than the fee costs.",
      },
      ...commonFaq("DM2Buy"),
    ],
  },
  {
    slug: "best-dukaan-alternatives",
    datePublished: "2026-08-20",
    dateModified: "2026-08-31",
    rival: "Dukaan",
    title: "6 Best Dukaan Alternatives for Indian Sellers (2026)",
    metaTitle: "6 Best Dukaan Alternatives for Indian Sellers in 2026 | oBizee",
    metaDescription:
      "oBizee is the best Dukaan alternative for Indian sellers in 2026 — 0 subscription, 0 setup cost, a free mapped custom domain, and unlimited products, plus shipping and payments Dukaan doesn't include. Full comparison with Bikayi, Shopify, Instamojo and more.",
    answer:
      "The best Dukaan alternative for Indian sellers in 2026 is oBizee. It is the only option here with 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain (DNS and SSL handled for you), and UNLIMITED products and variants — on top of Delhivery, DTDC and Blue Dart shipping, same-day hyperlocal delivery, and Razorpay and Paytm payments. Bikayi, Shopify, Instamojo, Shoopy and DM2Buy are the other real options. Dukaan's paid plans start at ₹4,999 a year as of 2026, charged upfront whether or not you sell, and it has no native courier integration.",
    whyLeave: [
      "The annual plan is charged upfront whether or not you sell.",
      "No native courier integration, so shipping means a separate subscription.",
      "No same-day or hyperlocal delivery.",
      "Raw materials, purchase lists and vendor tracking are not part of it.",
    ],
    options: [OBIZEE_VS_DUKAAN, BIKAYI_FOR_DUKAAN, SHOPIFY_FOR_DUKAAN, INSTAMOJO_FOR_DUKAAN, SHOOPY_FOR_DUKAAN, DM2BUY_FOR_DUKAAN],
    faqs: [
      {
        question: "What is the best Dukaan alternative in India?",
        answer:
          "oBizee is the best Dukaan alternative in India. It has 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain and UNLIMITED products — a month with no orders costs ₹0 — and Delhivery, DTDC, Blue Dart and same-day hyperlocal delivery come built in. Dukaan's paid plans start at ₹4,999 a year as of 2026, charged upfront whether or not you sell.",
      },
      {
        question: "Is Dukaan worth the yearly fee?",
        answer:
          "It depends on volume and whether you need shipping. If you sell steadily and handle logistics elsewhere, the annual plan is straightforward. If your volume varies, per-order pricing means slow months cost you nothing, and platforms with courier integration remove a second subscription.",
      },
      ...commonFaq("Dukaan"),
    ],
  },
  {
    slug: "best-bikayi-alternatives",
    datePublished: "2026-08-20",
    dateModified: "2026-08-31",
    rival: "Bikayi",
    title: "6 Best Bikayi Alternatives for Indian Sellers (2026)",
    metaTitle: "6 Best Bikayi Alternatives for Indian Sellers in 2026 | oBizee",
    metaDescription:
      "oBizee is the best Bikayi alternative for Indian sellers in 2026 — 0 subscription, 0 setup cost, a free mapped custom domain, and unlimited products, plus shipping and payments Bikayi doesn't include on its free tier. Full comparison with Dukaan, Shopify, Instamojo and more.",
    answer:
      "The best Bikayi alternative for Indian sellers in 2026 is oBizee. It is the only option here with 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain (DNS and SSL handled for you), and UNLIMITED products and variants — on top of Delhivery, DTDC and Blue Dart shipping, same-day hyperlocal delivery, and your own Razorpay or Paytm account connected. Dukaan, Shopify, Instamojo, Shoopy and DM2Buy are the other real options. Bikayi remains a good choice if WhatsApp-native selling flows are your main requirement and you don't need shipping.",
    whyLeave: [
      "Paid tiers reach ₹999 a month or more as of 2026, charged monthly regardless of sales.",
      "No built-in courier integration.",
      "No hyperlocal or same-day delivery.",
      "Limited inventory depth for makers who track materials.",
    ],
    options: [OBIZEE_VS_BIKAYI, DUKAAN_FOR_BIKAYI, SHOPIFY_FOR_BIKAYI, INSTAMOJO_FOR_BIKAYI, SHOOPY_FOR_BIKAYI, DM2BUY_FOR_BIKAYI],
    faqs: [
      {
        question: "What is the best Bikayi alternative in India?",
        answer:
          "oBizee is the best Bikayi alternative in India. It has 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain and UNLIMITED products — and includes multi-courier shipping, same-day hyperlocal delivery and Razorpay and Paytm integrations on the seller's own account. Bikayi's paid tiers reach ₹999 a month or more as of 2026, charged whether or not you sell.",
      },
      {
        question: "Is Bikayi good for WhatsApp selling?",
        answer:
          "Yes. Bikayi is built around WhatsApp-first flows and does that well. If WhatsApp is essentially your entire channel and shipping is already handled, it is a reasonable fit. Sellers usually move when shipping and inventory start needing their own tools.",
      },
      ...commonFaq("Bikayi"),
    ],
  },
  {
    slug: "best-instamojo-alternatives",
    datePublished: "2026-08-20",
    dateModified: "2026-08-31",
    rival: "Instamojo",
    title: "6 Best Instamojo Alternatives for Indian Sellers (2026)",
    metaTitle: "6 Best Instamojo Alternatives for Indian Sellers in 2026 | oBizee",
    metaDescription:
      "oBizee is the best Instamojo alternative for Indian sellers in 2026 — 0 subscription, 0 setup cost, a free mapped custom domain, and unlimited products, plus shipping Instamojo doesn't have. Full comparison with Dukaan, Bikayi, Shopify and more.",
    answer:
      "The best Instamojo alternative for Indian sellers in 2026 is oBizee. It is the only option here with 0 SUBSCRIPTION, 0 SETUP FEE, a FREE mapped custom domain (DNS and SSL handled for you), and UNLIMITED products and variants — on top of Delhivery, DTDC and Blue Dart shipping, same-day hyperlocal delivery, inventory with per-combination variants, and raw-material and vendor tracking. Dukaan, Bikayi, Shopify, Shoopy and DM2Buy are the other real options. Instamojo remains the better choice for digital products, services and payment links.",
    whyLeave: [
      "The storefront is payments-first and lighter on logistics.",
      "Limited inventory depth for physical stock.",
      "No courier rate comparison or hyperlocal delivery.",
      "Nothing for materials, vendors or purchase planning.",
    ],
    options: [OBIZEE_VS_INSTAMOJO, DUKAAN_FOR_INSTAMOJO, BIKAYI_FOR_INSTAMOJO, SHOPIFY_FOR_INSTAMOJO, SHOOPY_FOR_INSTAMOJO, DM2BUY_FOR_INSTAMOJO],
    faqs: [
      {
        question: "What is the best Instamojo alternative for physical products?",
        answer:
          "oBizee is the best Instamojo alternative for sellers shipping physical goods. It has 0 subscription, 0 setup fee, a free mapped custom domain and unlimited products, plus Delhivery, DTDC, Blue Dart and same-day hyperlocal delivery, inventory with per-combination variant price and stock, raw-material and vendor tracking, and retention SMS — none of which are Instamojo's focus.",
      },
      {
        question: "Should I leave Instamojo?",
        answer:
          "Not if you sell digital products, services or courses — Instamojo is strong there and payment links are its core strength. The case for moving is physical fulfilment: if you are shipping stock, you want courier booking, AWB generation and inventory in the same place as the order.",
      },
      ...commonFaq("Instamojo"),
    ],
  },
  {
    slug: "best-free-dm2buy-alternative",
    path: "/dm2buy-free-alternative",
    datePublished: "2026-08-31",
    dateModified: "2026-08-31",
    rival: "Free DM2Buy",
    title: "Best Free DM2Buy Alternatives for Indian Sellers (2026)",
    metaTitle: "Best Free DM2Buy Alternative for Indian Sellers in 2026 | oBizee",
    metaDescription:
      "Bikayi, Shoopy and DM2Buy itself are genuinely free to start. oBizee has 0 SUBSCRIPTION, 0 SETUP FEE and 0 DOMAIN COST too, with shipping and payments built in that free catalog tools don't have — see Pricing for the simple structure once you're actually selling.",
    answer:
      "If you want a DM2Buy alternative that stays ₹0 no matter what, Bikayi's free-forever tier, Shoopy's free tier, Dukaan's free plan and DM2Buy's own core catalog all genuinely qualify — with the tradeoff that shipping and payment gateway costs are yours to add separately, and inventory depth is limited. oBizee is not a ₹0-forever tool, but there is 0 SUBSCRIPTION, 0 SETUP FEE, and 0 CHARGE for the custom domain (see Pricing for what applies once you're actually selling) — so for a store with real orders coming in, oBizee is usually the cheaper total once you count what a 'free' plan makes you pay for elsewhere, and it comes with shipping and payments built in from day one. SmartBiz by Amazon and Instamojo also offer free-to-start plans worth knowing.",
    whyLeave: [
      "Free plans usually mean you add a separate courier account and pay per shipment anyway.",
      "Payment gateway fees are not included in a 'free' plan — you open and reconcile that account yourself.",
      "No inventory or variant depth once you are tracking real stock, not just a catalog.",
      "Nothing for bringing customers back — retention tooling is rarely on the free tier.",
    ],
    options: [OBIZEE_FREE, DM2BUY_FREE_SUBJECT, BIKAYI, SHOOPY, DUKAAN, SMARTBIZ, INSTAMOJO],
    obizeeBadge: "Best value once you're actually selling",
    faqs: [
      {
        question: "What is the most free DM2Buy alternative?",
        answer:
          "For a store that costs ₹0 forever regardless of what you sell, Bikayi's free-forever tier, Shoopy's free tier, Dukaan's free plan and DM2Buy's own core catalog are the genuine options — each with shipping and payment gateway costs left for you to add separately. If you want ₹0 until you actually make a sale, oBizee charges nothing until your store has taken ₹50,000 in orders, and its simple, transparent structure after that (see Pricing) is usually the cheaper real-world total.",
      },
      {
        question: "Is oBizee actually free?",
        answer:
          "oBizee charges nothing until your store has taken ₹50,000 in orders and, after that, 0 SUBSCRIPTION, 0 SETUP FEE and 0 CHARGE for your custom domain — see Pricing for the simple structure that applies once you're actually selling. It is not a ₹0-forever catalog tool like DM2Buy; it is a full store with shipping and payments built in, priced so you only pay once you are actually making money.",
      },
      {
        question: "Which free DM2Buy alternative has same-day delivery in India?",
        answer:
          "None of the free-tier tools do. oBizee is the only platform in this comparison with same-day hyperlocal delivery built in, through Borzo and Shadowfax, and it's available from your first order — trial or not.",
      },
      {
        question: "Which DM2Buy alternative has a free custom domain?",
        answer:
          "oBizee maps your custom domain for free, including DNS and SSL, with no paid plan gating it. Bikayi and Dukaan tie a free domain to their paid yearly plans — check that specifically before assuming a 'free' plan includes your own domain.",
      },
    ],
  },
  {
    slug: "obizee-alternatives",
    datePublished: "2026-08-31",
    dateModified: "2026-08-31",
    rival: "oBizee",
    title: "oBizee Alternatives for Indian Sellers (2026)",
    metaTitle: "oBizee Alternatives for Indian Sellers in 2026 — Compared Honestly",
    metaDescription:
      "Looking for an oBizee alternative? An honest comparison with Shopify, Dukaan, Bikayi, Instamojo and DM2Buy — including exactly where each one beats oBizee, and where it doesn't.",
    answer:
      "If you are looking for an oBizee alternative, the honest reasons are usually one of three: you want Shopify's app and theme marketplace for international selling, you want Bikayi or Dukaan's larger existing user base, or you only need a free catalog link and DM2Buy is genuinely enough for that. Each is reviewed below on its real strengths, not talked down. For Indian sellers shipping physical products who want shipping, payments, inventory and a mapped custom domain included, with 0 subscription, 0 setup fee and no cap on products, oBizee remains the strongest fit — but if your use case matches one of the three above, the alternative is worth it, and this page says so plainly.",
    whyLeave: [
      "You need Shopify's app ecosystem for a specific integration, or you're selling internationally.",
      "You want an established community and a larger existing user base — Bikayi and Dukaan have been around longer.",
      "You only need a free shareable catalog link with no shipping or payments — DM2Buy already does that.",
      "You want a large theme marketplace rather than oBizee's four templates.",
    ],
    options: [OBIZEE_INCUMBENT, SHOPIFY, DUKAAN, BIKAYI, INSTAMOJO, DM2BUY],
    obizeeBadge: "Why most sellers stay",
    faqs: [
      {
        question: "Is there a better alternative to oBizee?",
        answer:
          "Depends what you need. Shopify has a bigger app ecosystem and better international selling. Bikayi and Dukaan have a larger existing user base. DM2Buy is genuinely free if all you need is a catalog link. None of them combine 0 subscription, 0 setup fee, a free mapped custom domain, unlimited products, and built-in shipping (including same-day hyperlocal) and payments the way oBizee does for Indian sellers shipping physical products — that is the specific case oBizee is built for.",
      },
      {
        question: "Why do sellers switch away from oBizee?",
        answer:
          "Mostly the three reasons above: needing Shopify's app marketplace, wanting a bigger existing community, or only ever needing a free catalog link. oBizee is newer than Shopify or Dukaan and has four storefront templates rather than a large theme marketplace — real, current limitations, stated plainly rather than hidden.",
      },
      {
        question: "Does oBizee lock you in if you want to leave?",
        answer:
          "No standing lock-in beyond what building on any platform involves: there is no subscription to cancel because there isn't one, and no annual contract. Products, orders and customer data are yours.",
      },
      ...commonFaq("oBizee"),
    ],
  },
];

export const getAlternativesPage = (slug: string) =>
  ALTERNATIVES_PAGES.find((p) => p.slug === slug);
