import React from "react";
import { Link } from "react-router-dom";
import { FaHandshake, FaGithub, FaGlobe, FaBriefcase, FaArrowRight } from "react-icons/fa";

const collaborations = [
  {
    title: "Partner — IS-COD.IN",
    description: "Collaborated with IS-COD.IN for domain services, cloud infrastructure, and distributed web hosting solutions.",
    role: "Infrastructure & Web Hosting",
    year: "2024",
    link: "https://is-cod.in",
    icon: <FaHandshake className="text-white text-xl" />,
  },
  {
    title: "ACM Club Website Developer",
    description: "Developed and maintained the official web platform for the ACM Chapter at NMAMIT, supporting events and member registrations.",
    role: "Lead Web Developer",
    year: "2024",
    icon: <FaGlobe className="text-white text-xl" />,
  },
  {
    title: "Open-Source Contributor",
    description: "Active contributor across public repositories on GitHub, submitting PRs, optimizing component libraries, and filing issues.",
    role: "Community Contributor",
    year: "2023 - Present",
    icon: <FaGithub className="text-white text-xl" />,
  },
  {
    title: "Freelance Software Consultant",
    description: "Partnered with founders and small businesses to deliver custom MVPs, dashboard utilities, and fast static sites.",
    role: "Full-Stack Consultant",
    year: "2024",
    icon: <FaBriefcase className="text-white text-xl" />,
  },
];

const Collaboration: React.FC = () => {
  return (
    <section id="collaboration" className="py-24 px-4 sm:px-6 lg:px-8 bg-black bg-texture-grid border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 pb-6 border-b border-neutral-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              05 // Network
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans">
              Collaborations & Roles
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Partnering with student chapters, open-source communities, and commercial founders.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collaborations.map((collab, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 p-6 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                    {collab.icon}
                  </div>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                    {collab.year}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white tracking-tight mb-1 group-hover:text-neutral-200 transition-colors">
                  {collab.title}
                </h3>
                <p className="text-xs font-mono text-neutral-400 mb-3">
                  {collab.role}
                </p>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
                  {collab.description}
                </p>
              </div>

              <div>
                {collab.link ? (
                  <a
                    href={collab.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white text-black font-medium text-xs hover:bg-neutral-200 transition-colors shadow-sm"
                  >
                    <span>Visit Partner</span>
                  </a>
                ) : (
                  <div className="py-2 px-3 rounded-lg bg-neutral-900/60 border border-neutral-850 text-center text-xs font-mono text-neutral-500">
                    Active Initiative
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/collaboration"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white font-medium text-sm hover:bg-neutral-850 transition-all"
          >
            <span>Learn About Partnerships & Opportunities</span>
            <FaArrowRight size={12} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Collaboration;
