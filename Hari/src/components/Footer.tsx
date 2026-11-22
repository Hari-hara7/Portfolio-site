import React from 'react';
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter, FaArrowUp } from 'react-icons/fa';
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Work', path: '/work' },
    { name: 'Skills', path: '/skills' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Collaboration', path: '/collaboration' },
    { name: 'Contact', path: '/contact' },
    { name: 'TechStack', path: '/PortfolioOverview' },
  ];

  return (
    <footer className="relative bg-black border-t border-neutral-800 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-850">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white font-mono font-bold text-sm">
                H
              </div>
              <span className="text-lg font-semibold text-white tracking-tight">
                Hariharanath
              </span>
            </Link>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              Full-Stack Developer focused on building clean, high-performance web products with modern standards and minimal friction.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              <span>Available for Summer Internships & Full-Time Roles</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 block mb-4">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {navLinks.map((item, idx) => (
                <Link
                  key={idx}
                  to={item.path}
                  className="text-neutral-400 hover:text-white transition-colors py-1"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Socials & Connect */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-300 block">
              Profiles & Social
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Hari-hara7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
              >
                <FaGithub size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/hari-hara-nath-a13583282/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
              >
                <FaLinkedin size={16} />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
              >
                <FaTwitter size={16} />
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
              >
                <FaInstagram size={16} />
              </a>
            </div>
            <p className="text-xs text-neutral-500 font-mono">
              Designed with a classic, dark aesthetic & gray borders.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            Hariharanath © {new Date().getFullYear()}. All rights reserved.
          </div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
          >
            <span>Back to Top</span>
            <FaArrowUp size={10} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
