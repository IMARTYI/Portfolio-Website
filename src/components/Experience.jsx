import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaRegCalendarAlt, FaBriefcase } from "react-icons/fa";
import IHPImage from "../assets/IHP.png";
import VertmixImage from "../assets/vertmix-logo.svg";

const experiences = [
  {
    company: "Interact Health Pro",
    location: "Toronto, ON",
    role: "Full-Stack Mobile Developer Intern",
    period: "Feb 2025 – Jun 2025",
    image: IHPImage,
    tech: ["React Native", "MongoDB", "Express", "Node.js", "Firebase", "Jira"],
    points: [
      "Directly involved with architecture design, developing a MERN stack-based application employing React-Native while adopting the MVC design pattern.",
      "Designed and implemented database using MongoDB with efficient schema design, reducing API calls and lowering latency by 30%.",
      "Configured and integrated authentication with Firebase, enhancing security and reliability.",
      "Collaborated with the dev team using Jira for workflow monitoring and task assignment.",
    ],
  },
  {
    company: "Vertmix",
    location: "Waterloo, ON",
    role: "Front-End Developer Intern",
    period: "May 2024 – Aug 2024",
    image: VertmixImage,
    tech: ["React", "TypeScript", "Axios", "Git"],
    points: [
      "Implemented user interfaces in React, translating wireframes into functional components for 2,500+ users.",
      "Integrated APIs using Axios to dynamically load React components while maintaining performance.",
      "Leveraged TypeScript for scalable, responsive web pages, boosting usability across devices.",
      "Used Git for version control, ensuring organized collaboration and workflow consistency.",
    ],
  },
];

export const Experience = () => {
  return (
    <div className="relative max-w-5xl mx-auto py-8 px-4">
      {/* Timeline line: left on mobile, centered on desktop */}
      <div className="absolute left-8 md:left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-green-500 via-green-600/60 to-transparent" />

      <div className="space-y-12 md:space-y-16">
        {experiences.map((exp, index) => {
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className={`relative flex w-full ${
                isLeft ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* Timeline marker */}
              <div className="absolute left-4 md:left-1/2 top-8 -translate-x-1/2 z-10">
                <span className="absolute inset-0 rounded-full bg-green-500 opacity-60 animate-ping" />
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-green-600 border-2 border-white shadow-lg shadow-green-900/50">
                  <FaBriefcase className="text-white text-xs" />
                </span>
              </div>

              {/* Card */}
              <div className="group ml-12 md:ml-0 w-full md:w-[calc(50%-2.5rem)] rounded-2xl border border-white/20 bg-green-600/40 backdrop-blur-md p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-green-400 hover:shadow-2xl hover:shadow-green-900/40">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  {exp.image && (
                    <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-md">
                      <img
                        src={exp.image}
                        alt={`${exp.company} logo`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 className="text-xl font-serif font-bold text-white leading-tight">
                      {exp.role}
                    </h2>
                    <p className="mt-1 font-semibold text-green-200">
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex flex-wrap gap-2 mb-5 text-xs text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1">
                    <FaRegCalendarAlt className="text-green-300" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1">
                    <FaMapMarkerAlt className="text-green-300" />
                    {exp.location}
                  </span>
                </div>

                <hr className="mb-5 border-white/15" />

                {/* Highlights */}
                <ul className="space-y-3 text-sm md:text-base text-gray-100">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech badges (matches project cards) */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-green-500 px-2 py-1 text-xs text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
