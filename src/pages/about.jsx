import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaLaptopCode,
  FaLanguage,
  FaNetworkWired,
  FaRocket,
  FaChevronDown,
} from "react-icons/fa";
import { DiJava, DiPython, DiNodejs, DiReact, DiHtml5, DiCss3 } from "react-icons/di";
import { SiFlask, SiJavascript, SiMysql } from "react-icons/si";

const card =
  "rounded-2xl border border-white/20 bg-green-600/40 backdrop-blur-md p-6 shadow-xl transition-all duration-300 hover:border-green-400 hover:shadow-2xl hover:shadow-green-900/40";

const skills = [
  { name: "Java", Icon: DiJava, color: "text-yellow-500" },
  { name: "Python", Icon: DiPython, color: "text-blue-400" },
  { name: "Node.js", Icon: DiNodejs, color: "text-green-400" },
  { name: "React", Icon: DiReact, color: "text-blue-500" },
  { name: "Flask", Icon: SiFlask, color: "text-gray-300" },
  { name: "SQL", Icon: SiMysql, color: "text-blue-600" },
  { name: "HTML", Icon: DiHtml5, color: "text-orange-500" },
  { name: "CSS", Icon: DiCss3, color: "text-blue-400" },
  { name: "JavaScript", Icon: SiJavascript, color: "text-yellow-300" },
];

const interests = [
  {
    title: "Web Development",
    Icon: FaLaptopCode,
    text: "My journey in web development began with creating a simple website using just HTML. From there, I explored CSS, JavaScript, and modern frameworks like React and Tailwind CSS to build dynamic and visually appealing interfaces. I’ve also worked on backend technologies like Flask and Express.js to create robust web applications. I’m passionate about staying updated with cutting-edge tools in this ever-evolving field.",
  },
  {
    title: "Natural Language Processing (NLP)",
    Icon: FaLanguage,
    text: "NLP fascinates me due to its potential in bridging the gap between humans and machines. I’ve worked on projects involving sentiment analysis, text classification, and fine-tuning transformer models like BERT to perform emotion recognition and irony detection. Exploring AI’s ability to process and understand language continues to drive my curiosity.",
  },
  {
    title: "Computer Networking",
    Icon: FaNetworkWired,
    text: "With a strong foundation in networking, I am intrigued by how interconnected systems communicate efficiently and securely. I’ve explored protocols, socket programming, and network troubleshooting, which have deepened my understanding of this field in computer science.",
  },
  {
    title: "Future Goals: Skateboarding Trick Recognition App",
    Icon: FaRocket,
    text: "One of my main goals is to build an AI-powered skateboarding trick recognition app. This app, called Skeptic, will allow users to upload videos of their tricks, which will then be evaluated using computer vision techniques. Friends can provide feedback on whether the trick was successfully landed, and points will be awarded for successful tricks. This app combines my passion for skateboarding and my love for programming, showcasing how technology can enhance sports and community engagement.",
  },
];

function AboutMe() {
  const [open, setOpen] = useState(null);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Profile */}
        <div className={`md:col-span-1 ${card}`}>
          <div className="flex flex-col items-center">
            <img
              src="david3.jpg"
              alt="David Martin"
              className="mb-4 h-32 w-32 rounded-full border-2 border-white object-cover shadow-lg"
            />
            <h1 className="text-xl font-serif font-bold text-white">David Martin</h1>
          </div>
          <hr className="my-6 border-white/15" />
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
            Technical Skills
          </h3>
          <ul className="space-y-2 text-lg text-white">
            {skills.map(({ name, Icon, color }) => (
              <li key={name} className="flex items-center gap-3">
                <Icon className={`text-2xl ${color}`} /> {name}
              </li>
            ))}
          </ul>
        </div>

        {/* About + Interests */}
        <div className={`md:col-span-3 ${card}`}>
          <h2 className="mb-4 text-3xl font-serif font-bold text-white">About Me</h2>
          <p className="leading-relaxed text-gray-100">
            Welcome to my website! My name is David Martin, and I am a Computer
            Science student at Brock University. I began my programming journey
            at the age of 18 during my final year of high school. Since then,
            I’ve been passionate about exploring the vast and exciting world of
            Computer Science while honing my practical coding skills. Below,
            you’ll find my interests and the projects I have completed or am
            currently working on. Enjoy your stay!
          </p>

          <h3 className="mb-4 mt-8 text-sm font-bold uppercase tracking-wider text-white">
            Interests
          </h3>
          <ul className="space-y-3">
            {interests.map(({ title, Icon, text }, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={title}
                  className={`overflow-hidden rounded-xl border bg-black/20 transition-colors duration-300 ${
                    isOpen ? "border-green-400" : "border-white/10 hover:border-green-400/60"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-white transition-colors duration-200 hover:bg-green-500/20"
                  >
                    <span className="flex items-center gap-3 font-semibold">
                      <Icon className="shrink-0 text-green-300" />
                      {title}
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
                        <p className="px-4 pb-4 text-sm leading-relaxed text-gray-200 md:text-base">
                          {text}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
