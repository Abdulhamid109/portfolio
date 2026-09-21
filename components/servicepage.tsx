import React from "react";
import Link from "next/link";
import {
  BsCodeSlash,
  BsPhone,
  BsRobot,
  BsDatabase,
  BsLightningCharge,
  BsArrowUpRight,
} from "react-icons/bs";

const services = [
  {
    icon: <BsCodeSlash />,
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications built for businesses, startups, and growing products.",
    features: [
      "React & Next.js",
      "Node.js & Express",
      "REST APIs",
      "MongoDB",
    ],
  },
  {
    icon: <BsPhone />,
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications with clean interfaces, reliable backend systems, and real-time functionality.",
    features: [
      "Flutter Applications",
      "Android & iOS",
      "API Integration",
      "Firebase & Notifications",
    ],
  },
  {
    icon: <BsRobot />,
    title: "AI & Automation",
    description:
      "Practical AI-powered solutions that automate repetitive tasks, improve workflows, and help businesses work smarter.",
    features: [
      "AI Integrations",
      "Chatbots & Assistants",
      "Workflow Automation",
      "AI-powered Features",
    ],
  },
  {
    icon: <BsDatabase />,
    title: "Backend & APIs",
    description:
      "Scalable backend systems and APIs designed to securely connect applications, users, and business data.",
    features: [
      "Node.js & Express",
      "MongoDB",
      "Authentication",
      "Real-time Systems",
    ],
  },
];

const Servicepage = () => {
  return (
    <section id="services" className="min-h-screen py-20">
      <div className="flex flex-col gap-12">

        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-green-500 mb-5">
            services()
          </h1>

          <p className="text-gray-300 leading-8 text-base sm:text-lg">
            I build modern digital solutions that help businesses turn ideas
            into reliable, scalable, and user-friendly products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-zinc-900/60 border border-zinc-700 p-7
              hover:border-green-500 transition duration-300
              hover:shadow-[0_0_25px_rgba(34,197,94,0.18)]"
            >
              <div className="flex items-center justify-between mb-6">
                <div
                  className="w-12 h-12 rounded-xl bg-green-500/10
                  border border-green-500/20 flex items-center justify-center
                  text-green-400 text-2xl
                  group-hover:bg-green-500/20 transition"
                >
                  {service.icon}
                </div>

                <span className="text-zinc-600 text-sm font-mono">
                  0{index + 1}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-semibold text-white mb-3">
                {service.title}
              </h2>

              {/* Description */}
              <p className="text-gray-400 leading-7 mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              {index==0?<Link
                href="mailto:abdulhamidpatel109@gmail.com?subject=Discuss%20Web%20Development%20based%20project"
                className="inline-flex items-center gap-2 text-green-400
                hover:text-green-300 transition"
              >
                Discuss a project
                <BsArrowUpRight className="text-sm" />
              </Link>:index==1?<Link
                href="mailto:abdulhamidpatel109@gmail.com?subject=Discuss%20Mobile%20App%20Development%20based%20project"
                className="inline-flex items-center gap-2 text-green-400
                hover:text-green-300 transition"
              >
                Discuss a project
                <BsArrowUpRight className="text-sm" />
              </Link>:index==2?<Link
                href="mailto:abdulhamidpatel109@gmail.com?subject=Discuss%20AI%20Automation%20based%20project"
                className="inline-flex items-center gap-2 text-green-400
                hover:text-green-300 transition"
              >
                Discuss a project
                <BsArrowUpRight className="text-sm" />
              </Link>:index==3?<Link
                href="mailto:abdulhamidpatel109@gmail.com?subject=Discuss%20Backend%20And%20API%20based%20project"
                className="inline-flex items-center gap-2 text-green-400
                hover:text-green-300 transition"
              >
                Discuss a project
                <BsArrowUpRight className="text-sm" />
              </Link>:""}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="rounded-2xl border border-zinc-700 bg-zinc-900/60
          p-8 sm:p-10 flex flex-col md:flex-row
          justify-between items-start md:items-center gap-6
          hover:border-green-500 transition duration-300"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BsLightningCharge className="text-green-400" />

              <span className="text-green-400 text-sm font-medium">
                Have a project in mind?
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Let&apos;s build something useful.
            </h2>

            <p className="text-gray-400 mt-2">
              Tell me what you&apos;re trying to build and I&apos;ll help turn
              the idea into a working product.
            </p>
          </div>

          <Link
            href="mailto:abdulhamidpatel109@gmail.com?subject=Project%20Discussion"
            className="shrink-0 px-6 py-3 rounded-xl bg-green-500
            text-black font-semibold hover:bg-green-400 transition
            flex items-center gap-2"
          >
            Start a Project
            <BsArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Servicepage;