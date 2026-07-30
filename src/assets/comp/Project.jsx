import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "Weather App",
      image: "/1.png",
      description:
        "A responsive weather application that displays real-time weather information using OpenWeather API.",
      tech: ["React", "Axios", "OpenWeather API", "CSS"],
      github: "https://github.com/anshumanchaubey21-jpg",
     
      status: "Completed",
    },

    {
      title: "Gym Tracker",
      image: "/2.png",
      description:
        "A workout tracking application built with React, Context API and useReducer for efficient state management.",
      tech: ["React", "Context API", "useReducer", "Bootstrap"],
      github: "https://github.com/anshumanchaubey21-jpg",
      live: "https://workouttt.netlify.app/",
      status: "Completed",
    },

    {
      title: "E-Commerce Application",
      image: "/3.png",
      description:
        "A MERN Stack E-Commerce project currently under development.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "#",
      live: "#",
      status: "In Progress",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-blue-500">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Some projects I have built using modern technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <span
                  className={`inline-block mt-3 mb-4 px-3 py-1 rounded-full text-sm ${
                    project.status === "Completed"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {project.status}
                </span>

                <p className="text-gray-400 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                  >
                    <FaGithub />
                    Github
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;