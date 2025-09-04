import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Gift, Users } from 'lucide-react';

const Engagement = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [counters, setCounters] = useState({ souls: 0, churches: 0, nations: 0 });
  const finalValues = { souls: 12847, churches: 324, nations: 15 };

  useEffect(() => {
    if (inView) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      const incrementCounters = (step: number) => {
        setCounters({
          souls: Math.floor((finalValues.souls / steps) * step),
          churches: Math.floor((finalValues.churches / steps) * step),
          nations: Math.floor((finalValues.nations / steps) * step),
        });
      };

      let step = 0;
      const interval = setInterval(() => {
        step++;
        incrementCounters(step);
        if (step >= steps) {
          clearInterval(interval);
          setCounters(finalValues); // Ensure we hit the exact final values
        }
      }, stepDuration);

      return () => clearInterval(interval);
    }
  }, [inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Be Part of the <span className="text-yellow-400">Vision</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Join us in transforming lives and communities across the globe
          </p>
        </motion.div>

        {/* Counters */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <motion.div variants={itemVariants} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2">
              {counters.souls.toLocaleString()}+
            </div>
            <div className="text-xl text-white font-semibold">Souls Won</div>
            <div className="text-blue-200 mt-2">Lives transformed by Christ</div>
          </motion.div>

          <motion.div variants={itemVariants} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2">
              {counters.churches.toLocaleString()}+
            </div>
            <div className="text-xl text-white font-semibold">Churches Planted</div>
            <div className="text-blue-200 mt-2">Communities established</div>
          </motion.div>

          <motion.div variants={itemVariants} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2">
              {counters.nations}+
            </div>
            <div className="text-xl text-white font-semibold">Nations Reached</div>
            <div className="text-blue-200 mt-2">Countries impacted</div>
          </motion.div>
        </motion.div>

        {/* Call to Action Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            variants={itemVariants}
            className="group bg-yellow-400 hover:bg-yellow-300 text-blue-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center gap-3"
          >
            <Users className="w-6 h-6" />
            Serve
          </motion.button>

          <motion.button
            variants={itemVariants}
            className="group bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center gap-3"
          >
            <Gift className="w-6 h-6" />
            Give
          </motion.button>

          <motion.button
            variants={itemVariants}
            className="group bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center gap-3"
          >
            <Heart className="w-6 h-6" />
            Join a Ministry
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Engagement;