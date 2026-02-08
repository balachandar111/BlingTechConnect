import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function VerificationWidget() {
  const [activeTab, setActiveTab] = useState("app");
  const [code, setCode] = useState("");

  const tabs = [
    { id: "app", label: "App", icon: "📱" },
    { id: "whatsapp", label: "WhatsApp", icon: "💬" },
    { id: "web", label: "Web", icon: "🌐" },
    { id: "sms", label: "SMS", icon: "📞" },
  ];

  const handleVerify = () => {
    if (code.trim()) {
      alert(`Verifying code: ${code}`);
      setCode("");
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-2xl p-8 max-w-lg mx-auto"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
        Verify Product
      </h2>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-2 rounded-md font-semibold transition ${
              activeTab === tab.id
                ? "bg-white text-blue-600 shadow-md"
                : "text-gray-600 hover:text-gray-900"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          {/* Input Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Enter LV Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g., LV123456"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition"
            />
          </div>

          {/* OR Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 border-t border-gray-200"></div>
            <span className="text-gray-500 font-semibold">OR</span>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>

          {/* QR Scan Placeholder */}
          <div className="flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <div>
              <div className="text-4xl mb-2">📷</div>
              <p className="text-gray-600 font-semibold">Scan QR Code</p>
              <p className="text-sm text-gray-500">
                Using your {tabs.find((t) => t.id === activeTab)?.label}
              </p>
            </div>
          </div>

          {/* Verify Button */}
          <motion.button
            onClick={handleVerify}
            className="w-full py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Verify
          </motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Info Text */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Verify product authenticity in seconds. Your verification is secure and
        confidential.
      </p>
    </motion.div>
  );
}
