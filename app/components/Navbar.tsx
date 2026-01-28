"use client";

import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="w-full fixed top-0 z-50 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="text-2xl font-bold tracking-tight">RM</div>

        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-6 text-sm font-medium">
          {["home", "experience", "skills", "projects", "interests", "contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className="hover:font-bold hover:text-gray-200 transition-colors"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-white hover:text-gray-200 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu items */}
      {isOpen && (
        <ul className="md:hidden px-6 pb-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white space-y-4 text-sm font-medium">
          {["home", "experience", "skills", "projects", "interests", "contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={closeMenu}
                className="block hover:font-bold hover:text-gray-200 transition-colors"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
