import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Briefcase, Users, TrendingUp } from "lucide-react";
import JobCard from "../components/JobCard";
import JobApplicationForm from "../components/JobApplicationForm";
import CTASection from "../components/CTASection";
import PageHeader from "../components/ui/PageHeader";
import { jobs, jobCategories } from "../data/jobs";
import { Helmet } from "react-helmet-async";

export default function Careers() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Filter jobs based on selected category
  const filteredJobs =
    selectedCategory === "All"
      ? jobs
      : jobs.filter((job) => job.category === selectedCategory);

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setSelectedJob(null);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const stats = [
    {
      icon: Briefcase,
      label: "Open Positions",
      value: jobs.length,
      color: "from-surface-2 to-surface-2",
      iconColor: "text-accent-copy",
    },
    {
      icon: Users,
      label: "Team Members",
      value: "500+",
      color: "from-surface-2 to-surface-2",
      iconColor: "text-status-green",
    },
    {
      icon: TrendingUp,
      label: "Growth Rate",
      value: "40% YoY",
      color: "from-surface-2 to-surface-2",
      iconColor: "text-status-orange",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Careers at Bling Tech Connect | Join Our Technology Team</title>

        <meta
          name="description"
          content="Explore career opportunities at Bling Tech Connect. Join our team working on innovative solutions including RFID, AI chatbot, digital warranty, and enterprise software."
        />

        <meta
          name="keywords"
          content="bling tech connect careers, software developer jobs, tech careers india, RFID developer jobs, AI software jobs"
        />

        <link rel="canonical" href="https://blingtechconnect.com/careers" />
      </Helmet>
      <div className="min-h-screen bg-surface">
        {/* Hero Section */}
        <PageHeader
          icon={Briefcase}
          eyebrow="Careers"
          title="Join Our"
          highlight="Team"
          subtitle="Build the future with us. We're looking for talented individuals to join our growing team."
          crumbs={[{ label: "Careers" }]}
        />

        {/* Stats Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-surface">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className={`bg-linear-to-br ${stat.color} rounded-2xl p-6 md:p-8 border border-line shadow-soft hover:shadow-lift transition-all duration-300`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-surface">
                        <IconComponent
                          className={`w-6 h-6 ${stat.iconColor}`}
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted">
                          {stat.label}
                        </p>
                        <p className="text-3xl font-bold text-foreground">
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section id="job-listings" className="py-12 px-4 sm:px-6 lg:px-8 bg-canvas-alt scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Current Openings
            </motion.h2>

            {/* Category Filter Buttons */}
            <motion.div
              className="flex flex-wrap gap-3 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <motion.button
                onClick={() => setSelectedCategory("All")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === "All"
                    ? "bg-linear-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/25"
                    : "bg-surface text-foreground border border-line hover:border-indigo-400 hover:text-accent-copy"
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
              >
                All Positions ({jobs.length})
              </motion.button>

              {jobCategories.map((category) => {
                const categoryCount = jobs.filter(
                  (job) => job.category === category,
                ).length;
                return (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-linear-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/25"
                        : "bg-surface text-foreground border border-line hover:border-indigo-400 hover:text-accent-copy"
                    }`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category} ({categoryCount})
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Jobs Grid */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-surface">
          <div className="max-w-6xl mx-auto">
            {filteredJobs.length > 0 ? (
              <motion.div
                key={selectedCategory}
                className="grid grid-cols-1 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {filteredJobs.map((job) => (
                  <motion.div key={job.id} variants={itemVariants}>
                    <JobCard job={job} onApply={handleApplyClick} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Briefcase className="w-16 h-16 text-muted mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  No Positions Available
                </h3>
                <p className="text-muted">
                  Check back soon for new opportunities!
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Culture Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-canvas-alt">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-foreground mb-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Why Join BlingTech?
            </motion.h2>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  title: "Innovative Culture",
                  description:
                    "Work on cutting-edge technology and contribute to revolutionary ideas in brand protection.",
                },
                {
                  title: "Growth Opportunities",
                  description:
                    "Continuous learning and career development programs to help you grow professionally.",
                },
                {
                  title: "Inclusive Team",
                  description:
                    "Diverse and collaborative work environment where everyone's voice is heard and valued.",
                },
                {
                  title: "Competitive Benefits",
                  description:
                    "Comprehensive health insurance, stock options, and competitive compensation packages.",
                },
                {
                  title: "Work-Life Balance",
                  description:
                    "Flexible working arrangements and generous leave policies to maintain a healthy balance.",
                },
                {
                  title: "Global Reach",
                  description:
                    "Opportunity to work on international projects and collaborate with global teams.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-surface rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-lift hover:-translate-y-1 border border-line transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          headline="Ready to Transform Your Career?"
          subtext="Join BlingTech and be part of a team that's revolutionizing brand protection and supply chain integrity."
          primaryCta="Browse Positions"
          secondaryCta="Contact HR"
          primaryLink="#job-listings"
          secondaryLink="/contact?type=hr"
        />

        {/* Application Form Modal */}
        {isFormOpen && selectedJob && (
          <JobApplicationForm
            job={selectedJob}
            onClose={handleFormClose}
            onSubmit={() => {
              // Handle form submission if needed
              console.log("Application submitted");
            }}
          />
        )}
      </div>
    </>
  );
}
