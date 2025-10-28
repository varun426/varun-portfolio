import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Certs from "./components/Certs.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Projects from "./components/Projects.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certs />
      <Contact />
      <Footer />
    </>
  );
}
