import "./App.css";

import Projects from "./Projects";
import FormTosheet from "./Sheets.jsx";
import profileImage from "./assets/profile.jpg";

import {
  FaGithub,
  FaLinkedin,
  FaReact,
  FaCode,
  FaCubes,
  FaNetworkWired,
  FaDesktop,
  FaDatabase,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiCplusplus,
  SiGit,
  SiNodedotjs,
  SiExpress,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { MdEmail, MdPhone, MdSchool } from "react-icons/md";

function App() {
  const skills = [
    {
      title: "Languages",
      icons: [
        { icon: SiJavascript, color: "text-yellow-400", name: "JavaScript" },
        { icon: SiCplusplus, color: "text-blue-600", name: "C++" },
      ],
      description: "C++, JavaScript",
    },
    {
      title: "Frontend",
      icons: [
        { icon: FaReact, color: "text-blue-400", name: "React.js" },
        { icon: SiTailwindcss, color: "text-cyan-500", name: "Tailwind CSS" },
      ],
      description: "React.js, HTML5, CSS3, Bootstrap, Tailwind CSS",
    },
    {
      title: "Backend",
      icons: [
        { icon: SiNodedotjs, color: "text-green-600", name: "Node.js" },
        { icon: SiExpress, color: "text-gray-600", name: "Express.js" },
      ],
      description: "Node.js, Express.js, REST APIs",
    },
    {
      title: "Database",
      icons: [
        { icon: SiMongodb, color: "text-green-600", name: "MongoDB" },
        { icon: FaDatabase, color: "text-blue-600", name: "Mongoose" },
      ],
      description: "MongoDB, Mongoose",
    },
    {
      title: "Developer Tools",
      icons: [
        { icon: FaGithub, color: "text-gray-800", name: "GitHub" },
        { icon: VscVscode, color: "text-blue-500", name: "VS Code" },
        { icon: SiGit, color: "text-orange-600", name: "Git" },
      ],
      description: "Git, GitHub, VS Code",
    },
    {
      title: "Core Concepts",
      icons: [
        { icon: FaCode, color: "text-gray-700", name: "DSA" },
        { icon: FaCubes, color: "text-indigo-500", name: "OOP" },
        { icon: FaDatabase, color: "text-blue-600", name: "DBMS" },
        { icon: FaDesktop, color: "text-gray-600", name: "OS" },
        { icon: FaNetworkWired, color: "text-green-600", name: "Networks" },
      ],
      description: "DSA, OOP, DBMS, Operating Systems, Computer Networks",
    },
  ];

  const certificates = [
    "NPTEL – The Joy of Computing using Python | IIT Madras | Jul–Oct 2025",
    "Generative AI Mastermind | Outskill | 2026",
    "Library Excellence Award",
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* HERO SECTION */}
      <section className="bg-black text-white px-6 py-16 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-12">
          <img
            src={profileImage}
            alt="Akshay Goud"
            className="w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-white shadow-xl"
          />

          <div className="text-center md:text-left">
            <p className="text-lg sm:text-xl text-gray-300 mb-3">Hi, I am</p>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
              Edigi Akshay Goud
            </h1>

            <h2 className="text-lg sm:text-xl md:text-2xl text-blue-400">
              Aspiring Full-Stack Developer
            </h2>

            <div className="flex justify-center md:justify-start gap-6 mt-8">
              <a
                href="https://github.com/akshaygoud2047"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub className="text-3xl hover:text-blue-400 transition" />
              </a>

              <a
                href="http://www.linkedin.com/in/edigiakshay"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-3xl hover:text-blue-400 transition" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-16 px-6 max-w-5xl mx-auto">
        <SectionTitle title="ABOUT ME" />

        <p className="text-gray-600 text-base sm:text-lg leading-8 text-center mt-8">
          I'm Akshay Goud, a Computer Science and Engineering student
          specializing in IoT at ACE Engineering College. I'm an aspiring
          Full-Stack Developer passionate about building responsive and
          user-friendly web applications. I work with technologies like
          React.js, JavaScript, Node.js, Express.js, MongoDB, and C++. I also
          practice Data Structures and Algorithms to strengthen my
          problem-solving skills. I'm always eager to learn new technologies,
          explore innovative ideas, and build projects that solve real-world
          problems.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="MY SKILLS" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <h3 className="text-xl font-bold mb-5">{skill.title}</h3>

                <div className="flex gap-5 items-center mb-5 flex-wrap">
                  {skill.icons.map((item, i) => {
                    const Icon = item.icon;

                    return (
                      <div key={i} title={item.name}>
                        <Icon className={`text-4xl ${item.color}`} />
                      </div>
                    );
                  })}
                </div>

                <p className="text-gray-600 leading-7">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="py-16 px-6 max-w-5xl mx-auto">
        <SectionTitle title="EDUCATION" />

        <div className="mt-10 p-6 sm:p-8 bg-white border border-gray-200 rounded-xl shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
            <MdSchool className="text-4xl text-blue-600" />

            <h3 className="text-xl sm:text-2xl font-bold">
              B.Tech - Computer Science and Engineering (IoT)
            </h3>
          </div>

          <p className="text-gray-600 text-lg">ACE Engineering College</p>

          <p className="mt-3 font-semibold text-blue-600">
            3rd Year | CGPA: 8.69
          </p>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="MY PROJECTS" />

          <div className="mt-10">
            <Projects />
          </div>
        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section id="certificates" className="py-16 px-6 max-w-6xl mx-auto">
        <SectionTitle title="CERTIFICATES AND ACHIEVEMENTS" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {certificates.map((certificate, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition"
            >
              <FaCode className="text-3xl text-blue-600 mb-4" />

              <p className="font-semibold text-gray-700 leading-7">
                {certificate}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-[#f5f5f3] text-gray-900 py-16 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="CONTACT ME" />

          {/* CONTACT DETAILS */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5 sm:gap-10 mt-10 mb-12">
            <a
              href="mailto:edigiakshaygoud@gmail.com"
              className="flex items-center gap-3 text-base sm:text-lg hover:text-blue-600 transition break-all"
            >
              <MdEmail className="text-2xl sm:text-3xl shrink-0" />
              edigiakshaygoud@gmail.com
            </a>

            
          </div>

          {/* GOOGLE SHEETS CONTACT FORM */}
          <FormTosheet />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-gray-400 text-center py-6 px-4">
        <p className="text-sm sm:text-base">
          © 2026 Akshay Goud. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

// REUSABLE SECTION TITLE
function SectionTitle({ title, dark = false }) {
  return (
    <div className="text-center">
      <h2
        className={`inline-block text-2xl sm:text-3xl font-bold tracking-widest border-b-4 pb-3 ${
          dark ? "text-white border-blue-400" : "text-black border-blue-600"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

export default App;
