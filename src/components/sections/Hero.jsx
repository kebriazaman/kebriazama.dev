const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-5xl font-bold mb-4"> Hi, I'm Kebria Zaman </h1>

      <p className="text-xl text-gray-600 max-w-2xl">
        Full Stack Developer specializing in building scalable
        mobile and web applications with modern technologies.
      </p>

      <div className="mt-6 flex gap-4">
        <a href="#projects" className="bg-blue-500 text-white px-6 py-3 rounded-lg"> View Projects</a>
        <a href="#contact" className="border px-6 py-3 rounded-lg"> Contact Me </a>
      </div>
    </section>
  );
};

export default Hero;