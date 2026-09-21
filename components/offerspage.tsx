import React from "react";
import Link from "next/link";
import {
  BsGlobe2,
  BsPhone,
  BsRobot,
  BsArrowUpRight,
  BsCheck2,
} from "react-icons/bs";

const offers = [
  {
    icon: <BsGlobe2 />,
    title: "Business Website",
    price: "From ₹10K",
    description:
      "A modern, responsive website designed to give your business a professional online presence.",
    features: [
      "Responsive design",
      "Modern UI",
      "Contact integration",
      "SEO-friendly structure",
      "Deployment included",
    ],
  },
  {
    icon: <BsPhone />,
    title: "Web / Mobile App",
    price: "From ₹25K",
    description:
      "A custom application built around your business workflow, customers, and specific requirements.",
    features: [
      "Custom UI & UX",
      "Backend & database",
      "Authentication",
      "API integration",
      "Deployment support",
    ],
    featured: true,
  },
  {
    icon: <BsRobot />,
    title: "AI Automation",
    price: "From ₹15K",
    description:
      "Practical AI-powered automation that helps reduce repetitive work and improve business workflows.",
    features: [
      "AI integration",
      "Chatbots & assistants",
      "Workflow automation",
      "API integrations",
      "Custom business logic",
    ],
  },
];

const Offerspage = () => {
  return (
    <section id="offers" className="min-h-screen py-20">
      <div className="flex flex-col gap-12">

        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-green-500 mb-5">
            offers()
          </h1>

          <p className="text-gray-300 leading-8 text-base sm:text-lg">
            Simple starting packages for businesses and startups looking to
            build, improve, or automate their digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <div
              key={index}
              className={`relative flex flex-col rounded-2xl p-7
              bg-zinc-900/60 border transition duration-300
              ${
                offer.featured
                  ? "border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.15)]"
                  : "border-zinc-700 hover:border-green-500 hover:shadow-[0_0_25px_rgba(34,197,94,0.18)]"
              }`}
            >
              {offer.featured && (
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-green-500 text-black text-xs font-semibold">
                  Most Requested
                </div>
              )}

              <div
                className="w-12 h-12 rounded-xl bg-green-500/10
                border border-green-500/20 flex items-center justify-center
                text-green-400 text-2xl mb-6"
              >
                {offer.icon}
              </div>

              <h2 className="text-2xl font-semibold text-white">
                {offer.title}
              </h2>

              <div className="mt-4 mb-4">
                <span className="text-3xl font-bold text-green-400">
                  {offer.price}
                </span>
              </div>

              <p className="text-gray-400 leading-7 mb-7">
                {offer.description}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {offer.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center gap-3 text-sm text-gray-300"
                  >
                    <BsCheck2 className="text-green-400 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {index==0?<Link
                href="mailto:abdulhamidpatel109@gmail.com?subject=Open%20for%20Negotiations%20on%20Business%20Website"
                className={`w-full py-3 rounded-xl flex items-center
                justify-center gap-2 font-semibold transition ${
                  offer.featured
                    ? "bg-green-500 text-black hover:bg-green-400"
                    : "border border-zinc-600 text-white hover:border-green-500 hover:text-green-400"
                }`}
              >
                Open for Negotiation
                <BsArrowUpRight />
              </Link>:index==1?<Link
                href="mailto:abdulhamidpatel109@gmail.com?subject=Open%20for%20Negotiations%20on%20Web/Mobile%20App"
                className={`w-full py-3 rounded-xl flex items-center
                justify-center gap-2 font-semibold transition ${
                  offer.featured
                    ? "bg-green-500 text-black hover:bg-green-400"
                    : "border border-zinc-600 text-white hover:border-green-500 hover:text-green-400"
                }`}
              >
                Open for Negotiation
                <BsArrowUpRight />
              </Link>:index==2?<Link
                href="mailto:abdulhamidpatel109@gmail.com?subject=Open%20for%20Negotiations%20on%20AI%20Automation"
                className={`w-full py-3 rounded-xl flex items-center
                justify-center gap-2 font-semibold transition ${
                  offer.featured
                    ? "bg-green-500 text-black hover:bg-green-400"
                    : "border border-zinc-600 text-white hover:border-green-500 hover:text-green-400"
                }`}
              >
                Open for Negotiation
                <BsArrowUpRight />
              </Link>:""}
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl border border-zinc-700 bg-zinc-900/60
          p-8 sm:p-10 flex flex-col md:flex-row
          justify-between items-start md:items-center gap-6
          hover:border-green-500 transition duration-300"
        >
          <div>
            <p className="text-green-400 text-sm font-medium mb-2">
              Something more specific?
            </p>

            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Need a custom solution?
            </h2>

            <p className="text-gray-400 mt-2 max-w-2xl">
              Every project is different. Tell me what you need and I can
              create a solution around your requirements and budget.
            </p>
          </div>

          <Link
            href="mailto:abdulhamidpatel109@gmail.com?subject=Discuss%20a%20custom%20project"
            className="shrink-0 px-6 py-3 rounded-xl bg-green-500
            text-black font-semibold hover:bg-green-400 transition
            flex items-center gap-2"
          >
            Discuss Your Project
            <BsArrowUpRight />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Offerspage;