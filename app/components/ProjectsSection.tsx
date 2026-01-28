 

/** app/components/ProjectsSection.tsx */
"use client";
import React from "react";
import { motion } from "framer-motion";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Paperless Initiative for Bascule Underwriting (Insurtech Company)",
      category: "Project Management",
      imageSrc: "/horses.jpg",
      alt: "Bascule logo",
      description: "Digitize Bascule’s manual claims workflow",
      outcomes: [
        "Project Manager for a 6-person team: Owned requirements & delivery execution",
        "Maintained sprint documentation and backlogs",
        "Shipped core product capabilities: achieved 95% extraction accuracy and reduced processing time from 8 minutes to 20–40 seconds per document, driving faster throughput and fewer manual errors",
      ],
      technologies: ["Agile", "Microsoft Planner", "Google Suite"]
    },
    {
      title: "PhoThom Restaurant Data Analysis",
      category: "Analytics",
      imageSrc: "/pho-thom.png",
      alt: "PhoThom Restaurant Data Analysis project screenshot",
      description: "Analyze customer reviews across multiple platforms to identify sales opportunities and improve customer satisfaction",
      outcomes: [
        "Managed a team of 4 in data collection and analysis, leveraging SQL and an LLM for sentiment analysis, which reduced data preparation time by 20%",
        "Built entity-relationship and process workflows in Lucidchart to visualize insights and optimize decision-making",
        "Delivered recommendations to increase sales and enhance customer experience"
      ],
      technologies: ["SQL", "Python", "LangChain"]
    },
    {
      title: "YouTube Video Success Predictor",
      category: "Analytics",
      imageSrc: "/youtubepredict.png",
      alt: "YouTube Video Success Predictor project screenshot",
      description: "Predict the likelihood of a YouTube video's success using classification models",
      outcomes: [
        "Performed feature engineering and data preprocessing in R to optimize model performance and identify key success factors",
        "Applied multiple machine learning models (Decision Tree, Random Forest, XGBoost) achieving 85% accuracy",
        "Analyzed video metadata and engagement metrics to identify key factors influencing success"
      ],
      technologies: ["R", "XGBoost", "Random Forest"]
    },
    {
      title: "SeaSure – Blockchain Traceability for Salmon Supply Chain",
      category: "Supply Chain/Blockchain",
      imageSrc: "/Salmon-cooked.webp",
      alt: "Salmon supply chain being traced by blockchain",
      description: "Build an end-to-end traceability system to reduce seafood mislabeling and cut traceback time from day to second using on-chain records and incentives",
      outcomes: [
        "Designed smart contracts for batch events, using role-based access control across supply chain stakeholders",
        "Implemented NFT-based batch certificates (ERC-721) and a token incentive mechanism",
        "Built a Streamlit consumer transparency portal integrated via Web3.py, enabling users to retrieve verified batch history",
        "Developed product strategy elements including target segments, value proposition & revenue streams"
      ],
      technologies: ["Ethereum sepolia", "Remix", "Python", "Web3"]
    }
  ];
  return (
    <section id="projects" className="max-w-5xl mx-auto bg-purple-100 py-12 px-8 mb-8 rounded-xl border border-purple-600 shadow">
      <div className="text-center mb-16">
      <h2 className="text-4xl font-serif font-bold text-gray-900 text-center">Projects</h2>
      {/* Gradient underline */}
      <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto my-4" />
      <p className="text-lg text-black max-w-2xl mx-auto">
            Here are my projects that help me expand upon my knowledge base! These projects have also helped me identify and solve the problems around me - whether it be optimizing, automating or finding ways to solve an exisiting problem.
          </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-white text-slate-800 border border-gray-200 rounded-xl shadow hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="relative">
              <img src={project.imageSrc} alt={project.alt} className="w-full h-56 object-cover rounded-t-xl" />
              <span className="absolute top-2 left-2 bg-white text-indigo-800 border border-indigo-300 text-xs font-semibold px-3 py-1 rounded">{project.category}</span>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-slate-600 mb-4">{project.description}</p>
              <h4 className="font-semibold">Key Outcomes:</h4>
              <ul className="list-disc pl-5 mt-2 space-y-2">
                {project.outcomes.map((item, i) => (
                  <li key={i} className="text-slate-600">{item}</li>
                ))}
              </ul>
              <h4 className="font-semibold mt-4">Technologies:</h4>
              <div className="flex flex-wrap mt-2">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-200 text-slate-800 text-xs font-medium px-2 py-1 rounded-full mr-2 mb-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}