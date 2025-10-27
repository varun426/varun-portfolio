import React from "react";
import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Education</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {education.map((ed) => (
          <div key={ed.school} className="card p-5">
            <h3 className="font-semibold">{ed.school}</h3>
            <p className="text-neutral-300">{ed.degree}</p>
            <div className="text-sm text-neutral-400 mt-1">{ed.location} • {ed.period}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
