import { motion } from "framer-motion";
import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Briefcase,
  Clock,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";

export default function JobCard({ job, onApply }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getCategoryColor = (category) => {
    const colors = {
      IT: "from-blue-50 to-indigo-50",
      HR: "from-green-50 to-emerald-50",
      Sales: "from-orange-50 to-amber-50",
    };
    return colors[category] || "from-slate-50 to-slate-100";
  };

  const getBadgeColor = (category) => {
    const colors = {
      IT: "bg-blue-100 text-blue-800",
      HR: "bg-green-100 text-green-800",
      Sales: "bg-orange-100 text-orange-800",
    };
    return colors[category] || "bg-slate-100 text-slate-800";
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      className={`bg-linear-to-br ${getCategoryColor(
        job.category,
      )} rounded-2xl p-6 md:p-8 shadow-soft border border-slate-200/80 transition-all duration-300 hover:shadow-lift hover:-translate-y-0.5`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${getBadgeColor(
                job.category,
              )}`}
            >
              {job.category}
            </span>
            <span className="text-sm font-medium text-slate-600">
              {job.department}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            {job.position}
          </h3>

          <p className="text-slate-700 leading-relaxed mb-4">
            {job.description}
          </p>

          {/* Quick Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">
                {job.location}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">
                {job.experience}
              </span>
            </div>
            {/* <div className="flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">
                {job.salary}
              </span>
            </div> */}
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">
                Full-time
              </span>
            </div>
          </div>
        </div>

        {/* Expand Button */}
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 md:mt-0 shrink-0 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 transition-colors duration-200"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
        >
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-slate-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-600" />
          )}
        </motion.button>
      </div>

      {/* Expanded Details */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isExpanded ? 1 : 0,
          height: isExpanded ? "auto" : 0,
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="pt-6 border-t border-slate-300 space-y-6">
          {/* Responsibilities */}
          {job.responsibilities && job.responsibilities.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-slate-900 mb-4">
                Key Responsibilities
              </h4>
              <ul className="space-y-3">
                {job.responsibilities.map((responsibility, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requirements */}
          {job.requirements && job.requirements.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-slate-900 mb-4">
                Requirements
              </h4>
              <ul className="space-y-3">
                {job.requirements.map((requirement, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div>
              <h4 className="text-lg font-bold text-slate-900 mb-4">
                What We Offer
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {job.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Apply Button */}
          <div className="flex gap-4 pt-4">
            <motion.button
              onClick={() => onApply(job)}
              className="flex-1 px-6 py-3 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Apply Now
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
