import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaEye, FaArrowRight } from "react-icons/fa";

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
}

const Work: React.FC = () => {
  const [projects] = useState<Project[]>([
    {
      title: "Academic Pal",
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
      description:
        "A hybrid AI-powered database query system that bridges structured SQL databases with semantic document search. SynapseDB enables natural language queries across PostgreSQL data and embedded documents, combining AI-driven SQL generation with vector-based retrieval for unified data access.",
      image: synapsedb,
      github: "https://github.com/Hari-hara7/SynapseDB.git",
      preview: "https://github.com/Hari-hara7/SynapseDB.git",
      views: 0,
      featured: true,
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Vector Embeddings", "AI", "Prisma"],
    },
  ]);

  return (
    <section id="work" className="py-24 px-4 sm:px-6 lg:px-8 bg-black bg-texture-dots border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 pb-6 border-b border-neutral-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              02 // Featured Engineering
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans">
              Selected Projects
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Production-grade web systems, agricultural marketplaces, and AI-driven database utilities.
          </p>
        </div>

        {/* New Pattern Cards Grid with Images & Gray Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group flex flex-col justify-between rounded-2xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden ${
                idx === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                {/* Image Container with subtle hover zoom */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900 border-b border-neutral-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Status / Views Badge */}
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

                {/* Content Area */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white tracking-tight mb-2 group-hover:text-neutral-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3 mb-6">
                    {project.description}
                  </p>

                  {/* Tech Tag Pills with Gray Borders */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800/80 text-[11px] font-mono text-neutral-400"
                      >
                        {tag}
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

        {/* View All CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white font-medium text-sm hover:bg-neutral-850 transition-all"
          >
            <span>View All Architecture Details</span>
            <FaArrowRight size={12} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Work;
