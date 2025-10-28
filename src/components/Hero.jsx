import React from "react";
import { profile } from "../data";

export default function Hero() {
  return (
    <section id="home" className="section py-16 sm:py-24">
      <div className="grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-3">
          <p className="text-sm uppercase tracking-widest text-neutral-400">Hello, I'm</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {profile.name}
          </h1>
          <h2 className="mt-3 text-xl sm:text-2xl text-neutral-300">{profile.role}</h2>
          <p className="mt-6 text-neutral-300 max-w-2xl">
            {profile.summary[0]}<br/>{profile.summary[1]}<br/>{profile.summary[2]}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="px-4 py-2 rounded-xl bg-white text-neutral-900 font-medium hover:opacity-90">Contact Me</a>
            <a href={profile.linkedin} target="_blank" className="px-4 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800">LinkedIn</a>
            <a href="mailto:varuntallapally123@gmail.com" className="px-4 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800">Email</a>
            <a href="https://github.com/varun426" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800">GitHub</a>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="card p-4 aspect-square flex items-center justify-center">
          <img
            src="/photo.jpeg"
             alt="Sai Varun Tallapally"
            className="rounded-2xl object-cover w-full h-full"
          />
          </div>
        </div>
      </div>
    </section>
  );
}
