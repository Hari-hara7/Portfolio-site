import React, { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane } from "react-icons/fa";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const formEndpoint = 'https://usebasin.com/f/6bfedd3896c1';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-black bg-texture-dots border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16 pb-6 border-b border-neutral-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
              06 // Communication
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans">
              Get in Touch
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Whether for employment inquiries, freelance commissions, or technical consultation.
          </p>
        </div>

        {/* Content Bento: Left Info + Right Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-neutral-950/70 border border-neutral-800">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-4">
                DIRECT CHANNELS
              </span>

              <div className="space-y-4">
                <a
                  href="mailto:hariharanath247@gmail.com"
                  className="flex items-start gap-4 p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300 group-hover:text-white transition-colors">
                    <FaEnvelope size={16} />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-neutral-400 block">EMAIL ADDRESS</span>
                    <span className="text-sm sm:text-base font-medium text-white group-hover:underline">
                      hariharanath247@gmail.com
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-300">
                    <FaMapMarkerAlt size={16} />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-neutral-400 block">LOCATION</span>
                    <span className="text-sm sm:text-base font-medium text-white">
                      Karnataka, India (Available Worldwide Remote)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials Card */}
            <div className="p-6 rounded-2xl bg-neutral-950/70 border border-neutral-800">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-4">
                VERIFIED PROFILES
              </span>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://github.com/Hari-hara7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
                >
                  <FaGithub size={18} />
                  <span className="text-xs font-mono">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/hari-hara-nath-a13583282/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
                >
                  <FaLinkedin size={18} />
                  <span className="text-xs font-mono">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-neutral-950/70 border border-neutral-800">
            <h3 className="text-xl font-semibold text-white tracking-tight mb-2">
              Send a Message
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mb-6">
              Messages are delivered directly to my personal inbox. Typical turnaround is under 24 hours.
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
                    onChange={handleInputChange}
                    placeholder="e.g. Alex Morgan"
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
                    onChange={handleInputChange}
                    placeholder="alex@domain.com"
                    className="w-full bg-neutral-900/80 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Software Engineer Role / Project Inquiry"
                  className="w-full bg-neutral-900/80 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                />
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
                  onChange={handleInputChange}
                  placeholder="Detail project specifications, timelines, or role overview..."
                  className="w-full bg-neutral-900/80 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors resize-none"
                />
              </div>

              {submitStatus === "success" && (
                <div className="p-3.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-mono">
                  ✓ Message sent successfully. I will get back to you promptly!
                </div>
              )}

              {submitStatus === "error" && (
                <div className="p-3.5 rounded-lg bg-red-950/60 border border-red-800 text-red-300 text-xs font-mono">
                  ✕ An error occurred while sending. Please email me directly at hariharanath247@gmail.com
                </div>
              )}

              {/* White Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black font-semibold text-sm hover:bg-neutral-200 active:scale-[0.98] transition-all disabled:opacity-50 shadow-sm"
              >
                {isSubmitting ? (
                  <span>Dispatching Message...</span>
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
    </section>
  );
};

export default Contact;
