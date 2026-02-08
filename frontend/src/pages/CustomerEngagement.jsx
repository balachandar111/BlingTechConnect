import { motion } from "framer-motion";
import { useEffect } from "react";
import CTASection from "../components/CTASection";

export default function CustomerEngagement() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const campaigns = [
    {
      title: "Launch Campaigns",
      description: "Create targeted campaigns at the point of verification",
      icon: "📢",
    },
    {
      title: "Rewards Program",
      description: "Incentivize product verification with loyalty rewards",
      icon: "🎁",
    },
    {
      title: "Consumer Analytics",
      description: "Understand customer behavior and preferences",
      icon: "📊",
    },
    {
      title: "Real-time Insights",
      description: "Monitor engagement metrics and conversion rates",
      icon: "📈",
    },
  ];

  const insights = [
    "Consumer demographics and preferences",
    "Product authentication rates",
    "Popular verification channels",
    "Campaign effectiveness metrics",
    "Geographic distribution patterns",
    "Repeat verification trends",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Customer Engagement
          </motion.h1>
          <motion.p
            className="text-2xl text-gray-600 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Build deeper relationships with your customers through intelligent
            engagement
          </motion.p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Transform Verification into Engagement
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-4">
              Every product verification is an opportunity to engage with your
              customer. BlingTech's customer engagement platform turns
              authentication moments into valuable interactions.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              Reward consumers, gather insights, and build brand loyalty through
              intelligent engagement campaigns.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Campaign Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Engagement Features
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {campaigns.map((campaign, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl p-8 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="text-4xl mb-4">{campaign.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {campaign.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {campaign.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Consumer Insights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Consumer Analytics
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {insights.map((insight, idx) => (
              <motion.div
                key={idx}
                className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <svg
                    className="w-6 h-6 text-blue-600 shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-lg text-gray-700 font-semibold">
                    {insight}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dashboard UI */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Engagement Dashboard
          </motion.h2>

          <motion.div
            className="bg-linear-to-br from-blue-100 to-indigo-100 rounded-xl p-12 border-2 border-blue-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <p className="text-sm text-gray-600 mb-2">Campaign Reach</p>
                  <div className="text-3xl font-bold text-blue-600">2.4M</div>
                  <p className="text-xs text-green-600 mt-2">
                    ↑ 23% vs last month
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <p className="text-sm text-gray-600 mb-2">Engagement Rate</p>
                  <div className="text-3xl font-bold text-indigo-600">
                    42.3%
                  </div>
                  <p className="text-xs text-green-600 mt-2">
                    ↑ 12% vs last month
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <p className="text-sm text-gray-600 mb-2">Rewards Claimed</p>
                  <div className="text-3xl font-bold text-blue-600">18.5K</div>
                  <p className="text-xs text-green-600 mt-2">
                    ↑ 35% vs last month
                  </p>
                </div>
              </div>

              {/* Campaign Performance */}
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <p className="text-lg font-bold text-gray-900 mb-4">
                  Top Campaigns
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Summer Rewards</span>
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: "85%" }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      85%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Loyalty Program</span>
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{ width: "72%" }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      72%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Referral Bonus</span>
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: "58%" }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      58%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        headline="Engage Customers at Every Touchpoint"
        subtext="Build loyalty and gather insights through intelligent customer engagement"
        primaryCta="Launch a Campaign"
        primaryLink="/contact"
      />
    </div>
  );
}
