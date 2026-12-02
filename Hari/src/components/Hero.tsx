import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaEnvelope, FaGithub, FaLinkedin, FaDownload, FaArrowRight } from 'react-icons/fa';
import { Link } from "react-router-dom";
import Chatbot from "./Chatbot";
import MyImage from "../assets/IMG_2841.JPG.jpeg";//Hari/src/assets/IMG_2841.JPG.jpeg
import Resume2 from "../assets/Hariharanath (2).pdf";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-black bg-texture-dots overflow-hidden">
      {/* Subtle radial fade over texture */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-80" 
           style={{
             background: 'radial-gradient(ellipse at center, transparent 30%, #000000 85%)'
           }} 
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 text-xs font-mono mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for new opportunities</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2 mb-6"
            >
              <span className="text-xs sm:text-sm uppercase tracking-widest font-mono text-neutral-400 block">
                Full-Stack Engineer & Builder
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white font-sans leading-[1.08]">
                Crafting software with speed, precision & intent.
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-neutral-400 max-w-2xl leading-relaxed mb-8"
            >
              Hi, I’m <span className="text-white font-medium">Hariharanath</span>. A final-year CSE student specializing in modern web ecosystems, scalable backend systems, and clean architectural design.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 w-full sm:w-auto"
            >
              {/* White Button */}
              <Link
                to="/work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black font-medium text-sm hover:bg-neutral-200 active:scale-[0.98] transition-all shadow-sm"
              >
                <FaCode size={14} />
                Explore Projects
                <FaArrowRight size={11} className="ml-0.5" />
              </Link>

              {/* Dark Button with Gray Border */}
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-neutral-900/90 text-white font-medium text-sm border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-850 active:scale-[0.98] transition-all"
              >
                <FaEnvelope size={14} />
                Get in Touch
              </Link>

              {/* Social / Resume links */}
              <div className="flex items-center gap-2 pt-2 sm:pt-0">
                <a
                  href="https://github.com/Hari-hara7"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                >
                  <FaGithub size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/hari-hara-nath-a13583282/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                >
                  <FaLinkedin size={16} />
                </a>
                <a
                  href={Resume2}
                  download
                  aria-label="Download Resume"
                  className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                  title="Download Resume"
                >
                  <FaDownload size={15} />
                </a>
              </div>
            </motion.div>

            {/* Bento Metrics / Stats Bar with Gray Borders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-3 sm:gap-4 w-full pt-4 border-t border-neutral-800/80"
            >
              <div className="p-3 sm:p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80">
                <div className="text-xl sm:text-2xl font-bold font-mono text-white">2+</div>
                <div className="text-xs text-neutral-400 mt-0.5">Years Coding</div>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80">
                <div className="text-xl sm:text-2xl font-bold font-mono text-white">15+</div>
                <div className="text-xs text-neutral-400 mt-0.5">Projects Built</div>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80">
                <div className="text-xl sm:text-2xl font-bold font-mono text-white">100%</div>
                <div className="text-xs text-neutral-400 mt-0.5">Dedication</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Refined Classic Framed Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Outer classic border frame */}
              <div className="p-2 sm:p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800 shadow-2xl backdrop-blur-sm">
                
                {/* Header card meta line */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-neutral-850 mb-3 text-xs font-mono text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-neutral-700" />
                    <span>ENGINEER_CARD</span>
                  </span>
                  <span>ID: HH-2025</span>
                </div>

                {/* Main Portrait */}
                <div className="relative overflow-hidden rounded-xl border border-neutral-800 aspect-[4/5] bg-neutral-900">
                  <img
                    src={MyImage}
                    alt="Hariharanath"
                    className="w-full h-full object-cover object-center filter grayscale-[15%] contrast-[105%] hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  
                  {/* Card overlay badge at bottom */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-black/80 backdrop-blur-md border border-neutral-800 text-left">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">Hariharanath</p>
                        <p className="text-xs font-mono text-neutral-400">Full Stack Developer</p>
                      </div>
                      <div className="w-7 h-7 rounded-md bg-white text-black flex items-center justify-center font-mono font-bold text-xs">
                        dev
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="grid grid-cols-2 gap-2 mt-3 text-xs font-mono text-neutral-400 px-1">
                  <div className="p-2 rounded-lg bg-neutral-900/60 border border-neutral-850">
                    <span className="text-neutral-500 block text-[10px]">STACK</span>
                    <span>TS • React • Next</span>
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900/60 border border-neutral-850">
                    <span className="text-neutral-500 block text-[10px]">FOCUS</span>
                    <span>Scalable Web Apps</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <Chatbot />
    </section>
  );
};

export default Hero;
