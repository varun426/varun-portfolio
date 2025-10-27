import React from "react";
import { experience } from "../data";

function ExpItem({ item }) {
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold">{item.role} — <span className="font-normal text-neutral-300">{item.company}</span></h3>
        <span className="text-sm text-neutral-400">{item.period}</span>
      </div>
      <p className="text-sm text-neutral-400 mt-1">{item.location}</p>
      <ul className="list-disc ml-5 mt-3 space-y-2">
        {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.stack.map((t) => <span key={t} className="px-2 py-1 text-xs rounded bg-neutral-800 border border-neutral-700">{t}</span>)}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Experience</h2>
      <div className="grid gap-5">
        {experience.map((e) => <ExpItem key={e.company} item={e} />)}
      </div>
    </section>
  );
}
