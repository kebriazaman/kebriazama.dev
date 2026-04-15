import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-6"
      >
        Contact
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-gray-600 mb-10 max-w-xl"
      >
        Feel free to reach out for collaboration, freelance work, or opportunities.
      </motion.p>

      <motion.a
        href="mailto:kebria.zaman@email.com"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        whileHover={{
          scale: 1.08,
          transition: { type: "spring", stiffness: 500, damping: 20 },
        }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-500 text-white px-8 py-3 rounded-lg shadow-md hover:shadow-xl will-change-transform"
      >
        Email Me
      </motion.a>
    </section>
  );
};

export default Contact;