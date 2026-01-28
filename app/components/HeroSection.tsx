"use client";

import { FaArrowDown, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden pt-24">
      {/* Full-width fixed background gradient */}
      <div className="fixed inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 -z-10" />

      <div className="w-full h-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-12">
        <div className="w-full grid grid-cols-1 md:grid-cols-[3fr_2fr] items-center gap-12 py-20">
          {/* Left Side */}
          <div className="text-gray-900 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-4">
              Rudrakshi Moudgil
            </h1>
            <p className="text-lg sm:text-xl mb-6 font-medium">
              I&apos;m a{" "}
              <TypeAnimation
                sequence={[
                  "Data Analyst", 2000,
                  "Tech Leader", 2000,
                  "Business Strategist", 2000
                ]}
                speed={50}
                repeat={Infinity}
                cursor
                wrapper="span"
              />
            </p>
            <p className="text-base sm:text-lg leading-relaxed max-w-3xl mx-auto md:mx-0">
              Aspiring product manager with more than 3 years in software and project leadership. Passionate about building user-centric solutions that improve people’s lives. Excels at bridging technical and business teams to ship products fast in high-pressure environments.
            </p>
            <div className="mt-6">
              <a
                href="/Rudrakshi_Moudgil.pdf"
                download
                className="inline-block bg-white text-gray-900 font-semibold py-3 px-6 rounded-full shadow hover:bg-purple-200 transition-colors duration-300"
              >
                Resume
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-col items-center justify-center text-center text-gray-900">
            <div className="w-52 h-52 sm:w-64 sm:h-72 rounded-full overflow-hidden shadow-lg mb-6 border-4 border-gray-900">
              <img
                src="/portfolio.jpg"
                alt="Professional portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold mb-2">
              "Empathy, Data, Action"
            </h2>
            <div className="w-16 h-0.5 bg-gray-900 mb-4"></div>
            <a
              href="https://linkedin.com/in/rudrakshi-moudgil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 hover:text-blue-200 transition-colors"
            >
              <FaLinkedin className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Scroll Arrow */}
        <button
          onClick={() => scrollToSection("about")}
          className="mt-6 p-2 text-gray-900 hover:text-blue-200 transition-colors animate-bounce"
        >
          <FaArrowDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}