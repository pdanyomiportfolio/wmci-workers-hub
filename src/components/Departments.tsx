import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { DollarSign, Scale, Hammer, Video } from "lucide-react";

const departments = [
  {
    id: 1,
    title: "Finance Department",
    description: "Managing church resources faithfully for Kingdom work.",
    icon: DollarSign,
    color: "from-green-500 to-green-600",
    hoverColor: "hover:from-green-600 hover:to-green-700",
    link: "https://wmci-finance-dept.netlify.app/", // 🔗 internal or external link
  },
  {
    id: 2,
    title: "Law Department",
    description: "Providing legal support and guidance to the church.",
    icon: Scale,
    color: "from-purple-500 to-purple-600",
    hoverColor: "hover:from-purple-600 hover:to-purple-700",
    link: "",
  },
  {
    id: 3,
    title: "Construction & Maintenance",
    description: "Building and maintaining facilities for God's glory.",
    icon: Hammer,
    color: "from-orange-500 to-orange-600",
    hoverColor: "hover:from-orange-600 hover:to-orange-700",
    link: "",
  },
  {
    id: 4,
    title: "Media Department",
    description: "Spreading the Gospel through digital and media platforms.",
    icon: Video,
    color: "from-blue-500 to-blue-600",
    hoverColor: "hover:from-blue-600 hover:to-blue-700",
    link: "https://wmci-media-dept.netlify.app/",
  },
];

const Departments = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const handleDepartmentClick = (link: string) => {
    // If external link
    if (link.startsWith("http")) {
      window.open(link, "_blank");
    } else {
      // Internal navigation (if using React Router or Next.js)
      window.location.href = link;
    }
  };

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-700">Departments</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dedicated teams working together to serve God and our community with
            excellence
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {departments.map((department) => {
            const IconComponent = department.icon;
            return (
              <motion.div
                key={department.id}
                variants={cardVariants}
                onClick={() => handleDepartmentClick(department.link)}
                className={`group cursor-pointer bg-gradient-to-br ${department.color} ${department.hoverColor} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-white hover:-translate-y-2 hover:scale-[1.02]`}
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl group-hover:bg-white/30 transition-colors duration-300">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-yellow-200 transition-colors duration-300">
                      {department.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed group-hover:text-white transition-colors duration-300">
                      {department.description}
                    </p>
                  </div>
                </div>

                {/* Click indicator */}
                <div className="mt-6 flex justify-end">
                  <div className="bg-white/20 rounded-full p-2 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Departments;
