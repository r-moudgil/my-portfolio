import React from "react";

export default function ResumeSection() {
  return (
    <section id="resume" className="max-w-5xl mx-auto py-12 px-8 bg-white text-center mb-8 rounded-xl border border-gray-200 shadow">
      <h2 className="text-3xl font-bold mb-4 text-slate-800">Resume</h2>
      <p className="text-lg text-slate-600 mb-6">
        For more details about my background and skills, you can download my resume below.
      </p>
      <a
        href="/Rudrakshi_Moudgil.pdf"
        download
        className="inline-block bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-full shadow hover:bg-indigo-600 transition-colors duration-300"
      >
        Download Resume
      </a>
    </section>
  );
}