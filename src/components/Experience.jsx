import React from "react";
import { experience } from "../data";

function ExpItem({ item }) {
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        {/* Role Title */}
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          {item.title}
        </h3>
        {/* Duration */}
        <span className="text-sm text-neutral-600 dark:text-neutral-400">
          {item.period}
        </span>
      </div>

      {/* Company & Location */}
      <p className="text-sm text-neutral-700 dark:text-neutral-400 mt-0.5">
        <span className="font-medium text-neutral-800 dark:text-neutral-200">
          {item.company}
        </span>
        {item.location ? ` — ${item.location}` : ""}
      </p>

      {/* Bullet Points */}
      {Array.isArray(item.bullets) && item.bullets.length > 0 && (
        <ul className="mt-3 list-disc ml-5 space-y-1 text-neutral-800 dark:text-neutral-300">
          {item.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}

      {/* Tech Stack Chips */}
      {Array.isArray(item.stack) && item.stack.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.stack.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="px-2.5 py-1 text-xs rounded-md bg-neutral-200 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Experience</h2>
      <div className="grid gap-5">
        {experience.map((e) => (
          <ExpItem key={`${e.company}-${e.title}`} item={e} />
        ))}
      </div>
    </section>
  );
}
