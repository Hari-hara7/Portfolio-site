import React, { useState, useEffect } from 'react';
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUserAlt,
  FaBriefcase,
  FaTools,
  FaTrophy,
  FaHandshake,
  FaEnvelope,
  FaEdit,
  FaFolderOpen,
  FaBook,
  FaArrowRight,
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'About', path: '/about', icon: <FaUserAlt /> },
    { name: 'Work', path: '/work', icon: <FaBriefcase /> },
    { name: 'Skills', path: '/skills', icon: <FaTools /> },
    { name: 'Achievements', path: '/achievements', icon: <FaTrophy /> },
    { name: 'Collaboration', path: '/collaboration', icon: <FaHandshake /> },
    { name: 'Contact', path: '/contact', icon: <FaEnvelope /> },
    { name: 'Guestbook', path: '/guestbook', icon: <FaBook /> },
    { name: 'Blogs', path: '/display', icon: <FaEdit /> },
    { name: 'TechStack', path: '/PortfolioOverview', icon: <FaFolderOpen /> }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-md border-b border-neutral-800 shadow-lg shadow-black/50'
            : 'bg-black/60 backdrop-blur-sm border-b border-neutral-800/60'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white font-mono font-bold text-sm group-hover:border-neutral-600 transition-colors">
              H
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-semibold tracking-tight text-white group-hover:text-neutral-200 transition-colors">
                Hariharanath
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-500">
                Full-Stack Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-neutral-950/80 p-1.5 rounded-full border border-neutral-800/80">
            {navLinks.slice(0, 7).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3.5 py-1.5 text-xs xl:text-sm font-medium transition-colors duration-200 rounded-full ${
                  isActive(item.path)
                    ? 'text-black bg-white shadow-sm'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Dropdown / Extra Links */}
            <div className="flex items-center pl-1 border-l border-neutral-800 gap-1">
              {navLinks.slice(7).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    isActive(item.path)
                      ? 'text-black bg-white'
                      : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>

          {/* Desktop Action Button (White Button) */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-medium transition-all active:scale-[0.98] shadow-sm"
            >
              Get in Touch
              <FaArrowRight className="text-xs" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={toggleSidebar}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
          >
            {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
            className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-black border-l border-neutral-800 z-50 flex flex-col p-6 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white font-mono font-bold text-sm">
                  H
                </div>
                <span className="font-semibold text-white text-sm">Navigation</span>
              </div>
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
              >
                <FaTimes size={16} />
              </button>
            </div>

            <nav className="flex flex-col gap-1.5 py-6 flex-1">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={toggleSidebar}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors border ${
                    isActive(item.path)
                      ? 'bg-white text-black border-white'
                      : 'bg-neutral-950/60 border-neutral-850 text-neutral-300 hover:text-white hover:bg-neutral-900 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                  <FaArrowRight className="text-xs opacity-60" />
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-neutral-800">
              <Link
                to="/contact"
                onClick={toggleSidebar}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-black font-medium text-sm hover:bg-neutral-200 transition-colors"
              >
                Get in Touch
                <FaArrowRight size={12} />
              </Link>
              <p className="text-center text-xs text-neutral-600 mt-4 font-mono">
                Hariharanath © {new Date().getFullYear()}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
