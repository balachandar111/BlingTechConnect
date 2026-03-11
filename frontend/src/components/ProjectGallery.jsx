import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

const ProjectGallery = ({ projects }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollAmount = 0;
    const speed = 1;

    let animationFrame;

    const autoScroll = () => {
      scrollAmount += speed;
      container.scrollLeft = scrollAmount;

      if (scrollAmount >= container.scrollWidth / 2) {
        scrollAmount = 0;
      }

      animationFrame = requestAnimationFrame(autoScroll);
    };

    animationFrame = requestAnimationFrame(autoScroll);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section className="py-20 px-5 sm:px-8 lg:px-12 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
            Our Applications
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A glimpse of the custom mobile apps, enterprise dashboards, and
            reward platforms we’ve built for businesses across industries.
          </p>
        </motion.div>

        {/* Horizontal Scroll Gallery */}
        <div ref={scrollRef} className="flex gap-8 overflow-hidden">
          {[...projects, ...projects].map((project, i) => (
            <motion.div
              key={i}
              className="min-w-[320px] md:min-w-105 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Images */}
              <div className="bg-gray-50 p-6 flex gap-4 justify-center items-center">
                <img
                  src={project.image1}
                  alt={project.title}
                  className="h-56 object-contain"
                />
                <img
                  src={project.image2}
                  alt={project.title}
                  className="h-56 object-contain"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-amber-50 text-amber-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
