import React from "react";
import {
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPython,
  SiFastapi,
  SiTailwindcss,
  SiFirebase,
  SiSocketdotio,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiFigma,
} from "react-icons/si";

const techStack = [
  {
    title: "Frontend",
    technologies: [
      { name: "Flutter", icon: <SiFlutter /> },
      { name: "React", icon: <SiReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "Socket.IO", icon: <SiSocketdotio /> },
    ],
  },
  {
    title: "Database",
    technologies: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  {
    title: "Programming",
    technologies: [
      { name: "JavaScript", icon: <SiReact /> },
      { name: "Python", icon: <SiPython /> },
    ],
  },
  {
    title: "Tools",
    technologies: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Docker", icon: <SiDocker /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Figma", icon: <SiFigma /> },
    ],
  },
];

const TechStackPage = () => {
  return (
    <section
      id="techstack"
      className="min-h-screen py-20 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-green-400 mb-3">
          techSkills()
        </h1>

        <p className="text-gray-400 max-w-2xl mb-12">
          Technologies I use to design, build, deploy, and scale modern web,
          mobile, and AI-powered applications.
        </p>

        <div className="space-y-10">
          {techStack.map((category) => (
            <div key={category.title}>
              <h2 className="text-2xl font-semibold text-green-300 mb-5">
                {category.title}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {category.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="group rounded-2xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-md p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:border-green-400 hover:shadow-[0_0_25px_rgba(34,197,94,0.35)]"
                  >
                    <div className="text-5xl text-green-400 group-hover:scale-110 transition-transform">
                      {tech.icon}
                    </div>

                    <p className="font-medium text-gray-200">
                      {tech.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackPage;