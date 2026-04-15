import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10 items-center">
        
       
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            I am a Full Stack Developer with experience in building
            scalable mobile and web applications using modern technologies.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            I specialize in clean architecture, REST API integration,
            and state management using BLoC, Provider, and GetX.
          </p>

          <p className="text-gray-600 leading-relaxed">
            My focus is on performance, scalability, and delivering
            high-quality user experiences across platforms.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-gray-100 p-8 rounded-2xl shadow-lg"
        >
          <h3 className="text-xl font-semibold mb-4">Quick Info</h3>

          <ul className="space-y-2 text-gray-700">
            <li>💼 Full Stack Developer</li>
            <li>📱 Flutter & React Specialist</li>
            <li>⚙️ API Integration Expert</li>
            <li>🚀 Focus on scalable systems</li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
};

export default About;