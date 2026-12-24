// src/data/quickCommerce.js
// Single source of truth for every Quick Commerce page.
// Edit copy here — no need to touch the page components.

export const qcCrumb = { label: "Quick Commerce", to: "/quick-commerce" };

export const qcLinks = [
  { label: "Overview", to: "/quick-commerce" },
  { label: "Services", to: "/quick-commerce/services" },
  { label: "Platforms", to: "/quick-commerce/platforms" },
  { label: "Pricing", to: "/quick-commerce/pricing" },
  { label: "How We Work", to: "/quick-commerce/how-we-work" },
];

// BlingTech's own contact details (same as the site footer / sticky buttons).
export const qcContact = {
  whatsapp:
    "https://wa.me/917871190213?text=Hello%2C%20I%20would%20like%20to%20go%20live%20on%20quick%20commerce",
  email: "support@blingreward.com",
  phone: "+91 7871190213",
};

// Facts only — swap in your own verified client numbers when you have them.
export const qcStats = [
  { value: 10, suffix: " min", label: "Typical delivery promise on leading platforms" },
  { value: 3, suffix: "", label: "Major platforms we optimize for" },
  { value: 7, suffix: "", label: "Growth levers covered end-to-end" },
  { value: 1, suffix: "", label: "Team managing all your platforms" },
];

export const qcWhatIs = {
  title: "What is",
  highlight: "Quick Commerce?",
  body: [
    "Quick commerce (Q-commerce) is the next stage of e-commerce: groceries, personal care, electronics and everyday essentials delivered in minutes from nearby dark stores instead of days from a distant warehouse.",
    "For brands, it is a different game. Shelf space is digital and limited, the visitor decides in seconds, and stock must be in the right dark store at the right time. Winning needs catalog, inventory, pricing and ads working together.",
  ],
  points: [
    "Shoppers buy on impulse and on repeat",
    "Visibility is decided by search, rank and in-app ads",
    "Availability at the dark store decides conversion",
    "Pricing and promotions move faster than on marketplaces",
  ],
};

export const qcServices = [
  {
    slug: "onboarding-catalog",
    icon: "Store",
    title: "Platform Onboarding & Catalog Optimization",
    short: "Get listed correctly and found faster.",
    description:
      "We handle vendor onboarding and build catalog pages that rank and convert: clean titles, structured attributes, compliant images and the right category mapping.",
    bullets: [
      "Vendor registration & documentation support",
      "Title, attribute and keyword optimization",
      "Image and content guidelines per platform",
      "Category mapping & listing health checks",
    ],
  },
  {
    slug: "assortment-planning",
    icon: "Boxes",
    title: "Dark Store Assortment Planning",
    short: "Right SKUs in the right dark stores.",
    description:
      "Not every SKU belongs in every city. We help decide which products to push where, based on demand patterns, pack sizes and local competition.",
    bullets: [
      "City and dark-store level SKU selection",
      "Pack-size and variant strategy",
      "New launch and hero SKU planning",
      "Range gap and competitor analysis",
    ],
  },
  {
    slug: "inventory-warehouse",
    icon: "Warehouse",
    title: "Warehouse & Inventory Management",
    short: "Stay in stock, avoid stock-outs.",
    description:
      "Availability is the biggest conversion driver. We plan replenishment, track fill rates and keep your supply aligned with platform appointment and PO cycles.",
    bullets: [
      "PO, appointment and ASN coordination",
      "Fill-rate and stock-out monitoring",
      "Replenishment and demand forecasting",
      "Warehouse and mother-hub alignment",
    ],
  },
  {
    slug: "pricing-promotions",
    icon: "Tags",
    title: "Pricing & Promotion Strategy",
    short: "Protect margin while winning the basket.",
    description:
      "We design pricing ladders, offers and combos that lift conversion without eroding margin, and track compliance across platforms.",
    bullets: [
      "MRP, selling price and margin modelling",
      "Offers, combos and bundle design",
      "Platform co-funded promotion planning",
      "Price parity and compliance tracking",
    ],
  },
  {
    slug: "ads-visibility",
    icon: "Megaphone",
    title: "Ad Campaign Optimization",
    short: "Buy visibility where shoppers decide.",
    description:
      "In-app search and banner ads drive discovery. We plan keywords, budgets and bids, then optimize against return on ad spend, not just clicks.",
    bullets: [
      "Keyword, category and banner campaigns",
      "Budget, bid and placement optimization",
      "Organic vs paid share-of-voice tracking",
      "ROAS and incrementality reporting",
    ],
  },
  {
    slug: "fulfillment-lastmile",
    icon: "Truck",
    title: "Fulfillment & Last-Mile Alignment",
    short: "Smooth handover from your warehouse to the dark store.",
    description:
      "We align packing, labelling, documentation and transport with each platform's rules so inbound stock is accepted first time.",
    bullets: [
      "Packing, labelling and invoice compliance",
      "Courier and appointment scheduling",
      "GRN and rejection root-cause analysis",
      "Returns and expiry handling",
    ],
  },
  {
    slug: "analytics-growth",
    icon: "LineChart",
    title: "Performance Analytics & Growth Insights",
    short: "One dashboard across every platform.",
    description:
      "We bring sales, availability, ads and pricing data from all platforms into a single view, then turn it into a weekly action list.",
    bullets: [
      "Unified multi-platform dashboard",
      "Sales, share and availability tracking",
      "Weekly and monthly growth reviews",
      "Actionable recommendations, not just reports",
    ],
  },
];

export const qcPlatforms = [
  {
    slug: "blinkit", name: "Blinkit", logo: "/assets/blinkit.png", blurb: "Largest 10-minute network. Highest metro reach.",
    tagline: "Scale on one of India's largest quick-commerce platforms.",
    overview: "Blinkit rewards brands that keep strong availability, sharp catalog quality and well-run ads. We manage the full cycle so your SKUs stay visible and in stock across cities.",
    focus: ["Catalog quality and search ranking", "City-wise availability and fill rate", "In-app search and banner ad campaigns", "Offer and combo planning"],
  },
  {
    slug: "zepto", name: "Zepto", logo: "/assets/zepto.png", blurb: "Young audience. Great for new launches.",
    tagline: "Win the fast-moving, impulse-driven Zepto shopper.",
    overview: "Zepto shoppers browse fast and buy often. We help you earn shelf position with the right assortment, pricing and promotions, and keep dark stores replenished on time.",
    focus: ["Hero SKU and new launch strategy", "Dark-store assortment mapping", "Pricing, discounts and bundles", "Ad spend efficiency and ROAS"],
  },
  {
    slug: "instamart", name: "Swiggy Instamart", logo: "/assets/swiggy.png", blurb: "Deep pantry SKUs. Loyal repeat behaviour.",
    tagline: "Tap into the Swiggy ecosystem with a disciplined growth plan.",
    overview: "Instamart sits inside a large food-delivery user base. We build visibility with optimized listings, coordinated promotions and reliable supply so you convert that traffic.",
    focus: ["Listing optimization and compliance", "Cross-category visibility planning", "Promotion and offer calendars", "Inbound documentation and GRN success"],
  },
  {
    slug: "bigbasket", name: "BigBasket", logo: null, blurb: "Full-basket buyers. Strong average order value.",
    tagline: "Reach planned, full-basket shoppers on BigBasket.",
    overview: "BigBasket customers shop for the whole month as well as for top-ups. We help you list the right pack sizes, price for basket building and keep supply steady.",
    focus: ["Pack-size and variant strategy", "Basket-building offers and combos", "Catalog and content compliance", "Replenishment planning"],
  },
  {
    slug: "jiomart", name: "JioMart", logo: null, blurb: "Wide tier-2 and tier-3 footprint.",
    tagline: "Extend your reach beyond the metros with JioMart.",
    overview: "JioMart opens up cities that other platforms reach less deeply. We help you adapt assortment and pricing for these markets and manage onboarding end to end.",
    focus: ["Tier-2 / tier-3 assortment planning", "Onboarding and documentation", "Regional pricing strategy", "Supply and logistics alignment"],
  },
  {
    slug: "amazon-fresh", name: "Amazon Fresh", logo: "/assets/amazon.png", blurb: "Prime-backed reach. Clean analytics.",
    tagline: "Use Amazon's reach and reporting for grocery growth.",
    overview: "Amazon Fresh combines Prime-backed traffic with detailed reporting. We help you build rich listings, run ads and use the data to guide pricing and stock decisions.",
    focus: ["Rich listing and A+ content", "Sponsored ads management", "Reporting and insight reviews", "Inventory and fulfilment planning"],
  },
];

export const qcProcess = [
  {
    icon: "SearchCheck",
    title: "Audit",
    text: "We review your current listings, availability, pricing and ad performance on each platform.",
  },
  {
    icon: "Compass",
    title: "Plan",
    text: "We set goals, pick hero SKUs and cities, and agree pricing, promotion and ad plans.",
  },
  {
    icon: "Rocket",
    title: "Launch",
    text: "We onboard, fix catalogs, line up inventory and switch on campaigns.",
  },
  {
    icon: "BarChart3",
    title: "Optimize",
    text: "We review data every week, adjust bids, offers and stock, and report what changed.",
  },
  {
    icon: "TrendingUp",
    title: "Scale",
    text: "We expand to more cities, SKUs and platforms once the numbers prove out.",
  },
];

export const qcEngagement = [
  {
    icon: "Rocket",
    title: "Launch Package",
    text: "Best for brands new to quick commerce. Onboarding, catalog build and first campaigns.",
  },
  {
    icon: "Layers",
    title: "Managed Growth",
    text: "Ongoing management of listings, inventory, pricing and ads with weekly reviews.",
  },
  {
    icon: "Puzzle",
    title: "Modular Support",
    text: "Pick only what you need, such as ads management or inventory planning.",
  },
];

export const qcWhyUs = [
  { icon: "Zap", title: "Built for speed", text: "Quick commerce changes daily. Our weekly rhythm keeps you ahead." },
  { icon: "Database", title: "Technology-led", text: "Our product and ERP experience means cleaner data and fewer manual errors." },
  { icon: "ShieldCheck", title: "Brand-safe", text: "Pricing parity, listing integrity and compliance are tracked, not assumed." },
  { icon: "Users", title: "One accountable team", text: "A single point of contact across platforms instead of three separate vendors." },
];

export const qcFaqs = [
  { q: "How long does it take to go live?", a: "Most onboarding projects target about 21 days once the required documents and product information are ready. Platform review times can vary." },
  { q: "What documents do I need?", a: "Most brands need GST, FSSAI where applicable, brand authorization, product and packaging information, and warehouse KYC. We confirm the exact checklist during the audit." },
  { q: "What if a platform rejects my brand?", a: "Rejections are usually about documentation rather than the product. We prepare the re-application or appeal and fix the issues in the same sprint." },
  { q: "Can you manage multiple platforms at once?", a: "Yes. Most brands start with one or two platforms and add more once the first is stable. We can coordinate all six for larger brands." },
  { q: "Do you guarantee approval?", a: "No agency can guarantee a platform's approval. We prepare the application, resolve documentation issues and manage re-application or appeal where available." },
  { q: "Do you handle the complete onboarding process?", a: "Yes. We manage documentation checks, catalog preparation, pricing, warehouse mapping, submissions and launch coordination. Your team provides accurate business and product documents." },
  { q: "What happens after my products go live?", a: "We can continue with ads, search optimization, reviews, availability, pricing and monthly growth planning. Growth support is month to month." },
];

/* ------------------------------------------------------------------ */
/* Landing page content                                                */
/* ------------------------------------------------------------------ */

export const qcHero = {
  eyebrow: "Quick commerce partner",
  title: "Go live on quick",
  title2: "commerce.",
  accent: "Fast. Priced honestly.",
  subtitle:
    "End-to-end onboarding, ads and growth for Indian D2C and FMCG brands on Blinkit, Zepto, Swiggy Instamart, BigBasket, JioMart and Amazon Fresh. A clear timeline from day one, not vague promises.",
  trust: ["No long-term contracts", "Quick response", "End-to-end support"],
};

// Illustrative numbers for the hero mockup only. Replace with verified data.
export const qcOpsMock = {
  product: "Sample Protein Wafers",
  variant: "Chocolate · 50 g",
  price: "₹149",
  sales: "₹12,48,000",
  orders: "12,432",
  gmv: "₹2.1 Cr+",
  golive: "21 days",
};

export const qcPillars = [
  { n: "01", icon: "Store", title: "Platform Listing", tag: "Get listed. Get compliant. Get live.",
    text: "GST, FSSAI, brand approvals, catalog creation, SKU setup, pricing, platform requirements and onboarding.",
    chips: ["GST", "FSSAI", "Brand approval", "Catalog"] },
  { n: "02", icon: "Megaphone", title: "Ads & Promotions", tag: "Get seen where buyers are shopping.",
    text: "Sponsored products, search placements, banner campaigns, promotions, bid management and campaign optimization.",
    chips: ["Ad", "Clicks", "Orders", "Revenue"] },
  { n: "03", icon: "Warehouse", title: "Availability & Growth", tag: "Stay in stock. Win more of the shelf.",
    text: "Inventory coordination, dark-store availability, replenishment, assortment, pricing and city-level expansion.",
    chips: ["Dark store", "Stock", "Orders", "Growth"] },
];

export const qcSteps = [
  { n: "01", title: "Free audit", text: "A 45-minute call. We review your category, competitors and pricing across platforms." },
  { n: "02", title: "Documentation", text: "GST, FSSAI, brand authorization and warehouse KYC. We drive it end to end." },
  { n: "03", title: "Go live", text: "Catalog live, prices set, inventory synced. Our target is around day 21." },
  { n: "04", title: "Grow", text: "Ads, search, reviews and a monthly plan reviewed with you. No lock-in." },
];

// Illustrative ticker. Replace with verified client data before launch.
export const qcLiveNow = [
  { platform: "Blinkit", count: 12 },
  { platform: "Zepto", count: 8 },
  { platform: "Swiggy Instamart", count: 16 },
  { platform: "BigBasket", count: 10 },
  { platform: "JioMart", count: 6 },
  { platform: "Amazon Fresh", count: 9 },
];

export const qcSignature = {
  day: 19,
  title: "Live on Blinkit, Zepto and Instamart.",
  note: "Every plan comes with a real day count, not an inflated timeline.",
  milestones: [
    { day: "Day 01", label: "Audit" },
    { day: "Day 05", label: "Documents" },
    { day: "Day 12", label: "Platform approval" },
    { day: "Day 19", label: "Live" },
  ],
};

// Sample entries. Replace with real, permissioned client quotes.
export const qcTestimonials = [
  { sample: true, quote: "Replace this with a real client quote about onboarding speed.", role: "Founder, snack brand" },
  { sample: true, quote: "Replace this with a real client quote about honest advice on ad spend.", role: "Co-founder, beverage brand" },
];


// Prices are intentionally NOT filled in. Set them to your own rates.
export const qcPricing = [
  { name: "Onboarding", price: "Custom quote", unit: "one-time, per platform", popular: false,
    features: ["GST, FSSAI and brand authorization support", "Catalog with keyword-mapped titles", "City-level pricing setup", "Warehouse KYC and inventory sync", "Rejection handling included"] },
  { name: "Growth", price: "Custom quote", unit: "monthly retainer", popular: true,
    features: ["All platforms you are live on", "Daily bid and keyword management", "Banner and category-page buys", "Weekly WhatsApp update", "Monthly readable report"] },
  { name: "Full Stack", price: "Custom quote", unit: "monthly retainer", popular: false,
    features: ["Everything in Onboarding and Growth", "Search and review generation", "Off-platform demand campaigns", "Dedicated account lead", "Priority WhatsApp support"] },
];

export const qcPrinciples = [
  { icon: "Tags", title: "No GMV cut", text: "Flat fees, never a percentage of your revenue." },
  { icon: "ShieldCheck", title: "No lock-in", text: "Growth plans run month to month." },
  { icon: "Database", title: "No hidden fees", text: "Platform fees are paid by you at cost." },
  { icon: "SearchCheck", title: "Free audit first", text: "We tell you what we would do before you pay." },
];

