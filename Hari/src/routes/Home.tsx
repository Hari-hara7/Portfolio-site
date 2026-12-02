import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import Skills from "../components/Skills";
import Achievements from "../components/Achievements";
import Collaboration from "../components/Collaboration";
import Contact from "../components/Contact";

const Home: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Hero />
      <About />
      <Achievements />
      <Work />
      <Skills />
      
      <Collaboration />
      <Contact />
    </div>
  );
};

export default Home;
