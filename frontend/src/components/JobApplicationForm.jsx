import { motion } from "framer-motion";
import { useState } from "react";
import { X, Upload, CheckCircle, AlertCircle } from "lucide-react";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function JobApplicationForm({ job, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentPosition: "",
    experience: "",
    linkedinProfile: "",
    resume: null,
    coverLetter: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = "Valid email is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.currentPosition.trim()) {
      newErrors.currentPosition = "Current position is required";
    }

    if (!formData.experience.trim()) {
      newErrors.experience = "Years of experience is required";
    }

    if (!formData.resume) {
      newErrors.resume = "Resume is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          resume: "Only PDF, DOC, and DOCX files are allowed",
        }));
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          resume: "File size must be less than 5MB",
        }));
        return;
      }

      setFormData((prev) => ({
        ...prev,
        resume: file,
      }));

      setErrors((prev) => ({
        ...prev,
        resume: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const submitData = new FormData();
      submitData.append("jobId", job.id);
      submitData.append("jobPosition", job.position);
      submitData.append("fullName", formData.fullName);
      submitData.append("email", formData.email);
      submitData.append("phone", formData.phone);
      submitData.append("currentPosition", formData.currentPosition);
      submitData.append("experience", formData.experience);
      submitData.append("linkedinProfile", formData.linkedinProfile);
      submitData.append("coverLetter", formData.coverLetter);
      submitData.append("resume", formData.resume);

      const res = await fetch(`${BASE_URL}/careers`, {
        method: "POST",
        body: submitData,
      });

      setSubmitStatus("success");
      setTimeout(() => {
        onClose();
        onSubmit?.(submitData);
      }, 2000);
    } catch (error) {
      setSubmitStatus("error");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-surface rounded-2xl shadow-2xl w-full max-w-2xl my-8"
        variants={formVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-linear-to-r from-indigo-600 to-blue-600 text-white p-6 md:p-8 rounded-t-2xl flex justify-between items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Apply for {job.position}
            </h2>
            <p className="text-brand-copy">{job.department}</p>
          </div>
          <motion.button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Form Content */}
        <div className="p-6 md:p-8 max-h-[calc(100vh-200px)] overflow-y-auto">
          {submitStatus === "success" ? (
            <motion.div
              className="flex flex-col items-center justify-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <CheckCircle className="w-16 h-16 text-status-green mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Application Submitted!
              </h3>
              <p className="text-muted text-center">
                Thank you for your interest in {job.position}. We'll review your
                application and get back to you soon.
              </p>
            </motion.div>
          ) : submitStatus === "error" ? (
            <motion.div
              className="flex flex-col items-center justify-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <AlertCircle className="w-16 h-16 text-status-red mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Submission Error
              </h3>
              <p className="text-muted text-center mb-4">
                Something went wrong. Please try again.
              </p>
              <motion.button
                onClick={() => setSubmitStatus(null)}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Try Again
              </motion.button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Full Name <span className="text-status-red">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none ${
                    errors.fullName
                      ? "border-red-500 bg-red-500/10"
                      : "border-line focus:border-indigo-500"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-status-red text-sm mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email <span className="text-status-red">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none ${
                      errors.email
                        ? "border-red-500 bg-red-500/10"
                        : "border-line focus:border-indigo-500"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-status-red text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Phone <span className="text-status-red">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none ${
                      errors.phone
                        ? "border-red-500 bg-red-500/10"
                        : "border-line focus:border-indigo-500"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-status-red text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Current Position & Experience */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Current Position <span className="text-status-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="currentPosition"
                    value={formData.currentPosition}
                    onChange={handleChange}
                    placeholder="e.g., Senior Developer"
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none ${
                      errors.currentPosition
                        ? "border-red-500 bg-red-500/10"
                        : "border-line focus:border-indigo-500"
                    }`}
                  />
                  {errors.currentPosition && (
                    <p className="text-status-red text-sm mt-1">
                      {errors.currentPosition}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Years of Experience <span className="text-status-red">*</span>
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="e.g., 5 years"
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 focus:outline-none ${
                      errors.experience
                        ? "border-red-500 bg-red-500/10"
                        : "border-line focus:border-indigo-500"
                    }`}
                  />
                  {errors.experience && (
                    <p className="text-status-red text-sm mt-1">
                      {errors.experience}
                    </p>
                  )}
                </div>
              </div>

              {/* LinkedIn Profile */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  LinkedIn Profile{" "}
                  <span className="text-muted">(Optional)</span>
                </label>
                <input
                  type="url"
                  name="linkedinProfile"
                  value={formData.linkedinProfile}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/johndoe"
                  className="w-full px-4 py-3 rounded-lg border-2 border-line focus:border-indigo-500 focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Upload Resume <span className="text-status-red">*</span>
                </label>
                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors duration-200 ${
                    errors.resume
                      ? "border-red-500 bg-red-500/10"
                      : "border-line hover:border-indigo-500 hover:bg-surface-2"
                  }`}
                >
                  <input
                    type="file"
                    id="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label htmlFor="resume" className="cursor-pointer block">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted" />
                    {formData.resume ? (
                      <div>
                        <p className="font-semibold text-foreground">
                          {formData.resume.name}
                        </p>
                        <p className="text-sm text-muted">
                          ({(formData.resume.size / 1024).toFixed(2)} KB)
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-semibold text-foreground">
                          Drop your resume here
                        </p>
                        <p className="text-sm text-muted">
                          or click to browse (PDF, DOC, DOCX - Max 5MB)
                        </p>
                      </div>
                    )}
                  </label>
                </div>
                {errors.resume && (
                  <p className="text-status-red text-sm mt-1">{errors.resume}</p>
                )}
              </div>

              {/* Cover Letter */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Cover Letter <span className="text-muted">(Optional)</span>
                </label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  placeholder="Tell us why you're interested in this position..."
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border-2 border-line focus:border-indigo-500 focus:outline-none transition-colors duration-200 resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                whileHover={{ scale: !isSubmitting ? 1.02 : 1 }}
                whileTap={{ scale: !isSubmitting ? 0.98 : 1 }}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
