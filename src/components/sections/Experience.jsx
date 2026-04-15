import experiences from "../../data/experience";

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Experience
      </h2>

      {experiences.map((exp, index) => (
        <div key={index} className="mb-8 border-l-4 pl-6">
          <h3 className="text-xl font-semibold">
            {exp.role}
          </h3>

          <p className="text-gray-600">
            {exp.company} • {exp.duration}
          </p>

          <ul className="mt-3 list-disc list-inside text-gray-600">
            {exp.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default Experience;