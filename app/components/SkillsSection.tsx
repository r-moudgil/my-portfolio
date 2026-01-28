'use client';

import { Code, Server, Database, Palette, Smartphone, Globe, GlobeX } from 'lucide-react';
import { AiFillProduct, AiOutlineProduct } from 'react-icons/ai';
import ProjectCard from './ProjectCard';
import { FaProductHunt } from 'react-icons/fa6';
import { GrProductHunt } from 'react-icons/gr';
import { BsPeople } from 'react-icons/bs';

export default function SkillsSection() {
  const skills = [
    {
      icon: Database,
      title: 'Data Analystics & Business Intelligence',
      description: 'SQL, Excel, Python, R, PowerBI, Google Analytics, KPI Tracking, ETL Processes, Data Processing, Data Pipelines, Buisness Process Modelling',
      color: 'text-blue-600',
    },
    {
      icon: BsPeople,
      title: 'Management',
      description: 'Agile, Scrum, JIRA, Stakeholder Collaboration, Figma, Lovable, Replit',
      color: 'text-green-600',
    },
    {
      icon: AiOutlineProduct,
      title: 'Product Startegy & User Insights',
      description: 'Product Roadmapping, Market startegy, Customer Segmentation, Behaviour Analytics, User Research & Empathy',
      color: 'text-purple-600',
    }
  ];

  return (
    <section id="skills" className="max-w-5xl mx-auto bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-12 px-8 mb-8 rounded-xl border border-gray-200 shadow">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-900 text-center">Skills & Expertise</h2>
          {/* Gradient underline */}
      <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto my-4" />
          <p className="text-lg text-black max-w-2xl mx-auto">
            A diverse skill set built through years of hands-on experience and continuous learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <skill.icon className={`w-12 h-12 mb-4 ${skill.color}`} />
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-gray-600">{skill.description}</p>
            </div>
          ))}
        </div>
    </section>
  );
}