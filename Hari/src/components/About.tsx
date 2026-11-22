import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, ArrowRight, Code2, Database, Layout, Sparkles } from "lucide-react";

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Code2 className="w-5 h-5 text-neutral-300" />,
      title: "Full-Stack Web Engineering",
      desc: "Architecting end-to-end applications using React, Next.js 15, Node.js, and TypeScript with rigorous typing.",
    },
    {
      icon: <Database className="w-5 h-5 text-neutral-300" />,
      title: "Database & Backend Systems",
      desc: "Designing resilient schema structures with PostgreSQL, Prisma, NeonDB, and MongoDB for performant queries.",
    },
    {
      icon: <Layout className="w-5 h-5 text-neutral-300" />,
      title: "Classic & Minimalist UI/UX",
      desc: "Creating high-contrast, distraction-free interfaces with Tailwind CSS and responsive layout systems.",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-neutral-300" />,
      title: "AI Integration & Workflows",
      desc: "Integrating LLM reasoning, vector search, and automated workflows into production-ready web products.",
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black bg-texture-grid border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 pb-6 border-b border-neutral-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              01 // Profile
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans">
              About & Philosophy
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Bridging conceptual design with production code, prioritizing speed, clean architecture, and timeless usability.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Big Story Card */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-neutral-950/70 border border-neutral-800 flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 inline-block mb-4">
                BACKGROUND
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-4">
                Engineering with clarity and craftsmanship.
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-4">
                I am a final-year computer science student specializing in Full-Stack Development at NMAMIT. My journey is rooted in curiosity for how things work under the hood — from browser rendering engines to distributed database transactions.
              </p>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Rather than relying on noisy gradients or superfluous motion, I advocate for high-contrast typography, strict layout grids, and fast execution. Every pixel and endpoint serves an explicit purpose.
              </p>
            </div>

            <div className="pt-8 mt-6 border-t border-neutral-850 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <span className="w-2 h-2 rounded-full bg-white inline-block"></span>
                <span>BASED IN KARNATAKA, INDIA</span>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white hover:text-neutral-300 transition-colors"
              >
                Detailed Story & Credentials
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right Highlights Cards */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700 transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 group-hover:border-neutral-600 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Action Row */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-neutral-200 active:scale-[0.98] transition-all shadow-sm"
          >
            <span>Read Full Journey & Experience</span>
            <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default About;
