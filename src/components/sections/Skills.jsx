import skills from "../../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 text-center">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <span key={index} className="px-4 py-2 border rounded-full"> {skill} </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;