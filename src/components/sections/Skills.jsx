import { motion } from "framer-motion";
import skills from "../../data/skills";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35 },
  },
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center px-6 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12"
      >
        Skills
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto"
      >
        {skills.map((skill, index) => (
          <motion.span
            key={index}
            variants={item}
            whileHover={{
              scale: 1.08,
              transition: {
                type: "spring",
                stiffness: 500,
                damping: 20,
              },
            }}
            className="px-5 py-2 border rounded-full bg-white shadow-sm hover:shadow-md will-change-transform cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;