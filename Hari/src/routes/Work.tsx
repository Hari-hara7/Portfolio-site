import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaSearch, FaEye } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Chatbot from "./Chatbot";

import project5Image from "../assets/academicpal.png";
import crypto from "../assets/cryptotracker.png";
import agroconnect from "../assets/agropulse.jpeg";
import querify from "../assets/querifyai.jpeg";
import synapsedb from "../assets/synapsedb.jpeg";

interface Project {
  title: string;
  description: string;
  image: string;
  github: string;
  preview: string;
  views: number;
  featured: boolean;
  tech: string[];
  category: string;
}

const projects: Project[] = [
  {
    title: "Academic Pal",
    category: "EdTech & Web",
    description:
      "A platform offering notes and resources for B.Tech students, organized by year and branch.",
    image: project5Image,
    github: "https://github.com/Hari-hara7/Academicpal--login.git",
    preview: "https://academicpal.in/",
    views: 500,
    featured: true,
    tech: ["Nextjs 15", "Supabase", "MongoDB"],
  },
  {
    title: "Crypto Tracker",
    category: "Financial Analytics",
    description:
      "A real-time cryptocurrency tracking platform utilizing the CoinGecko API to provide live market data, price updates, and historical trends.",
    image: crypto,
    github: "https://github.com/Hari-hara7/Crypto.git",
    preview: "https://crypto-beta-five.vercel.app/",
    views: 750,
    featured: true,
    tech: ["React", "API", "CSS"],
  },
  {
    title: "AgroConnect",
    category: "Full Stack Marketplace",
    description:
      "A modern agricultural marketplace platform designed to empower farmers by providing real-time market prices, demand insights, and direct buyer connections. Built to eliminate middlemen, ensure fair pricing, and help farmers make informed decisions on when and where to sell their produce.",
    image: agroconnect,
    github: "https://github.com/Hari-hara7/Trikernel.git",
    preview: "https://trikernel-fn61.vercel.app/",
    views: 0,
    featured: true,
    tech: ["T3 Stack", "Next.js", "TypeScript", "Prisma", "Neon DB", "Tailwind CSS"],
  },
  {
    title: "Querify AI",
    category: "AI & Data Systems",
    description:
      "An AI-powered Natural Language to SQL platform that transforms plain English questions into safe, optimized PostgreSQL queries. Built for data analysts and developers, it delivers instant query execution, interactive data visualizations, and smart schema awareness without requiring SQL expertise.",
    image: querify,
    github: "https://github.com/Hari-hara7/querify-ai.git",
    preview: "https://github.com/Hari-hara7/querify-ai.git",
    views: 0,
    featured: true,
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Google Gemini AI", "Charts"],
  },
  {
    title: "SynapseDB",
    category: "AI & Data Systems",
    description:
      "A hybrid AI-powered database query system that bridges structured SQL databases with semantic document search. SynapseDB enables natural language queries across PostgreSQL data and embedded documents, combining AI-driven SQL generation with vector-based retrieval for unified data access.",
    image: synapsedb,
    github: "https://github.com/Hari-hara7/SynapseDB.git",
    preview: "https://github.com/Hari-hara7/SynapseDB.git",
    views: 0,
    featured: true,
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Vector Embeddings", "AI", "Prisma"],
  },
];

const WorkRoute: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((p) => {
    return (
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">WORK</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-neutral-800">
          <div>
            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
              FEATURED REPOSITORIES
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
              Selected Projects
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-xl">
              Production web architectures, real-time cryptocurrency trackers, agricultural platforms, and AI-powered database query engines.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <FaSearch className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-neutral-500 text-xs" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack, title..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors font-mono"
            />
          </div>
        </div>

        {/* Projects Grid with New Pattern Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="group flex flex-col justify-between rounded-2xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900 border-b border-neutral-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/80 backdrop-blur-md border border-neutral-800 text-[10px] font-mono text-neutral-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
                    <span>{project.featured ? "Featured" : "Project"}</span>
                    {project.views > 0 && (
                      <span className="flex items-center gap-1 ml-1 pl-1 border-l border-neutral-700 text-neutral-400">
                        <FaEye size={9} />
                        {project.views}
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="text-xs font-mono text-neutral-400 mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-semibold text-white tracking-tight mb-2 group-hover:text-neutral-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800/80 text-[11px] font-mono text-neutral-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons: Solid White Button + Dark Button with Gray Border */}
              <div className="p-6 pt-0 flex items-center gap-3">
                {project.preview && (
                  <a
                    href={project.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 active:scale-[0.98] transition-all shadow-sm"
                  >
                    <span>Live Preview</span>
                    <FaExternalLinkAlt size={10} />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 active:scale-[0.98] transition-all text-xs font-mono"
                  aria-label="GitHub Repository"
                >
                  <FaGithub size={14} />
                  <span>Code</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Chatbot />
    </div>
  );
};

export default WorkRoute;
