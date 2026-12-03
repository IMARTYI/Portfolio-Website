import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaProjectDiagram,
  FaChevronDown,
  FaGraduationCap,
  FaRegCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import brockPhoto from "../assets/brock.png";

const courses = [
  {
    code: "COSC 2P03",
    title: "Advanced Data Structures",
    description:
      "This course deepened my understanding of complex data structures like trees, graphs, and hash tables, along with advanced techniques in sorting, searching, recursion, and algorithm analysis. I gained hands-on experience implementing and optimizing these structures for various real-world applications.",
  },
  {
    code: "COSC 2P12",
    title: "Computer Architecture",
    description:
      "Focusing on the evolution of digital computers, this course covered the architecture of modern computers, including functional units, control, buses, and memory management. I developed a strong understanding of low-level computer operations and programming in assembly language.",
  },
  {
    code: "COSC 3P94",
    title: "Human Computer Interaction",
    description:
      "This course explored the human aspect of computing, teaching me to design user-friendly systems by considering human factors and various interaction paradigms. I applied design methodologies such as GOMS and Task Analysis to optimize the user experience.",
  },
  {
    code: "COSC 4P14",
    title: "Advanced Computer Networks",
    description:
      "Through this course, I gained expertise in networking protocols and distributed systems, with a focus on their applications and underlying principles. This course has strengthened my understanding of modern networking technologies.",
  },
  {
    code: "COSC 4P84",
    title: "Natural Language Processing",
    description:
      "I explored the intersection of machine learning and natural language processing, learning advanced algorithms and techniques for processing and understanding human language. This course equipped me with the knowledge to apply these techniques to real-world tasks like sentiment analysis and language modeling.",
  },
  {
    code: "COSC 3P95",
    title: "Software Testing",
    description:
      "This course focused on various software development principles beyond programming, such as debugging, testing, and performance evaluation. I learned techniques for ensuring software quality through static and dynamic analysis, regression testing, and defect tracking.",
  },
];

const projects = [
  {
    title: "Detoxifying ChatGPT via Prompt Engineering",
    description:
      "Leveraged advanced techniques to filter harmful or inappropriate outputs utilizing the safe edit dataset and prompt engineering techniques.",
  },
  {
    title: "Genetic Algorithm to Decrypt Text",
    description:
      "Employing algorithms such as tournament selection, crossover methods, mutation, and elitism. Regularly converged on 93% accuracy.",
  },
];

function Education() {
  const [open, setOpen] = useState({});

  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="flex w-full justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.1 }}
        className="w-full max-w-5xl rounded-2xl border border-white/20 bg-green-600/40 backdrop-blur-md p-6 md:p-8 shadow-xl transition-all duration-300 hover:border-green-400 hover:shadow-2xl hover:shadow-green-900/40"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-md">
            <img
              alt="Brock University logo"
              src={brockPhoto}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
              Brock University
            </h2>
            <p className="mt-1 flex items-center gap-2 font-semibold text-green-200">
              <FaGraduationCap />
              Bachelor of Science in Computer Science (Honours)
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-white">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1">
                <FaRegCalendarAlt className="text-green-300" />
                Sept 2020 – July 2025
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1">
                <FaMapMarkerAlt className="text-green-300" />
                St. Catharines, ON
              </span>
            </div>
          </div>
        </div>

        <hr className="my-6 border-white/15" />

        <p className="mb-8 text-gray-100 leading-relaxed">
          Throughout my Bachelor of Science in Computer Science (Honours) at
          Brock University, I have undertaken a variety of challenging and
          enriching courses that have shaped my skills and knowledge in both
          foundational and advanced areas of computer science.
        </p>

        <Section
          icon={<FaCode />}
          title="Relevant Coursework"
          items={courses}
          category="courses"
          open={open}
          toggle={toggle}
        />

        <Section
          icon={<FaProjectDiagram />}
          title="Notable Projects"
          items={projects}
          category="projects"
          open={open}
          toggle={toggle}
        />
      </motion.div>
    </div>
  );
}

function Section({ icon, title, items, category, open, toggle }) {
  return (
    <div className="mb-8 last:mb-0">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
        <span className="text-green-300">{icon}</span>
        {title}
      </h3>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
        {items.map((item, index) => {
          const key = `${category}-${index}`;
          const isOpen = !!open[key];
          return (
            <li
              key={key}
              className={`overflow-hidden rounded-xl border bg-black/20 transition-colors duration-300 ${
                isOpen
                  ? "border-green-400"
                  : "border-white/10 hover:border-green-400/60"
              }`}
            >
              <button
                onClick={() => toggle(key)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-white transition-colors duration-200 hover:bg-green-500/20"
              >
                <span className="flex flex-col">
                  {item.code && (
                    <span className="mb-1 w-fit rounded bg-green-500 px-2 py-0.5 text-[10px] font-semibold tracking-wide">
                      {item.code}
                    </span>
                  )}
                  <span className="font-semibold">{item.title}</span>
                </span>
                <FaChevronDown
                  className={`shrink-0 text-green-300 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <p className="px-4 pb-4 text-sm leading-relaxed text-gray-200">
                      {item.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Education;
