import React from "react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-900/70 bg-neutral-900/80 border-b border-neutral-800">
      <nav className="section flex items-center justify-between h-14">
        <a href="#home" className="font-semibold tracking-tight">SVT</a>
        <div className="hidden sm:flex gap-6 text-sm">
          <a className="hover:opacity-80" href="#about">About</a>
          <a className="hover:opacity-80" href="#skills">Skills</a>
          <a className="hover:opacity-80" href="#projects">Projects</a>
          <a className="hover:opacity-80" href="#experience">Experience</a>
          <a className="hover:opacity-80" href="#education">Education</a>
          <a className="hover:opacity-80" href="#certs">Certifications</a>
          <a className="hover:opacity-80" href="#contact">Contact</a>
        </div>
        <a href="/resume.pdf" className="text-xs sm:text-sm px-3 py-1 rounded-full border border-neutral-700 hover:bg-neutral-800">Download Résumé</a>
      </nav>
    </header>
  );
}
