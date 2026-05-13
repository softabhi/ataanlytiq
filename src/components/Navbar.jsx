import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 glass"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold gradient-text">
          ATA Analytiq
        </h1>

        <ul className="hidden md:flex gap-8 text-sm">
          <li><a href="#">Home</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <button className="bg-indigo-600 px-5 py-2 rounded-full hover:bg-cyan-500 transition">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}