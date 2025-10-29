import React from "react";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b border-neutral-200 dark:supports-[backdrop-filter]:bg-neutral-900/70 dark:bg-neutral-900/80 dark:border-neutral-800">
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

        {/* Replaces the old "Download Résumé" */}
        <ThemeToggle />
      </nav>
    </header>
  );
}
