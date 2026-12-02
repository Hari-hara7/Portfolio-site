import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaTrophy, FaMedal, FaUserAlt, FaDownload, FaArrowRight } from "react-icons/fa";

import hackathonImage from "../assets/harihara.jpg";
import infyniteCertificate from "../assets/certificate.jpeg";
import academicPalImage from "../assets/analytics.png";
import Techrangerscertificate from "../assets/Techrangerescertificate.jpg";
import techRangersImage from "../assets/{C2BC1EE4-9785-460F-952B-90DC733C0601}.png";
import webCraftImage from "../assets/upgradehackthon.jpg";
import webCraftCertificate from "../assets/wecrfta2.jpg";
import bluestockImage from "../assets/WhatsApp Image 2025-01-31 at 10.42.55_270226b6.jpg";
import internshipCertificate from "../assets/offerletter.jpg";
import sap from "../assets/sap.jpg";
import sapHackfestImage from "../assets/saphackfest.jpg";
import sapHackfestCertificate from "../assets/SAP hackest winner.pdf";
import udhbav from "../assets/udhbav.jpg";
import srinathon from "../assets/srinathon.jpg";
import acethon from "../assets/{E65E4914-B61A-41D3-987C-C0A277A3CEE0}.png";
import webcarft from "../assets/webcraft.jpg";
import staloysius from "../assets/codesprint.jpeg";//Hari/src/assets/WhatsApp Image 2026-11-25 at 11.52.45 PM.jpeg
import nexus from "../assets/WhatsApp Image 2026-11-25 at 11.52.45 PM.jpeg";

interface Achievement {
  title: string;
  description: string;
  year: string;
  category: string;
  featured?: boolean;
  icon?: JSX.Element;
  certificate?: string;
  image?: string;
}

const achievements: Achievement[] = [
  {
    title: "Winner - SAP Hackfest (Special Content)",
    description:
      "My team won the Special Content track at SAP Hackfest, achieving Top 1 out of 5000 teams and 26,000 students at Coimbatore, Tamil Nadu. Recognized for creativity, innovation, and impactful content delivery.",
    year: "2025",
    category: "Competition",
    featured: true,
    icon: <FaTrophy className="text-xl text-white" />,
    certificate: sapHackfestCertificate,
    image: sapHackfestImage,
  },
  {
  title: "2nd Runner-Up - NEXUS Project Expo",
  description:
    "Secured 2nd Runner-Up position at NEXUS Project Expo organized by CSI NMAMIT, showcasing innovation, technical skills, and problem-solving through project development.",
  year: "2026",
  category: "Competition",
  featured: true,
  icon: <FaTrophy className="text-xl text-white" />,
  image: nexus,
},
  {
    title: "2nd Runner-Up - The Reality Hackathon",
    description:
      "Achieved 2nd Runner-Up position in 'The Reality' hackathon organized by Udbhav at Nitte Professional Institute, demonstrating creativity and teamwork in solving real-world challenges.",
    year: "2025",
    category: "Competition",
    featured: true,
    icon: <FaTrophy className="text-xl text-white" />,
    image: udhbav,
  },
  {
    title: "2× Runner-Up – Srinathon Hackathon (Across Different Problem Statements)",
    description:
      "Secured 2nd place in Srinathon for two distinct problem statements, showcasing versatility, innovation, and strong problem-solving abilities.",
    year: "2025",
    category: "Competition",
    featured: true,
    icon: <FaMedal className="text-xl text-white" />,
    image: srinathon,
  },
  {
    title: "2nd Runner-Up – Code Sprint Hackathon",
    description:
      "Secured the 2nd Runner-Up position at the Code Sprint Hackathon conducted by St. Aloysius, showcasing strong problem-solving skills, rapid prototyping, and effective team collaboration under time constraints.",
    year: "2025",
    category: "Hackathon",
    featured: true,
    icon: <FaTrophy className="text-xl text-white" />,
    image: staloysius,
  },
  {
    title: "Winner & 1st Place - Acethon Hackathon",
    description:
      "Won 1st place in Acethon organized by the ACE Community, highlighting technical expertise, design thinking, and impactful project execution.",
    year: "2025",
    category: "Competition",
    featured: true,
    icon: <FaMedal className="text-xl text-white" />,
    image: acethon,
  },
  {
    title: "Winner & 1st Place - TechRangers Hackathon(Upgrade Campus)",
    description:
      "Secured 1st place in the prestigious TechRangers Hackathon, showcasing innovation and technical excellence.",
    year: "2025",
    category: "Competition",
    featured: true,
    icon: <FaTrophy className="text-xl text-white" />,
    certificate: Techrangerscertificate,
    image: techRangersImage,
  },
  {
    title: "Winner & 1st Place - WebCraft",
    description:
      "Achieved 1st place in WebCraft, demonstrating expertise in web development and design innovation.",
    year: "2025",
    category: "Competition",
    featured: true,
    icon: <FaTrophy className="text-xl text-white" />,
    certificate: webCraftCertificate,
    image: webcarft,
  },
  {
    title: "Top 1 in SAP Hackfest (Regional Round)",
    description:
      "Selected among 50+ teams and ranked 1st in the top 10 teams in the regional round of the SAP Hackfest Hackathon. Team Name: EcoPreneurs.",
    year: "2024",
    category: "Competition",
    featured: true,
    icon: <FaTrophy className="text-xl text-white" />,
    image: sap,
  },
  {
    title: "Academic Pal - 5k Users",
    description:
      "Developed 'Academic Pal', a website for university students, which has reached 5k active users.",
    year: "2023",
    category: "Project Impact",
    featured: true,
    icon: <FaUserAlt className="text-xl text-white" />,
    image: academicPalImage,
  },
  {
    title: "Website for Developers at NIT JSR",
    description:
      "Designed and developed a website for developers, widely used by students of NIT JSR for templates.",
    year: "2023",
    category: "Project Impact",
    icon: <FaUserAlt className="text-xl text-white" />,
  },
  {
    title: "We4Tech Agency - 17 Portfolio Projects",
    description:
      "Started the agency 'We4Tech' and completed 17 portfolio website projects for SRM University, Chennai.",
    year: "2023",
    category: "Entrepreneurship",
    featured: true,
    icon: <FaTrophy className="text-xl text-white" />,
  },
  {
    title: "Open Source Contributor",
    description:
      "Contributed to several open-source projects on GitHub.",
    year: "2023",
    category: "Development",
    icon: <FaMedal className="text-xl text-white" />,
  },
];

const Achievements: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Competition", "Hackathon", "Project Impact", "Entrepreneurship"];

  const filteredAchievements = achievements.filter((item) =>
    filter === "All" ? true : item.category === filter
  );

  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 bg-black bg-texture-dots border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-neutral-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              04 // Recognition & Honors
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans">
              Achievements
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Recognitions across national hackathons, technical competitions, and real-world student product impact.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-neutral-850">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === cat
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs font-mono text-neutral-500 hidden sm:inline">
            {filteredAchievements.length} of {achievements.length} records
          </span>
        </div>

        {/* New Pattern Cards Grid with Images & Gray Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((item, idx) => (
            <div
              key={idx}
              className="group flex flex-col justify-between rounded-2xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 overflow-hidden"
            >
              <div>
                {/* Image Section (if available) */}
                {item.image ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900 border-b border-neutral-800">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-neutral-800 text-[10px] font-mono text-neutral-300">
                      {item.year}
                    </div>
                    <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-neutral-900/90 border border-neutral-800 text-[10px] font-mono text-neutral-400">
                      {item.category}
                    </div>
                  </div>
                ) : (
                  /* Header without image */
                  <div className="p-6 pb-0 flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                      {item.icon || <FaTrophy className="text-lg text-white" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                        {item.year}
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                        {item.category}
                      </span>
                    </div>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white tracking-tight mb-2 group-hover:text-neutral-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Action Button: White Button for Certificate Download */}
              <div className="p-6 pt-0">
                {item.certificate ? (
                  <a
                    href={item.certificate}
                    download
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 active:scale-[0.98] transition-all shadow-sm"
                  >
                    <span>View / Download Certificate</span>
                    <FaDownload size={11} />
                  </a>
                ) : (
                  <div className="py-2 px-3 rounded-lg bg-neutral-900/60 border border-neutral-850 text-center text-xs font-mono text-neutral-400">
                    Verified Accomplishment
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white font-medium text-sm hover:bg-neutral-850 transition-all"
          >
            <span>Discuss Hackathons & Collaborations</span>
            <FaArrowRight size={12} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Achievements;
