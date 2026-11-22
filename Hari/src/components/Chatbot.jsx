import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPaperPlane,
  FaCode,
  FaProjectDiagram,
  FaEnvelope,
  FaUserAlt,
  FaHandshake,
  FaTimes,
  FaComments,
} from "react-icons/fa";
import HariImage from "../assets/Hari2.jpg";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I am Hariharanath's portfolio AI assistant.", isUser: false },
    { text: "Select a topic below or type a question about projects, skills, or background.", isUser: false },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const responses = {
    skills: "Hari's technical core includes React, Next.js 15, TypeScript, Node.js, PostgreSQL, Prisma, MongoDB, and Tailwind CSS.",
    projects: "Flagship projects include Querify AI (Natural Language to SQL), SynapseDB (Hybrid Vector Search), AgroConnect (Agri marketplace), and Academic Pal (2.7K+ users).",
    experience: "Hari has interned as an SDE at BlueStock and Web Dev Intern at ThunderTribes, and won 1st Place at SAP Hackfest.",
    contact: "You can email Hari directly at hariharanath247@gmail.com or visit the /contact page.",
    about: "Hari is a final-year B.Tech CSE student at NMAMIT specializing in full-stack web applications and systems.",
  };

  const actionButtons = [
    { label: "Skills", icon: <FaCode />, key: "skills" },
    { label: "Projects", icon: <FaProjectDiagram />, key: "projects" },
    { label: "Experience", icon: <FaHandshake />, key: "experience" },
    { label: "Contact", icon: <FaEnvelope />, key: "contact" },
  ];

  const handleSend = (text) => {
    const query = text || input;
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { text: query, isUser: true }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      let reply = "Thanks for asking! Check out the navigation links above to explore projects, skills, and credentials in detail, or send a message via the Contact page.";
      const lower = query.toLowerCase();

      if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack")) {
        reply = responses.skills;
      } else if (lower.includes("project") || lower.includes("work") || lower.includes("app")) {
        reply = responses.projects;
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("hire")) {
        reply = responses.contact;
      } else if (lower.includes("experience") || lower.includes("intern") || lower.includes("job")) {
        reply = responses.experience;
      } else if (lower.includes("who") || lower.includes("about") || lower.includes("hari")) {
        reply = responses.about;
      }

      setMessages((prev) => [...prev, { text: reply, isUser: false }]);
      setTyping(false);
    }, 400);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Trigger Button: Clean Black & Gray Border */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI Assistant"
        className="w-13 h-13 p-3.5 rounded-full bg-black border border-neutral-750 hover:border-neutral-500 text-white shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 group"
      >
        {isOpen ? <FaTimes size={18} /> : <FaComments size={20} className="text-white" />}
      </button>

      {/* Chat Window: Sleek Monochrome Aesthetic */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl bg-neutral-950 border border-neutral-800 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-neutral-850 flex items-center justify-between bg-black">
              <div className="flex items-center gap-3">
                <img
                  src={HariImage}
                  alt="Assistant"
                  className="w-8 h-8 rounded-full border border-neutral-800 object-cover"
                />
                <div>
                  <h4 className="text-xs font-semibold text-white font-mono">
                    HARI // ASSISTANT
                  </h4>
                  <p className="text-[10px] text-neutral-400">
                    Portfolio Agent
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-500 hover:text-white p-1"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {/* Quick Prompts */}
            <div className="p-2.5 border-b border-neutral-850 flex gap-1.5 overflow-x-auto bg-neutral-950/80">
              {actionButtons.map((btn) => (
                <button
                  key={btn.key}
                  onClick={() => handleSend(btn.label)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300 hover:text-white hover:border-neutral-700 whitespace-nowrap transition-colors"
                >
                  {btn.icon}
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3 bg-black">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.isUser
                        ? "bg-white text-black font-medium"
                        : "bg-neutral-900 border border-neutral-800 text-neutral-200"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-neutral-900 border border-neutral-800 px-3 py-2 rounded-xl text-[11px] text-neutral-400 font-mono animate-pulse">
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-neutral-850 bg-neutral-950 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="px-3.5 py-2 rounded-lg bg-white text-black font-medium text-xs hover:bg-neutral-200 disabled:opacity-40 transition-colors"
              >
                <FaPaperPlane size={11} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
