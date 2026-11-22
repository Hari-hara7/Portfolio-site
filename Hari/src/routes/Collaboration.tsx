import React from "react";
import { Link } from "react-router-dom";
import { FaHandshake, FaCode, FaLaptopCode, FaRocket, FaUsers, FaArrowRight } from "react-icons/fa";
import Chatbot from "./Chatbot";

import isCodin from "../assets/iscodin.png";
import finiteLoop from "../assets/finiteloopoffer.jpg";
import hackathon from "../assets/team.jpg";
import we4tech from "../assets/startup.jpg";

const allCollaborations = [
  {
    title: "Partner at IS-COD.IN",
    role: "Strategic Partner & Hosting",
    description: "Collaborated with IS-COD.IN, a premier domain and cloud hosting provider, supporting strategic infrastructure deployment and digital growth.",
    image: isCodin,
    icon: <FaHandshake className="text-white" />,
  },
  {
    title: "Developer at We4Tech Agency",
    role: "Founding Developer",
    description: "Co-founded and engineered client projects at We4Tech, building bespoke web applications, interactive landing pages, and API integrations.",
    image: we4tech,
    icon: <FaRocket className="text-white" />,
  },
  {
    title: "Finite Loop Club Member",
    role: "Club Contributor",
    description: "Joined the Finite Loop Club at NMAMIT, actively mentoring junior engineers and contributing to club open-source initiatives.",
    image: finiteLoop,
    icon: <FaCode className="text-white" />,
  },
  {
    title: "Hackathon Team Core Member",
    role: "Full-Stack Specialist",
    description: "Formed high-performance sprint teams across national level hackathons, delivering full-stack architectures and functional prototypes in under 36 hours.",
    image: hackathon,
    icon: <FaLaptopCode className="text-white" />,
  },
  {
    title: "ACM Club NMAMIT",
    role: "Website Engineering",
    description: "Maintained the technical infrastructure and member registry systems for the Association for Computing Machinery student chapter.",
    icon: <FaUsers className="text-white" />,
  },
];

const CollaborationRoute: React.FC = () => {
  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">COLLABORATION</span>
        </div>

        {/* Page Header */}
        <div className="pb-12 border-b border-neutral-800">
          <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
            ALLIANCES & ORGANIZATIONS
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Collaborations & Communities
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-xl">
            A history of cross-functional collaborations with agencies, technical clubs, and engineering teams.
          </p>
        </div>

        {/* Collaborations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {allCollaborations.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden group"
            >
              <div>
                {item.image && (
                  <div className="aspect-video w-full overflow-hidden bg-neutral-900 border-b border-neutral-800">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
                    <span>{item.role}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-tight mb-2 group-hover:text-neutral-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 text-xs transition-colors"
                >
                  <span>Connect Regarding Collaboration</span>
                  <FaArrowRight size={10} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-mono text-neutral-500">
            Have a project, startup idea, or open-source repo in mind? Let's connect.
          </p>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-lg bg-white text-black font-medium text-xs hover:bg-neutral-200 transition-colors shadow-sm"
          >
            Start a Collaboration
          </Link>
        </div>

      </div>

      <Chatbot />
    </div>
  );
};

export default CollaborationRoute;
