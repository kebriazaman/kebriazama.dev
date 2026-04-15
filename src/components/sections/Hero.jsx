import { motion } from "framer-motion";
import useScrollToSection from "../../hooks/useScrollToSection";

const Hero = () => {
  const scrollToSection = useScrollToSection();

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <motion.h1
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold mb-4"
      >
        Hi, I'm Kebria Zaman
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="text-xl text-gray-600 max-w-2xl"
      >
        Full Stack Developer specializing in building scalable
        mobile and web applications with modern technologies.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
        className="mt-6 flex gap-4"
      >
        <button
          onClick={() => scrollToSection("projects")}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:scale-105 transition"
        >
          View Projects
        </button>

        <button
          onClick={() => scrollToSection("contact")}
          className="border px-6 py-3 rounded-lg hover:scale-105 transition"
        >
          Contact Me
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;