import { motion } from "framer-motion";
import {
  Briefcase,
  Globe,
  Users,
  MonitorSmartphone,
} from "lucide-react";

const services = [
  {
    title: "IT Staffing",
    icon: <Users size={40} />,
  },
  {
    title: "Cloud Hosting",
    icon: <Globe size={40} />,
  },
  {
    title: "Corporate Training",
    icon: <Briefcase size={40} />,
  },
  {
    title: "Web Development",
    icon: <MonitorSmartphone size={40} />,
  },
];

export default function Services() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl font-bold text-center"
        >
          Our <span className="gradient-text">Services</span>
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-8 mt-20">

          {services.map((service, index) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={index}
              className="glass p-10 rounded-3xl text-center hover:border-cyan-500 transition"
            >
              <div className="flex justify-center text-cyan-400">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-6">
                {service.title}
              </h3>

              <p className="text-gray-400 mt-4">
                Premium enterprise-grade business solutions.
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}