import React from "react";
import { profile } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Contact</h2>
      <div className="card p-6 grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-neutral-300 mb-3">Let's build something great together. Reach out via email or LinkedIn.</p>
          <ul className="space-y-2 text-neutral-300">
            <li><strong>Email:</strong> <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><strong>Phone:</strong> <a className="underline" href="tel:+18452245514">{profile.phone}</a></li>
            <li><strong>LinkedIn:</strong> <a className="underline" href={profile.linkedin} target="_blank">Profile</a></li>
            <li><strong>Location:</strong> {profile.location}</li>
          </ul>
        </div>
        <form className="grid gap-3" onSubmit={(e)=>e.preventDefault()}>
          <input className="px-3 py-2 rounded-xl bg-neutral-800 border border-neutral-700" placeholder="Your name" />
          <input className="px-3 py-2 rounded-xl bg-neutral-800 border border-neutral-700" placeholder="Your email" />
          <textarea rows="4" className="px-3 py-2 rounded-xl bg-neutral-800 border border-neutral-700" placeholder="Your message"></textarea>
          <button className="px-4 py-2 rounded-xl bg-white text-neutral-900 font-medium hover:opacity-90">Send</button>
        </form>
      </div>
    </section>
  );
}
