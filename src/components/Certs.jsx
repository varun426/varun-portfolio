import React from "react";
import { certifications } from "../data";

export default function Certs() {
  return (
    <section id="certs" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Certifications</h2>
      <div className="card p-5">
        <ul className="list-disc ml-5 space-y-2">
          {certifications.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
}
