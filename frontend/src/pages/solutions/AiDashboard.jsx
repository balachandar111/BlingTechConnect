// src/pages/solutions/AiDashboard.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Sparkles,
  BarChart3,
  TrendingUp,
  ShieldAlert,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  Activity,
  LineChart,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";
import { Helmet } from "react-helmet-async";
import bannerImg from "/assets/blingreward-dashboard-1.png";

let solution = solutions.find((s) => s.path === "/solutions/ai-dashboard");

if (!solution) {
  solution = {
    title: "AI Dashboard",
    subtitle: "Predictive Intelligence & Real-Time Analytics",
    description:
      "Centralized AI command center analyzing scan telemetry, forecasting demand, detecting counterfeit spikes, and delivering automated risk alerts.",
    detailedDescription:
      "Empower your enterprise with machine-learning-driven analytics across the entire supply chain. Our AI Dashboard detects anomalies, monitors scan velocities across territories, predicts regional inventory demand, and generates real-time threat intelligence with proactive automated alerts.",
    icon: "Sparkles",
    benefits: [
      "AI anomaly & counterfeit cluster detection",
      "Predictive demand & inventory velocity forecasting",
      "Geographic scan heatmaps & territory intelligence",
      "Automated threat alerts & real-time telemetry",
      "Custom executive KPI reports and data exports",
    ],
  };
}

const keyFeatures = [
  {
    icon: ShieldAlert,
    title: "Real-Time Anomaly Scoring",
    desc: "Machine learning models identify duplicate scans, geographical mismatches, and spoofing attempts within milliseconds.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Inventory Demand",
    desc: "Forecast consumer sell-through velocity across retail locations, preventing stockouts and overstock scenarios.",
  },
  {
    icon: Activity,
    title: "Live Territory Heatmaps",
    desc: "Visualize product engagement across states, cities, and pin codes with high-precision geographic telemetry.",
  },
  {
    icon: LineChart,
    title: "Automated Executive Reports",
    desc: "Receive proactive digests and KPI dashboards delivering actionable recommendations to leadership.",
  },
];

export default function AiDashboard() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>AI Dashboard & Predictive Analytics | BlingTech</title>
        <meta
          name="description"
          content="Centralized AI command center delivering real-time anomaly detection, predictive demand forecasting, and geographic scan telemetry."
        />
      </Helmet>

      <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 border border-brand-200 px-3.5 py-1.5 text-xs font-semibold text-brand-700 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                Next-Gen Intelligence Platform
              </div>

              <h1 className="text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
                AI Dashboard & Predictive Intelligence
              </h1>

              <p className="mt-4 text-xl font-medium text-accent-copy">
                {solution.subtitle}
              </p>

              <p className="mt-5 text-base lg:text-lg text-muted leading-relaxed">
                {solution.detailedDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="btn btn-primary inline-flex items-center gap-2"
                >
                  Schedule an AI Demo
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#features"
                  className="btn btn-outline"
                >
                  Explore Capabilities
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-line shadow-2xl bg-ink/5 p-2 lg:p-4">
                <img
                  src={bannerImg}
                  alt="AI Dashboard Preview"
                  className="w-full h-auto rounded-2xl object-cover shadow-soft"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-surface-2/40 border-y border-line">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
              Core Capabilities
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-4">
              Intelligence Engineered for Global Scale
            </h2>
            <p className="text-muted mt-3">
              Automate loss prevention, streamline inventory decisions, and unlock actionable customer insights from every scan event.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyFeatures.map((f, i) => {
              const IconComp = f.icon;
              return (
                <div
                  key={i}
                  className="bg-surface rounded-2xl border border-line p-6 shadow-soft hover:shadow-lift hover:border-brand-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 grid place-items-center mb-5">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Unleash AI Across Your Product Ecosystem?"
        subtitle="Book a consultation with our solutions engineering team today."
      />
    </>
  );
}

