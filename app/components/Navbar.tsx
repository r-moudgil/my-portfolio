"use client";

import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 z-50 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="text-2xl font-bold tracking-tight">RM</div>
        <ul className="flex space-x-6 text-sm font-medium">
          <li>
            <a href="#home" className="text-gray-900 hover:text-indigo-400 transition-colors duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="#experience" className="text-gray-900 hover:text-indigo-400 transition-colors duration-300">
              Experience
            </a>
          </li>
          <li>
            <a href="#skills" className="text-gray-900 hover:text-indigo-400 transition-colors duration-300">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="text-gray-900 hover:text-indigo-400 transition-colors duration-300">
              Projects
            </a>
          </li>
          <li>
            <a href="#interests" className="text-gray-900 hover:text-indigo-400 transition-colors duration-300">
              Interests
            </a>
          </li>
          <li>
            <a href="#contact" className="text-gray-900 hover:text-indigo-400 transition-colors duration-300">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;