const skills = [
  {
    title: "Languages",
    items: ["C++", "JavaScript"],
  },
  {
    title: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    items: ["MongoDB", "Mongoose"],
  },
  {
    title: "Developer Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Core Concepts",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white px-6 py-20 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Technical Skills
        </h2>

        <p className="text-slate-400 text-center mb-12">
          Technologies and concepts I work with
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-blue-400 mb-4">
                {skill.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 text-slate-300 px-3 py-2 rounded-md text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
