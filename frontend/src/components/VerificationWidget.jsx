import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  MessageSquare,
  Globe,
  MessageCircle,
  QrCode,
  CheckCircle2,
  Camera,
  ShieldCheck,
} from "lucide-react";

export default function VerificationWidget() {
  const [activeTab, setActiveTab] = useState("web"); // default to Web (easiest)
  const [code, setCode] = useState("");
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const tabs = [
    { id: "web", label: "Web", icon: Globe },
    { id: "whatsapp", label: "WhatsApp", icon: MessageSquare },
    { id: "sms", label: "SMS", icon: MessageCircle },
    { id: "camera", label: "Scan", icon: Camera }, // renamed for clarity
  ];

  const handleVerify = () => {
    if (!code.trim()) {
      setStatus("error");
      return;
    }

    // Simulate verification (replace with real API call later)
    setTimeout(() => {
      if (code.toUpperCase() === "TEST123") {
        // demo success code
        setStatus("success");
      } else {
        setStatus("error");
      }
      setCode("");
    }, 800);
  };

  const activeTabData = tabs.find((t) => t.id === activeTab);

  return (
    <motion.div
      className="bg-surface rounded-2xl shadow-2xl p-6 md:p-10 max-w-lg mx-auto border border-line"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Instant Product Verification
        </h2>
        <p className="text-muted">
          Scan QR or enter code to verify authenticity in seconds — no app
          needed.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-surface-2 rounded-xl p-1.5 mb-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setStatus(null);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-surface shadow-md text-accent-copy"
                  : "text-muted hover:text-foreground hover:bg-canvas-alt"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden sm:inline">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* Status Feedback */}
          <AnimatePresence>
            {status && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={`p-4 rounded-xl text-center font-medium flex items-center justify-center gap-3 ${
                  status === "success"
                    ? "bg-green-500/10 text-status-green border border-green-500/30"
                    : "bg-red-500/10 text-status-red border border-red-500/30"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <ShieldCheck className="w-6 h-6" />
                )}
                {status === "success"
                  ? "Product Authenticated! Genuine & Secure."
                  : "Invalid code. Please try again or scan QR."}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Code Input */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Enter Verification Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. ABC123XYZ"
              maxLength={12}
              className="w-full px-5 py-4 border-2 border-line rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-line outline-none transition text-lg font-mono"
            />
            <p className="mt-2 text-xs text-muted">
              Found on product packaging or invoice
            </p>
          </div>

          {/* OR Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-surface-2"></div>
            <span className="text-muted font-medium text-sm px-4">OR</span>
            <div className="flex-1 h-px bg-surface-2"></div>
          </div>

          {/* QR Scan Area */}
          <motion.div
            className="bg-linear-to-br from-canvas-alt to-surface-2/30 border-2 border-dashed border-indigo-300 rounded-xl p-10 text-center cursor-pointer hover:border-indigo-500 transition-colors group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-surface shadow-md flex items-center justify-center mb-4 group-hover:bg-surface-2 transition-colors">
              <QrCode className="w-10 h-10 text-accent-copy" strokeWidth={1.8} />
            </div>
            <p className="font-semibold text-foreground mb-1">Scan QR Code</p>
            <p className="text-sm text-muted">
              Using your {activeTabData?.label.toLowerCase() || "device"}
            </p>
          </motion.div>

          {/* Verify Button */}
          <motion.button
            onClick={handleVerify}
            disabled={!code.trim() && !status}
            className={`w-full py-4 px-6 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-3 ${
              code.trim()
                ? "bg-linear-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl"
                : "bg-surface-2 text-muted cursor-not-allowed"
            }`}
            whileHover={code.trim() ? { scale: 1.03 } : {}}
            whileTap={code.trim() ? { scale: 0.98 } : {}}
          >
            <ShieldCheck className="w-6 h-6" />
            Verify Authenticity
          </motion.button>
        </motion.div>
      </AnimatePresence>

      <p className="text-center text-sm text-muted mt-8">
        Secure & confidential • Builds instant customer trust • Powered by
        encrypted QR technology
      </p>
    </motion.div>
  );
}
