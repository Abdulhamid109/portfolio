"use client";

import Link from "next/link";
import React, { useState } from "react";
import { FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gradient-to-r from-black to-zinc-900/80 backdrop-blur-md rounded-b-2xl px-6 py-4 text-white">
      <div className="flex items-center justify-between">
        <Link href={"/"} className="text-2xl font-bold">
          Abdulhamid<span className="text-green-400">Patel</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 font-semibold">
          <Link href={"#about"} className="cursor-pointer hover:text-green-400 transition">
            About
          </Link>
          <Link href={"#techstack"} className="cursor-pointer hover:text-green-400 transition">
            Skills
          </Link>
          <Link href={"#projects"} className="cursor-pointer hover:text-green-400 transition">
            Projects
          </Link>
          <Link href={"#services"} className="cursor-pointer hover:text-green-400 transition">
            Services
          </Link>
          <Link href={"#offers"} className="cursor-pointer hover:text-green-400 transition">
            Offers
          </Link>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://linkedin.com/in/abdulhamid109"
            target="_blank"
            className="flex items-center gap-2 hover:text-green-400 transition"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="https://github.com/abdulhamid109"
            target="_blank"
            className="flex items-center gap-2 hover:text-green-400 transition"
          >
            <FaSquareGithub />
            GitHub
          </a>

          <a 
          href="mailto:abdulhamidpatel109@gmail.com"
          className="flex items-center gap-2 border border-green-500 px-4 py-2 rounded-lg hover:bg-green-500 hover:text-black transition">
            <MdEmail />
            Contact
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-5 border-t border-zinc-700 pt-5">
          <ul className="flex flex-col gap-5 font-semibold">
            <Link href={"#about"} className="hover:text-green-400">About</Link>
            <Link href={"#techstack"} className="hover:text-green-400">Skills</Link>
            <Link href={"#projects"} className="hover:text-green-400">Projects</Link>
            <Link href={"#services"} className="hover:text-green-400">Services</Link>
            <Link href={"#offers"} className="hover:text-green-400">Offers</Link>
          </ul>

          <div className="flex flex-col gap-4 mt-6">
            <a
              href="https://linkedin.com/in/abdulhamid109"
              className="flex items-center gap-2 hover:text-green-400"
            >
              <FaLinkedin />
              LinkedIn
            </a>

            <a
              href="https://github.com/abdulhamid109"
              className="flex items-center gap-2 hover:text-green-400"
            >
              <FaSquareGithub />
              GitHub
            </a>

            <a 
            href="mailto:abdulhamidpatel109@gmail.com"
            className="w-fit flex items-center gap-2 border border-green-500 px-4 py-2 rounded-lg hover:bg-green-500 hover:text-black transition">
              <MdEmail />
              Contact Me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;