import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaBriefcase,
  FaDownload,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaHiking,
  FaCode,
  FaPuzzlePiece,
  FaVolleyballBall
} from "react-icons/fa";
import { GiCricketBat } from "react-icons/gi";
import Chatbot from "./Chatbot";

import Bluetsock from "../assets/bs.png";
import Bluetsockoffer from "../assets/BEENSD41690 - Copy.pdf";
import Thunderoffer from "../assets/thundertribes.pdf";
import Thunderlogo from "../assets/thunderlogo.webp";
import globallogo from "../assets/global.png";
import globallanecertificate from "../assets/globalintercertificate.pdf";
import MyImage from "../assets/Hari1.jpg";
import Resume from "../assets/Hariharanath (2).pdf";

const AboutRoute: React.FC = () => {
  const experiences = [
    {
      company: "BlueStock",
      role: "Software Development Engineer Intern",
      period: "Feb 2, 2024 - Mar 30, 2024",
      logo: Bluetsock,
      link: "https://bluestock.in/",
      offerLetter: Bluetsockoffer,
      description: "Contributed to front-end and API integration for financial technology tools, implementing high-performance UI components with React and modern REST services.",
    },
    {
      company: "ThunderTribes",
      role: "Web Development Intern",
      period: "2024",
      logo: Thunderlogo,
      link: "#",
      offerLetter: Thunderoffer,
      description: "Developed responsive web interfaces, enhanced design consistency, and optimized user flows for digital engagement.",
    },
    {
      company: "GlobalLane",
      role: "Software Intern",
      period: "2024",
      logo: globallogo,
      link: "#",
      offerLetter: globallanecertificate,
      description: "Assisted with web application engineering, bug triaging, component documentation, and collaborative Git release workflows.",
    },
  ];

  const education = [
    {
      degree: "B.Tech in Computer Science & Engineering (Full Stack)",
      institution: "NMAM Institute of Technology (NMAMIT)",
      period: "2022 - 2026",
      score: "CGPA: 7.31 (as of 6th Sem) • Specializing in Full Stack Systems & Scalable Architectures",
    },
    {
      degree: "Intermediate (11th & 12th) - MPC",
      institution: "Sri Chaitanya College, Tirupati",
      period: "2020 - 2022",
      score: "Score: 94.1% • Mathematics, Physics, Chemistry",
    },
    {
      degree: "Secondary School Certificate (Class 10)",
      institution: "Roots Public School, Ananthapuram",
      period: "2019 - 2020",
      score: "Score: 99.50%",
    },
  ];

  const hobbies = [
    { name: "Competitive Coding", icon: <FaCode /> },
    { name: "Hiking & Outdoors", icon: <FaHiking /> },
    { name: "Cricket", icon: <GiCricketBat /> },
    { name: "Problem Solving", icon: <FaPuzzlePiece /> },
    { name: "Volleyball", icon: <FaVolleyballBall /> },
  ];

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Breadcrumb / Top Tag */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">ABOUT</span>
        </div>

        {/* Hero Banner inside About */}
        <div className="grid lg:grid-cols-12 gap-8 items-center pb-16 border-b border-neutral-800">
          <div className="lg:col-span-8">
            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
              ABOUT THE DEVELOPER
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
              Engineering web experiences with clarity and purpose.
            </h1>
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl mb-8">
              I am Hariharanath, a final-year Computer Science student at NMAMIT. My work is concentrated on building responsive, resilient web platforms with TypeScript, Next.js, and modern database backends.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={Resume}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black font-medium text-sm hover:bg-neutral-200 transition-colors shadow-sm"
              >
                <FaDownload size={13} />
                Download Resume (PDF)
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white font-medium text-sm hover:border-neutral-700 hover:bg-neutral-850 transition-colors"
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="p-2 rounded-2xl bg-neutral-950 border border-neutral-800 shadow-xl max-w-xs w-full">
              <img
                src={MyImage}
                alt="Hariharanath"
                className="w-full h-80 object-cover rounded-xl filter grayscale-[10%]"
              />
              <div className="p-3 text-center">
                <p className="text-sm font-semibold text-white">Hariharanath</p>
                <p className="text-xs font-mono text-neutral-500">Karnataka, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Work Experience Section */}
        <div className="py-16 border-b border-neutral-800">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-1">
                CAREER TRAJECTORY
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Work Experience & Internships
              </h2>
            </div>
          </div>

          <div className="grid gap-6">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-neutral-900 border border-neutral-800 p-2 flex items-center justify-center flex-shrink-0">
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 mt-1">
                        <span className="text-neutral-200 font-medium">{exp.company}</span>
                        <span>•</span>
                        <span>{exp.period}</span>
                      </div>
                      <p className="text-sm text-neutral-400 mt-3 leading-relaxed max-w-2xl">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:mt-0 mt-2">
                    {exp.offerLetter && (
                      <a
                        href={exp.offerLetter}
                        download
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
                      >
                        <FaDownload size={11} />
                        Letter / Certificate
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Hobbies Grid */}
        <div className="py-16 grid lg:grid-cols-2 gap-8 border-b border-neutral-800">

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FaGraduationCap className="text-neutral-400 text-xl" />
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Academic Background
              </h2>
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-neutral-950/60 border border-neutral-800"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-1">
                    <span>{edu.period}</span>
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-neutral-300 mt-0.5">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-neutral-500 mt-2">
                    {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interests & Hobbies */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FaPuzzlePiece className="text-neutral-400 text-xl" />
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Interests & Activities
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {hobbies.map((hobby, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800 flex items-center gap-3"
                >
                  <div className="text-neutral-300 text-lg">
                    {hobby.icon}
                  </div>
                  <span className="text-sm text-neutral-300 font-medium">
                    {hobby.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Core Strengths Box */}
            <div className="mt-6 p-5 rounded-xl bg-neutral-900/50 border border-neutral-800">
              <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                Core Strengths
              </h4>
              <ul className="space-y-2 text-sm text-neutral-300">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-neutral-400 text-xs" />
                  <span>Analytical thinking and algorithmic problem solving</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-neutral-400 text-xs" />
                  <span>Fast prototyping of full-stack MVP applications</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-neutral-400 text-xs" />
                  <span>Clean, maintainable, modular codebase organization</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* CTA Section */}
        <div className="pt-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
            Interested in working together?
          </h2>
          <p className="text-sm text-neutral-400 mb-8 max-w-lg mx-auto">
            I am currently open for full-time opportunities, high-impact internships, and freelance engineering collaborations.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg bg-white text-black font-medium text-sm hover:bg-neutral-200 transition-colors shadow-sm"
            >
              Start a Conversation
            </Link>
            <Link
              to="/work"
              className="px-6 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white font-medium text-sm hover:border-neutral-700 hover:bg-neutral-850 transition-colors"
            >
              Browse Projects
            </Link>
          </div>
        </div>

      </div>

      <Chatbot />
    </div>
  );
};

export default AboutRoute;
