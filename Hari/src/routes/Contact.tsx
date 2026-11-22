import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Chatbot from "./Chatbot";

const ContactRoute: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    serviceType: 'Full-Stack Development',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const formEndpoint = 'https://usebasin.com/f/6bfedd3896c1';

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setIsError(false);
        setFormData({ name: '', email: '', message: '', serviceType: 'Full-Stack Development' });
        setTimeout(() => setIsSubmitted(false), 4000);
      } else {
        setIsError(true);
      }
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">CONTACT</span>
        </div>

        {/* Page Header */}
        <div className="pb-12 border-b border-neutral-800">
          <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
            INITIATE DIALOGUE
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Let's Build Something Exceptional.
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-xl">
            Available for software engineering roles, hackathon partnerships, and custom web product development.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid lg:grid-cols-12 gap-8 pt-12">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-neutral-950/70 border border-neutral-800">
              <h3 className="text-base font-semibold text-white mb-4">
                Contact Information
              </h3>
              
              <div className="space-y-4 text-sm">
                <a
                  href="mailto:hariharanath247@gmail.com"
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 transition-colors"
                >
                  <FaEnvelope className="text-neutral-400 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-neutral-400 block">EMAIL</span>
                    <span className="text-white font-medium">hariharanath247@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <FaMapMarkerAlt className="text-neutral-400 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-neutral-400 block">BASE LOCATION</span>
                    <span className="text-white font-medium">Karnataka, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Availability Box */}
            <div className="p-6 rounded-2xl bg-neutral-950/70 border border-neutral-800">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-mono text-neutral-300 font-semibold">CURRENT AVAILABILITY</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Actively seeking summer 2025/2026 internships and new graduate Software Engineer (SDE-1) positions.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Hari-hara7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 text-xs font-mono transition-colors"
              >
                <FaGithub size={16} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/hari-hara-nath-a13583282/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 text-xs font-mono transition-colors"
              >
                <FaLinkedin size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-neutral-950/70 border border-neutral-800">
            <h3 className="text-xl font-semibold text-white tracking-tight mb-2">
              Send an Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mb-6">
              Fill in your details below and I'll respond as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Chen"
                    className="w-full bg-neutral-900/80 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full bg-neutral-900/80 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
                  Service / Topic Interest
                </label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className="w-full bg-neutral-900/80 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-neutral-500 transition-colors"
                >
                  <option value="Full-Stack Development">Full-Stack Web Engineering</option>
                  <option value="Frontend & UI Architecture">Frontend & UI Architecture</option>
                  <option value="Internship / Full-time Role">Internship / Full-time Opportunity</option>
                  <option value="Hackathon / Collaboration">Hackathon / Collaboration</option>
                  <option value="General Technical Question">General Technical Question</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about what you are building..."
                  className="w-full bg-neutral-900/80 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors resize-none"
                />
              </div>

              {isSubmitted && (
                <div className="p-3.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-mono">
                  ✓ Message transmitted successfully. Thank you!
                </div>
              )}

              {isError && (
                <div className="p-3.5 rounded-lg bg-red-950/60 border border-red-800 text-red-300 text-xs font-mono">
                  ✕ An error occurred. Please contact directly via email.
                </div>
              )}

              {/* White Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black font-semibold text-sm hover:bg-neutral-200 active:scale-[0.98] transition-all disabled:opacity-50 shadow-sm"
              >
                {isLoading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <FaPaperPlane size={13} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>

      <Chatbot />
    </div>
  );
};

export default ContactRoute;
