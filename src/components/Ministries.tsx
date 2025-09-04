import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Book, Users, HandHeart, RefreshCw } from "lucide-react";

const ministries = [
  {
    id: 1,
    title: "Discipleship",
    description:
      "Equipping believers to grow in Christ and become disciple-makers.",
    icon: Book,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-700",
    borderColor: "border-blue-200",
    hoverBg: "hover:bg-blue-100",
    link: "", // internal route OR external URL
  },
  {
    id: 2,
    title: "Evangelism",
    description: "Reaching the lost with the Good News of Jesus Christ.",
    icon: Users,
    bgColor: "bg-green-50",
    iconColor: "text-green-700",
    borderColor: "border-green-200",
    hoverBg: "hover:bg-green-100",
    link: "",
  },
  {
    id: 3,
    title: "Outreach",
    description: "Serving communities through love, compassion, and service.",
    icon: HandHeart,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-700",
    borderColor: "border-purple-200",
    hoverBg: "hover:bg-purple-100",
    link: "",
  },
  {
    id: 4,
    title: "Follow-up",
    description: "Nurturing and guiding new believers into lasting faith.",
    icon: RefreshCw,
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-700",
    borderColor: "border-yellow-200",
    hoverBg: "hover:bg-yellow-100",
    link: "https://wmci-member-mgt.netlify.app/",
  },
];

const Ministries = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -30, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const handleMinistryClick = (link: string) => {
    window.open(link, "_blank"); // opens in new tab
  };

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-yellow-600">Ministries</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering every believer to find their place in God's mission
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {ministries.map((ministry) => {
            const IconComponent = ministry.icon;
            return (
              <motion.div
                key={ministry.id}
                variants={cardVariants}
                onClick={() => handleMinistryClick(ministry.link)}
                className={`group cursor-pointer ${ministry.bgColor} ${ministry.hoverBg} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 ${ministry.borderColor} hover:border-opacity-60 hover:-translate-y-1`}
              >
                <div className="flex items-start space-x-6">
                  <div
                    className={`${ministry.iconColor} p-4 rounded-xl bg-white shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110`}
                  >
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                      {ministry.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                      {ministry.description}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <div className="mt-6 flex items-center text-sm font-semibold text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  <span>Learn More</span>
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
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
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Ministries;
