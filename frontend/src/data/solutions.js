// /data/solutions.js
export const solutions = [
  {
    id: 1,
    title: "Product Authentication & Anti-Counterfeiting",
    subtitle: "Protect Your Brand, Build Customer Trust",
    description:
      "Combat counterfeits and unauthorized distribution with tamper-evident, encrypted QR codes. Customers verify authenticity instantly while you collect first-party data.",
    detailedDescription:
      "Combat counterfeits and unauthorized product distribution with tamper-evident QR codes and secure verification logic. Customers scan a product to instantly verify its authenticity, and you collect first-party data in the process.",
    icon: "Shield",
    benefits: [
      "Encrypted QR authentication",
      "Unique code mapping for every SKU",
      "Detect duplicate or fraudulent scans",
      "Customer trust signal at point of purchase",
    ],
    useCases: [
      "Premium goods",
      "Beauty & cosmetics",
      "Spare parts & components",
    ],
    qrCompliance: {
      title: "QR Compliance – Agro & Pharma",
      description:
        "Meet regulatory traceability and serialization requirements for agrochemical and pharmaceutical products. Our compliant QR codes enable secure product identification, batch traceability, and instant verification across the supply chain.",

      features: [
        "Regulatory-ready QR serialization for pharma and agro products",
        "Batch, lot and SKU-level traceability",
        "Distributor, retailer and inspector verification scans",
        "Compliance-ready audit logs and reporting",
      ],

      industries: [
        "Pharmaceutical manufacturers",
        "Agrochemical & fertilizer brands",
        "Seed producers",
        "Drug distributors",
      ],
    },

    path: "/solutions/anti-counterfeiting",
  },
  {
    id: 2,
    title: "Track & Trace Platform",
    subtitle: "Real-Time Supply Chain Visibility",
    description:
      "Monitor product movement from production to shelf with QR/RFID-enabled tracking. Centralized dashboard for logistics events, diversion alerts, and compliance.",
    detailedDescription:
      "Stay ahead of operational risks and compliance mandates with our QR/RFID-enabled Track & Trace solution. Monitor product movement from production floor to retailer shelf. Gain transparent visibility into logistics events, distribution paths, and delivery confirmations — all in one centralized dashboard.",
    icon: "PackageCheck",
    benefits: [
      "Live product location & scan data",
      "Diversion alerts & anomaly detection",
      "Regulatory compliance reporting",
      "API integrations with 3PL, ERP & logistics partners",
    ],
    idealFor: ["FMCG", "Pharmaceuticals", "Beverages", "Electronics"],
    path: "/solutions/track-trace",
  },
  {
    id: 3,
    title: "Customer Engagement & Loyalty Engine",
    subtitle: "Turn Scans into Repeat Sales",
    description:
      "Convert buyers into loyal customers with QR-triggered campaigns, WhatsApp/SMS rewards, cashback, scratch-to-win, re-order nudges, and feedback incentives.",
    detailedDescription:
      "Convert one-time buyers into lifetime customers with targeted campaigns delivered via QR scan triggers, WhatsApp & SMS workflows. Reward customers with cashback, scratch-to-win coupons, restocking nudges, feedback incentives and more.",
    icon: "HeartHandshake",
    benefits: [
      "Dynamic campaign automation",
      "WhatsApp & SMS integration",
      "Loyalty tiers & reward triggers",
      "Feedback and review rewards",
      "Re-order and restock notifications",
    ],
    outcome: [
      "Increased repeat purchase frequency",
      "Better brand affinity",
      "Deeper customer lifecycle insights",
    ],
    path: "/solutions/customer-engagement",
  },
  {
    id: 4,
    title: "Retail Push & Distributor Intelligence",
    subtitle: "Smarter Retail Decisions With Scan Data",
    description:
      "Gain high-resolution insights into sell-through rates, inventory velocity, channel performance, and regional trends — no extra hardware needed.",
    detailedDescription:
      "Get high-resolution data from retailers and distributors via QR scans. Understand sell-through rates, inventory velocity, channel performance and regional trends — all without hardware installations.",
    icon: "BarChart3",
    capabilities: [
      "Retail performance dashboards",
      "SKU & batch analytics",
      "Distributor scorecards",
      "Real-time sales signals",
    ],
    path: "/solutions/retail-intelligence",
  },
  {
    id: 5,
    title: "Digital Warranty Management",
    subtitle: "Simplify Warranty Registration & Service",
    description:
      "Replace paper warranties with QR-enabled digital registration. Customers activate warranty in seconds while you capture verified product ownership data.",
    detailedDescription:
      "Eliminate paper warranty cards and manual registrations with a seamless digital warranty platform. Customers simply scan a QR code on the product or packaging to activate their warranty instantly. Capture verified ownership data, streamline service requests, and reduce fraud with a centralized warranty management dashboard.",
    icon: "ClipboardCheck",
    benefits: [
      "Instant QR-based warranty activation",
      "Verified product ownership records",
      "Centralized warranty and service tracking",
      "Reduced fraudulent claims",
      "Automated reminders for warranty status & service",
    ],
    useCases: [
      "Consumer electronics",
      "Home appliances",
      "Industrial equipment",
      "Automotive parts",
    ],
    path: "/solutions/digital-warranty",
  },
];
