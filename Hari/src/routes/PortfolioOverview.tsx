import React from 'react';
import { FaReact, FaGithub, FaGitAlt } from 'react-icons/fa';
import { SiTailwindcss, SiFramer, SiTypescript, SiVite, SiFirebase, SiVercel } from 'react-icons/si';
import { SiExpress, SiPostgresql, SiPrisma, SiGraphql, SiApollographql, SiNodedotjs, SiJavascript, SiRender } from "react-icons/si";
import { Link } from 'react-router-dom';

const PortfolioOverview: React.FC = () => {
  const stackItems = [
    { name: "React 18", icon: <FaReact className="text-3xl text-neutral-300" />, role: "UI Framework" },
    { name: "Vite 7", icon: <SiVite className="text-3xl text-neutral-300" />, role: "Build Tool" },
    { name: "TypeScript", icon: <SiTypescript className="text-3xl text-neutral-300" />, role: "Type Safety" },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-3xl text-neutral-300" />, role: "Styling Engine" },
    { name: "Framer Motion", icon: <SiFramer className="text-3xl text-neutral-300" />, role: "Transitions" },
    { name: "Firebase", icon: <SiFirebase className="text-3xl text-neutral-300" />, role: "Auth / Firestore" },
    { name: "Node.js", icon: <SiNodedotjs className="text-3xl text-neutral-300" />, role: "Runtime" },
    { name: "Express", icon: <SiExpress className="text-3xl text-neutral-300" />, role: "REST Backend" },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-3xl text-neutral-300" />, role: "Relational DB" },
    { name: "Prisma", icon: <SiPrisma className="text-3xl text-neutral-300" />, role: "ORM Client" },
    { name: "GraphQL", icon: <SiGraphql className="text-3xl text-neutral-300" />, role: "API Schema" },
    { name: "Apollo", icon: <SiApollographql className="text-3xl text-neutral-300" />, role: "Client / Cache" },
  ];

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">ARCHITECTURE</span>
        </div>

        {/* Page Header */}
        <div className="pb-12 border-b border-neutral-800">
          <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
            SYSTEM ARCHITECTURE
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Portfolio Tech Stack & Design Specs
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-xl">
            A comprehensive breakdown of the architectural choices, libraries, styling patterns, and deployment pipelines powering this website.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className="pt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Core Technologies Used
            </h2>
            <span className="text-xs font-mono text-neutral-500">
              {stackItems.length} Core Modules
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {stackItems.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-colors flex items-center gap-4"
              >
                <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deployment & Infrastructure Bento */}
        <div className="pt-16 grid lg:grid-cols-12 gap-6">
          
          {/* Deployment Bento */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-neutral-950/70 border border-neutral-800">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-3">
              DEPLOYMENT & CI/CD
            </span>
            <h3 className="text-xl font-semibold text-white mb-2">
              Continuous Delivery & Edge Hosting
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
              The front-end client is hosted on Vercel Edge Network for rapid global CDN caching, while database entities and backend APIs are orchestrated through Prisma and serverless instances.
            </p>

            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                <SiVercel className="text-2xl mx-auto text-white mb-1.5" />
                <span className="text-[10px] font-mono text-neutral-400 block">Vercel Edge</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                <SiRender className="text-2xl mx-auto text-white mb-1.5" />
                <span className="text-[10px] font-mono text-neutral-400 block">Render API</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                <FaGithub className="text-2xl mx-auto text-white mb-1.5" />
                <span className="text-[10px] font-mono text-neutral-400 block">GitHub VCS</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                <FaGitAlt className="text-2xl mx-auto text-white mb-1.5" />
                <span className="text-[10px] font-mono text-neutral-400 block">Git Flow</span>
              </div>
            </div>
          </div>

          {/* Design Philosophy Bento */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-neutral-950/70 border border-neutral-800">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-3">
              DESIGN STANDARDS
            </span>
            <h3 className="text-xl font-semibold text-white mb-2">
              Classic Monochrome & Architectural Grid
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
              Designed according to current minimalist software trends: deep pitch-black foundations, tactile micro-textures, 1px neutral-800 gray borders, crisp solid white buttons, and clean typographic hierarchies.
            </p>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                <span className="text-sm font-bold font-mono text-white block">#000000</span>
                <span className="text-[10px] font-mono text-neutral-400">Pure Black</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                <span className="text-sm font-bold font-mono text-white block">#262626</span>
                <span className="text-[10px] font-mono text-neutral-400">Gray Borders</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                <span className="text-sm font-bold font-mono text-white block">#FFFFFF</span>
                <span className="text-[10px] font-mono text-neutral-400">White Buttons</span>
              </div>
            </div>
          </div>

        </div>

        {/* Back Link */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-neutral-200 transition-colors shadow-sm"
          >
            Return to Homepage
          </Link>
        </div>

      </div>
    </div>
  );
};

export default PortfolioOverview;
