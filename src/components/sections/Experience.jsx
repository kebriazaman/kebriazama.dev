import { motion } from "framer-motion";
import experiences from "../../data/experience";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -60 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen py-20 px-6 flex flex-col justify-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12 text-center"
      >
        Experience
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            variants={item}
            className="relative pl-8 mb-10 border-l-2 border-gray-200"
          >
            {/* DOT */}
            <span className="absolute left-[-6px] top-2 w-3 h-3 bg-blue-500 rounded-full"></span>

            <h3 className="text-xl font-semibold">
              {exp.role}
            </h3>

            <p className="text-gray-600 mb-2">
              {exp.company} • {exp.duration}
            </p>

            <ul className="list-disc list-inside text-gray-600 space-y-1">
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Experience;