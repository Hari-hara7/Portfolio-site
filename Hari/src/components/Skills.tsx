import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaGitAlt, FaCuttlefish, FaArrowRight
} from "react-icons/fa";
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiFirebase, SiMongodb,
  SiExpress, SiMysql, SiPostman, SiGoogleanalytics, SiVite,
  SiGithub, SiOpenai, SiPostgresql, SiPrisma
} from "react-icons/si";

const skillsByCategory = {
  "Frontend": [
    { name: "React", icon: <FaReact />, level: "Expert" },
    { name: "Next.js 15", icon: <SiNextdotjs />, level: "Advanced" },
    { name: "TypeScript", icon: <SiTypescript />, level: "Advanced" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, level: "Expert" },
    { name: "JavaScript (ES6+)", icon: <FaJs />, level: "Expert" },
    { name: "Vite", icon: <SiVite />, level: "Advanced" },
    { name: "HTML5 / CSS3", icon: <FaHtml5 />, level: "Expert" },
  ],
  "Backend & API": [
    { name: "Node.js", icon: <FaNodeJs />, level: "Advanced" },
    { name: "Express.js", icon: <SiExpress />, level: "Advanced" },
    { name: "RESTful APIs", icon: <SiPostman />, level: "Advanced" },
    { name: "Prisma ORM", icon: <SiPrisma />, level: "Advanced" },
  ],
  "Databases": [
    { name: "PostgreSQL", icon: <SiPostgresql />, level: "Advanced" },
    { name: "MongoDB", icon: <SiMongodb />, level: "Advanced" },
    { name: "Firebase Firestore", icon: <SiFirebase />, level: "Proficient" },
    { name: "MySQL", icon: <SiMysql />, level: "Proficient" },
  ],
  "Tools & AI": [
    { name: "Git & GitHub", icon: <SiGithub />, level: "Expert" },
    { name: "OpenAI / Gemini APIs", icon: <SiOpenai />, level: "Advanced" },
    { name: "Postman", icon: <SiPostman />, level: "Advanced" },
    { name: "Google Analytics", icon: <SiGoogleanalytics />, level: "Proficient" },
    { name: "C++", icon: <FaCuttlefish />, level: "Proficient" },
  ]
};

type CategoryKey = keyof typeof skillsByCategory;

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryKey>("Frontend");

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-black bg-texture-grid border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 pb-6 border-b border-neutral-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              03 // Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans">
              Technical Stack
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Proficiencies across modern engineering tooling, typed functional programming, and database architecture.
          </p>
        </div>

        {/* Category Selector Tabs with White Active Button */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-neutral-850">
          {(Object.keys(skillsByCategory) as CategoryKey[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skillsByCategory[activeTab].map((skill, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl text-neutral-300 group-hover:text-white transition-colors">
                  {skill.icon}
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                  {skill.level}
                </span>
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-white tracking-tight">
                  {skill.name}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Skills CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-neutral-200 active:scale-[0.98] transition-all shadow-sm"
          >
            <span>View Comprehensive Technical Skills Breakdown</span>
            <FaArrowRight size={12} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Skills;
