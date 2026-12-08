function Projects() {
  const projects = [
    {
      title: "WanderLust",
      description:
        "A full-stack Airbnb-inspired web application that allows users to explore and manage travel accommodations.",
      tech: ["Node.js", "Express.js", "MongoDB"],
      link: "https://github.com/akshaygoud2047",
    },
    {
      title: "Spotify Clone",
      description:
        "A responsive music player interface inspired by Spotify with a clean and modern UI.",
      tech: ["HTML", "CSS"],
      link: "https://github.com/akshaygoud2047",
    },
    {
      title: "Simon Game",
      description:
        "A memory-based interactive sequence game that challenges users to remember and repeat patterns.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/akshaygoud2047",
    },
    {
      title: "Placement Management",
      description:
        "A system designed to manage student details and company placement records efficiently.",
      tech: ["MySQL"],
      link: "https://github.com/akshaygoud2047",
    },
  ];

  return (
    <section className="py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-7
            shadow-sm hover:shadow-xl hover:-translate-y-2
            hover:border-blue-500 transition-all duration-300 flex flex-col"
          >
            {/* Project Number */}
            <span className="text-blue-600 font-bold text-sm mb-3">
              PROJECT 0{index + 1}
            </span>

            {/* Project Title */}
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {project.title}
            </h3>

            {/* Project Description */}
            <p className="text-gray-600 leading-7 mb-5 flex-grow">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((technology, i) => (
                <span
                  key={i}
                  className="bg-blue-50 text-blue-700 px-3 py-1
                  rounded-full text-sm font-medium"
                >
                  {technology}
                </span>
              ))}
            </div>

            {/* GitHub Link */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2
              bg-black text-white px-5 py-3 rounded-lg font-semibold
              hover:bg-blue-600 transition-colors duration-300 w-fit"
            >
              View Project
              <span>→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
