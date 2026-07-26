import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";

const ConnectPage = () => {
  return (
    <section
      id="contact"
      className="min-h-screen py-20 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <h1 className="text-5xl font-bold text-green-400">
            letsConnect()
          </h1>

          <p className="mt-4 text-gray-400 max-w-2xl">
            Have an idea, freelance opportunity, or startup you&apos;d like to
            discuss? I&apos;m always open to building impactful products and
            collaborating with amazing people.
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-12">
          <div className="space-y-6">
            <div className="rounded-2xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-md p-6 hover:border-green-400 transition">
              <div className="flex items-center gap-4">
                <a href="mailto:abdulhamidpatel109@gmail.com">
                <MdEmail className="text-3xl text-green-400" />
                <div>
                  <h2 className="font-semibold text-xl">Email</h2>
                  <p className="text-gray-400">
                    abdulhamidpatel109@gmail.com
                  </p>
                </div>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-md p-6 hover:border-green-400 transition">
              <div className="flex items-center gap-4">
                <IoLocationSharp className="text-3xl text-green-400" />
                <div>
                  <h2 className="font-semibold text-xl">Location</h2>
                  <p className="text-gray-400">
                    Mumbai, India
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-md p-6">
              <h2 className="text-xl font-semibold mb-5">
                Find me on
              </h2>

              <div className="flex gap-5">
                <a
                  href="https://github.com/Abdulhamid109"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center text-2xl hover:bg-green-500 hover:text-black transition"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/abdulhamid109/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center text-2xl hover:bg-green-500 hover:text-black transition"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://instagram.com/patel_abdulhamid109"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center text-2xl hover:bg-green-500 hover:text-black transition"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          
        </div>

        <div className="mt-20 border-t border-zinc-800 pt-8 text-center text-gray-500">
          © {new Date().getFullYear()} Abdulhamid Patel. Crafted with ❤️ using
          Next.js & Tailwind CSS.
        </div>
      </div>
    </section>
  );
};

export default ConnectPage;