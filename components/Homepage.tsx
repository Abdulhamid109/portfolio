import React from "react";
import RainEffect from "./RainEffect";

const Homepage = () => {
  return (
    <section className="relative min-h-screen flex items-center py-20 overflow-hidden">
      <RainEffect />

      <div className="relative z-10 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
          <p className="text-lg text-gray-300">Hello, I&apos;m</p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-green-500 leading-tight">
            {"<"}Abdulhamid
            <br />
            Patel {"/>"}
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 max-w-xl">
            Software Developer based in India
          </p>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 mt-4">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-green-400">1.5+</h2>
              <p className="text-gray-400 uppercase text-sm tracking-wider">
                Years of Experience
              </p>
            </div>

            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-green-400">10+</h2>
              <p className="text-gray-400 uppercase text-sm tracking-wider">
                Industrial Projects Completed
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="/abdimg.png"
            alt="Abdulhamid Patel"
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover rounded-full border-4 border-green-500 shadow-[0_0_50px_rgba(34,197,94,0.4)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Homepage;