// /data/solutions.js
export const solutions = [
  {
    id: 1,
    number: "01",
    title: "Product Authentication & Anti-Counterfeiting",
    subtitle: "Protect Your Brand, Build Customer Trust",
    description:
      "Combat counterfeits and unauthorized distribution with tamper-evident, encrypted QR codes. Customers verify authenticity instantly while you collect first-party data.",
    detailedDescription:
      "Combat counterfeits and unauthorized product distribution with tamper-evident QR codes and secure verification logic. Customers scan a product to instantly verify its authenticity, and you collect first-party data in the process.",
    icon: "Shield",
    stats: {
      value: "99.8%",
      label: "Counterfeit Detection",
    },
    metrics: [
      { label: "Scans Secured", value: "100M+" },
      { label: "Scan Latency", value: "< 120ms" },
      { label: "Duplicate Rejection", value: "100%" },
    ],
    orbitNodes: [
      "Encrypted QR",
      "Tamper Evident",
      "Global Sync",
      "Instant Verification",
    ],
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
    number: "02",
    title: "Track & Trace Platform",
    subtitle: "Real-Time Supply Chain Visibility",
    description:
      "Monitor product movement from production to shelf with QR/RFID-enabled tracking. Centralized dashboard for logistics events, diversion alerts, and compliance.",
    detailedDescription:
      "Stay ahead of operational risks and compliance mandates with our QR/RFID-enabled Track & Trace solution. Monitor product movement from production floor to retailer shelf. Gain transparent visibility into logistics events, distribution paths, and delivery confirmations — all in one centralized dashboard.",
    icon: "PackageCheck",
    stats: {
      value: "100%",
      label: "Supply Chain Visibility",
    },
    metrics: [
      { label: "Event Sync", value: "Sub-Second" },
      { label: "Diversion Alerts", value: "Instant" },
      { label: "ERP Integration", value: "SAP Ready" },
    ],
    orbitNodes: [
      "Factory Floor",
      "3PL Network",
      "Retail Shelf",
      "Live Telemetry",
    ],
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
    number: "03",
    title: "Customer Engagement & Loyalty Engine",
    subtitle: "Turn Scans into Repeat Sales",
    description:
      "Convert buyers into loyal customers with QR-triggered campaigns, WhatsApp/SMS rewards, cashback, scratch-to-win, re-order nudges, and feedback incentives.",
    detailedDescription:
      "Convert one-time buyers into lifetime customers with targeted campaigns delivered via QR scan triggers, WhatsApp & SMS workflows. Reward customers with cashback, scratch-to-win coupons, restocking nudges, feedback incentives and more.",
    icon: "HeartHandshake",
    stats: {
      value: "4.2x",
      label: "Repeat Scan Lift",
    },
    metrics: [
      { label: "Loyalty Opt-In", value: "45%" },
      { label: "Campaign ROI", value: "3.8x" },
      { label: "First-Party Data", value: "100% Owned" },
    ],
    orbitNodes: [
      "WhatsApp Flow",
      "Cashback Rewards",
      "Smart Nudges",
      "Dynamic Retargeting",
    ],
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
    number: "04",
    title: "Digital Warranty Management",
    subtitle: "Simplify Warranty Registration & Service",
    description:
      "Replace paper warranties with QR-enabled digital registration. Customers activate warranty in seconds while you capture verified product ownership data.",
    detailedDescription:
      "Eliminate paper warranty cards and manual registrations with a seamless digital warranty platform. Customers simply scan a QR code on the product or packaging to activate their warranty instantly. Capture verified ownership data, streamline service requests, and reduce fraud with a centralized warranty management dashboard.",
    icon: "ClipboardCheck",
    stats: {
      value: "3 sec",
      label: "Instant Activation",
    },
    metrics: [
      { label: "Fraud Reduction", value: "92%" },
      { label: "Auto-Approval", value: "88%" },
      { label: "Paperless Rate", value: "100%" },
    ],
    orbitNodes: [
      "Zero Paperwork",
      "Serial Binding",
      "Fraud Shield",
      "Automated Service",
    ],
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
  {
    id: 5,
    number: "05",
    title: "AI Dashboard",
    subtitle: "Predictive Intelligence & Real-Time Analytics",
    description:
      "Centralized AI command center analyzing scan telemetry, forecasting demand, detecting counterfeit spikes, and delivering automated risk alerts.",
    detailedDescription:
      "Empower your enterprise with machine-learning-driven analytics across the entire supply chain. Our AI Dashboard detects anomalies, monitors scan velocities across territories, predicts regional inventory demand, and generates real-time threat intelligence with proactive automated alerts.",
    icon: "Sparkles",
    stats: {
      value: "99.4%",
      label: "Predictive Precision",
    },
    metrics: [
      { label: "Threat Scoring", value: "Real-Time" },
      { label: "Model Accuracy", value: "99.4%" },
      { label: "Territory Heatmap", value: "Live Sync" },
    ],
    orbitNodes: [
      "Anomaly Detection",
      "Velocity Heatmaps",
      "Risk Radar",
      "Autonomous Alerts",
    ],
    benefits: [
      "AI anomaly & counterfeit cluster detection",
      "Predictive demand & inventory velocity forecasting",
      "Geographic scan heatmaps & territory intelligence",
      "Automated threat alerts & real-time telemetry",
      "Custom executive KPI reports and data exports",
    ],
    useCases: [
      "Enterprise brands",
      "Global supply chain operations",
      "Loss prevention & security teams",
      "Executive leadership",
    ],
    path: "/solutions/ai-dashboard",
  },
];
