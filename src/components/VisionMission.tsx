import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Heart } from 'lucide-react';

const VisionMission = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Vision Card */}
          <motion.div
            variants={cardVariants}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-blue-200"
          >
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition-colors duration-300">
                <Target className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-3xl font-bold text-blue-700 ml-4">Our Vision</h3>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              Win 5 million Ghanaians and 20 million worldwide for Christ, establishing 
              strong communities of believers who will continue the Great Commission.
            </p>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex items-center text-yellow-600">
                <span className="text-2xl font-bold">5M+</span>
                <span className="ml-2 text-sm">Ghanaians</span>
                <span className="mx-4">|</span>
                <span className="text-2xl font-bold">20M+</span>
                <span className="ml-2 text-sm">Worldwide</span>
              </div>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            variants={cardVariants}
            className="group bg-gradient-to-br from-blue-700 to-blue-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-white hover:scale-[1.02]"
          >
            <div className="flex items-center mb-6">
              <div className="bg-yellow-400 p-3 rounded-full group-hover:bg-yellow-300 transition-colors duration-300">
                <Heart className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-3xl font-bold text-yellow-400 ml-4">Our Mission</h3>
            </div>
            <p className="text-blue-100 text-lg leading-relaxed">
              Preach Jesus, make disciples, and plant churches in every town, village, 
              and city in Ghana and worldwide, transforming communities through the 
              power of the Gospel.
            </p>
            <div className="mt-6 pt-6 border-t border-blue-600">
              <p className="text-yellow-300 font-semibold">
                "Go therefore and make disciples of all nations" - Matthew 28:19
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMission;