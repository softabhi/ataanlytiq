import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden px-6">
      
      <div className="absolute w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl top-20 left-10"></div>
      <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center z-10">

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Smart Hiring <br />
            <span className="gradient-text">
              Workforce Solutions
            </span>
          </h1>

          <div className="text-xl mt-6 text-gray-300">
            <TypeAnimation
              sequence={[
                "IT Staffing",
                2000,
                "Payroll Solutions",
                2000,
                "Corporate Training",
                2000,
                "Digital Transformation",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-gray-400 leading-8">
            ATA Analytiq empowers businesses with intelligent workforce,
            HR solutions, recruitment services, and digital transformation.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-indigo-600 px-8 py-4 rounded-full hover:scale-105 transition">
              Explore Services
            </button>

            <button className="border border-white/20 px-8 py-4 rounded-full glass">
              Contact Us
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}