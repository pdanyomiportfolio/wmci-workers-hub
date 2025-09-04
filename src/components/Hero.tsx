import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative h-[40vh] flex items-center justify-center bg-cover bg-center rounded-3xl"
      style={{
        backgroundImage:
          "url('https://worldmissionarychurchint.netlify.app/assets/images/other/groups.JPG')", // Replace with church image
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-center px-6 max-w-3xl py-12"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg leading-tight">
          World Missionary Church International
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-200">
          Raising Disciples, Planting Churches, Transforming Nations.
        </p>
      </motion.div>
    </section>
  );
}
