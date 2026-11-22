import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGit, FaGithub, FaCuttlefish,
  FaNodeJs, FaSearch
} from "react-icons/fa";
import {
  SiNextdotjs, SiFirebase, SiExpress, SiMongodb, SiPrisma,
  SiNetlify, SiVercel, SiGoogleanalytics, SiPostman, SiTailwindcss,
  SiVite, SiOpenai, SiPostgresql
} from "react-icons/si";
import Chatbot from "./Chatbot";

interface SkillItem {
  name: string;
  category: string;
  icon: JSX.Element;
  level: number; // 0 to 100
  experience: string;
}

const allSkills: SkillItem[] = [
  // Frontend
  { name: "React.js", category: "Frontend", icon: <FaReact />, level: 92, experience: "2+ Years" },
  { name: "Next.js 15", category: "Frontend", icon: <SiNextdotjs />, level: 88, experience: "1.5 Years" },
  { name: "TypeScript", category: "Frontend", icon: <SiNextdotjs />, level: 86, experience: "1.5 Years" },
  { name: "JavaScript (ES6+)", category: "Frontend", icon: <FaJs />, level: 94, experience: "2+ Years" },
  { name: "Tailwind CSS", category: "Frontend", icon: <SiTailwindcss />, level: 95, experience: "2 Years" },
  { name: "Vite", category: "Frontend", icon: <SiVite />, level: 85, experience: "1.5 Years" },
  { name: "HTML5 / Semantic Web", category: "Frontend", icon: <FaHtml5 />, level: 98, experience: "3 Years" },
  { name: "CSS3 / Modern Layouts", category: "Frontend", icon: <FaCss3Alt />, level: 92, experience: "3 Years" },

  // Backend
  { name: "Node.js", category: "Backend", icon: <FaNodeJs />, level: 85, experience: "2 Years" },
  { name: "Express.js", category: "Backend", icon: <SiExpress />, level: 82, experience: "2 Years" },
  { name: "Prisma ORM", category: "Backend", icon: <SiPrisma />, level: 84, experience: "1 Year" },
  { name: "REST APIs & Middleware", category: "Backend", icon: <SiPostman />, level: 88, experience: "2 Years" },

  // Databases
  { name: "PostgreSQL", category: "Database", icon: <SiPostgresql />, level: 86, experience: "1.5 Years" },
  { name: "MongoDB", category: "Database", icon: <SiMongodb />, level: 85, experience: "2 Years" },
  { name: "Firebase Firestore", category: "Database", icon: <SiFirebase />, level: 80, experience: "1.5 Years" },

  // Tools & DevOps
  { name: "Git", category: "Tools", icon: <FaGit />, level: 90, experience: "2+ Years" },
  { name: "GitHub Workflows", category: "Tools", icon: <FaGithub />, level: 92, experience: "2+ Years" },
  { name: "Postman API Testing", category: "Tools", icon: <SiPostman />, level: 85, experience: "1.5 Years" },
  { name: "Vercel Deployment", category: "Tools", icon: <SiVercel />, level: 90, experience: "2 Years" },
  { name: "Netlify", category: "Tools", icon: <SiNetlify />, level: 82, experience: "1.5 Years" },
  { name: "Google Analytics", category: "Tools", icon: <SiGoogleanalytics />, level: 75, experience: "1 Year" },
  { name: "OpenAI & LLM Prompting", category: "Tools", icon: <SiOpenai />, level: 88, experience: "1 Year" },
  { name: "C++ Programming", category: "Languages", icon: <FaCuttlefish />, level: 78, experience: "2 Years" },
];

const categories = ["All", "Frontend", "Backend", "Database", "Tools", "Languages"];

const SkillsRoute: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = allSkills.filter((s) => {
    const matchesCat = activeCategory === "All" || s.category === activeCategory;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">SKILLS</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-neutral-800">
          <div>
            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
              TECHNICAL COMPETENCIES
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
              Skills & Engineering Stack
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-xl">
              A comprehensive breakdown of frameworks, databases, and development tooling applied across production projects.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <FaSearch className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-neutral-500 text-xs" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter skill or tool..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors font-mono"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center gap-2 py-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeCategory === c
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
              }`}
            >
              {c}
            </button>
          ))}
          <span className="ml-auto text-xs font-mono text-neutral-500 hidden sm:inline">
            Showing {filtered.length} competencies
          </span>
        </div>

        {/* Skills Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((skill, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-2xl text-neutral-300 group-hover:text-white transition-colors">
                    {skill.icon}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                    {skill.category}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white tracking-tight mb-1">
                  {skill.name}
                </h3>
                <p className="text-xs font-mono text-neutral-500 mb-4">
                  {skill.experience}
                </p>
              </div>

              {/* Minimalist Progress Meter */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-1.5">
                  <span>Proficiency</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-850">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-mono text-neutral-500">
            Tech stack continually evolving with modern industry best practices.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/work"
              className="px-5 py-2.5 rounded-lg bg-white text-black font-medium text-xs hover:bg-neutral-200 transition-colors shadow-sm"
            >
              See Skills in Action (Work)
            </Link>
            <Link
              to="/PortfolioOverview"
              className="px-5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white font-medium text-xs hover:border-neutral-700 transition-colors"
            >
              Architecture Overview
            </Link>
          </div>
        </div>

      </div>

      <Chatbot />
    </div>
  );
};

export default SkillsRoute;
