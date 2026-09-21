import Link from "next/link";
import React from "react";
import { BiMailSend } from "react-icons/bi";
import { BsCode } from "react-icons/bs";
import { GrDocument } from "react-icons/gr";

const Aboutpage = () => {
  return (
    <section id="about" className="min-h-screen py-20">
      <div className="flex flex-col lg:flex-row justify-between gap-12">
        <div className="lg:w-2/3">
          <h1 className="text-4xl sm:text-5xl font-bold text-green-500 mb-8">
            aboutUs()
          </h1>

          <div className="space-y-5 text-gray-300 leading-8 text-base sm:text-lg">
            <p>
              I&apos;m Abdulhamid, a Full-Stack Software Developer and AI
              enthusiast passionate about building products that solve
              real-world problems.
            </p>

            <p>
              Over the past 1.5+ years, I&apos;ve worked across the modern web
              and mobile ecosystem, developing applications using Flutter,
              Next.js, React, Node.js, Express, MongoDB, and Python. I enjoy
              designing scalable backend systems, creating intuitive user
              experiences, and integrating AI into practical applications.
            </p>

            <p>
              Rather than building projects just to learn technologies, I focus
              on solving meaningful problems.
            </p>

            <p>
              One of my biggest projects is <a href="https://qlessa.vercel.app" target="blank" className="text-green-400 font-semibold">Queueless</a>, a
              real-time queue management platform that helps businesses reduce
              waiting times through live queue tracking, intelligent scheduling,
              location-aware notifications, and real-time updates using
              WebSockets.
            </p>

            <p>
              I&apos;ve also built <a href="https://cropide.vercel.app" target="blank"  className="text-green-400 font-semibold">Cropide</a>, an AI-powered crop
              recommendation platform that combines machine learning with modern
              web technologies.
            </p>

            <div>
              <h3 className="text-xl font-semibold text-white mb-3">
                Areas I&apos;m passionate about
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-disc pl-5">
                <li>Artificial Intelligence & Machine Learning</li>
                <li>System Design</li>
                <li>Backend Architecture</li>
                <li>Real-Time Applications</li>
                <li>Automation</li>
                <li>Startup Product Development</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:w-1/3 flex flex-col gap-6">
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-700 p-6 hover:border-green-500 transition duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)]">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">
                  Full-Stack Developer
                </h2>
                <Link href={"#projects"} className="hover:underline text-green-400 mt-2">Building scalable products</Link>
              </div>

              <BsCode className="text-green-400 text-3xl" />
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-700 p-6 hover:border-green-500 transition duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)]">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">
                  Available for Freelance
                </h2>
                <Link href={"mailto:abdulhamid109@gmail.com"} className="text-green-400 mt-2 hover:underline">Let&apos;s build together</Link>
              </div>

              <BiMailSend className="text-green-400 text-3xl" />
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-700 p-6 hover:border-green-500 transition duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)]">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">Resume</h2>
                <Link 
                href={"https://ik.imagekit.io/abdulhamid109/New_Abdulhamid_resume.pdf"}
                className="text-green-400 mt-2 hover:underline">View CV</Link>
              </div>

              <GrDocument className="text-green-400 text-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutpage;