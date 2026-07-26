import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    name: "Queueless",
    image: "Screenshot (188).png",
    description:
      "Real-time queue management platform that helps businesses reduce waiting time using live queue tracking, location-aware notifications, and Socket.IO.",
    tech: ["Flutter", "Node.js", "MongoDB", "Socket.IO" ,"Firebase Cloud" ,"GCP"],
    github: "https://github.com/Abdulhamid109/Queueless-App",
    live: "https://qlessa.vercel.app",
  },
  {
    name: "Cropide",
    image: "Screenshot (183).png",
    description:
      "An AI based Crop determining System build for Farmers using Machine Learning, FastAPI, and Next.js.",
    tech: ["Next.js", "FastAPI", "Python", "MongoDB","LLM" ,],
    github: "https://github.com/Abdulhamid109/Cropide",
    live: "https://cropide.vercel.app/",
  },
  {
    name: "Fitly",
    image: "Screenshot (187).png",
    description:
      "TakeJob An AI-based Job Preparation tool used to help the Job seekers in their Job-Seeking Journey",
    tech: ["Next.js", "Express", "MongoDB" ,"Redis", "AI" ,"NLP" ,"LLM"],
    github: "https://github.com/Abdulhamid109/Fitly",
    live: "https://takejob.vercel.app/",
  },
];

const Projectspage = () => {
  return (
    <section id="projects" className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-green-400">
            projects()
          </h1>

          {/* <a
            href="#"
            className="text-sm text-green-400 underline hover:text-green-300 transition self-start sm:self-auto"
          >
            View All Projects →
          </a> */}
        </div>

        <p className="text-gray-400 max-w-3xl text-base sm:text-lg mb-10">
          A collection of projects I&apos;ve built using modern technologies,
          focusing on solving real-world problems with scalable and intuitive
          solutions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-green-400 hover:shadow-[0_0_35px_rgba(34,197,94,0.25)]"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-52 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-semibold text-green-400">
                  {project.name}
                </h2>

                <p className="mt-3 text-gray-400 leading-7 text-sm">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs bg-green-500/10 border border-green-500/30 text-green-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex justify-center items-center gap-2 bg-green-500 text-black font-semibold py-2.5 rounded-lg hover:bg-green-400 transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex justify-center items-center gap-2 border border-zinc-600 py-2.5 rounded-lg hover:border-green-400 hover:text-green-400 transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projectspage;