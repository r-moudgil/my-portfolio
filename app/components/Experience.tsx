"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-5xl mx-auto bg-purple-100 py-12 px-8 mb-8 rounded-xl border border-gray-200 shadow"
    >
      <h2 className="text-4xl font-serif font-bold text-gray-900 text-center">
        Work Experience
      </h2>
      {/* Gradient underline */}
      <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto my-4" />

      {/* Timeline container with vertical line */}
      <div className="relative pl-10 before:content-[''] before:absolute before:left-4 before:top-10 before:bottom-0 before:w-[2px] before:bg-purple-600 pt-12">
        {/* Job 1 */}
        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Timeline marker dot */}
          <div className="absolute -left-8 top-1 w-4 h-4 bg-indigo-500 rounded-full"></div>

          {/* Job details */}
          <h3 className="text-xl font-semibold">
            Team Leader, Coforge{" "}
            <span className="text-sm font-normal text-slate-600">
              (Oct 2023 – Jul 2024)
            </span>
          </h3>
          <ul className="list-disc pl-5 mt-2 text-slate-800">
            <li>
              Led an 8-engineer team to deliver British Airways website updates
              under a tight 3-month deadline, launching on schedule.
            </li>
            <li>
              Designed SLA dashboards highlighting incident trends, cutting
              average resolution time by 15%.
            </li>
            <li>
              Proactively initiated fortnightly client touchpoints and upskilled
              the team with technical training, boosting efficiency and customer
              satisfaction from 8.0 to 9.3.
            </li>
          </ul>
        </motion.div>

        {/* Job 2 */}
        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="absolute -left-8 top-1 w-4 h-4 bg-indigo-500 rounded-full"></div>
          <h3 className="text-xl font-semibold">
            Software Engineer, Coforge{" "}
            <span className="text-sm font-normal text-slate-600">
              (Jun 2021 – Oct 2023)
            </span>
          </h3>
          <ul className="list-disc pl-5 mt-2 text-slate-800">
            <li>
              Customized British Airways’ website using HP TeamSite, enhancing
              user experience.
            </li>
            <li>
              Migrated BA.com 50+ website pages from legacy CMS to Adobe
              Experience Manager, featuring data integrity, zero downtime, and
              reduced bounce rate by 30%.
            </li>
            <li>
              Secured deployment with zero UAT defects, enabling seamless
              rollout of revenue-generating campaigns.
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}