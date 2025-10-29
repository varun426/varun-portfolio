import React, { useState } from "react";
import { profile } from "../data";

export default function Contact() {
  const [status, setStatus] = useState("Send");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    const formData = new FormData(e.target);

    const response = await fetch("https://formspree.io/f/xldonoer", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setStatus("Sent ✓");
      e.target.reset();
      setTimeout(() => setStatus("Send"), 4000); // reset after 4 seconds
    } else {
      setStatus("Error ❌");
      setTimeout(() => setStatus("Send"), 4000);
    }
  };

  return (
    <section id="contact" className="section py-16">
      <h2 className="text-2xl font-bold mb-6">Contact</h2>

      <div className="card p-6 grid md:grid-cols-2 gap-6">
        {/* Left Side */}
        <div>
          <p className="text-neutral-700 dark:text-neutral-300 mb-3">
            Let&apos;s build something great together. Reach out via email or LinkedIn.
          </p>
          <ul className="space-y-2 text-neutral-800 dark:text-neutral-300">
            <li>
              <strong>Email:</strong>{" "}
              <a className="underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a className="underline" href={`tel:${profile.phone}`}>
                {profile.phone}
              </a>
            </li>
            <li>
              <strong>LinkedIn:</strong>{" "}
              <a
                className="underline"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Profile
              </a>
            </li>
            <li>
              <strong>Location:</strong> {profile.location}
            </li>
          </ul>
        </div>

        {/* Right Side (Contact Form) */}
        <form onSubmit={handleSubmit} className="grid gap-3">
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className="px-3 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Your email"
            className="px-3 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100"
          />
          <textarea
            name="message"
            rows="4"
            required
            placeholder="Your message"
            className="px-3 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100"
          ></textarea>

          <button
            type="submit"
            disabled={status !== "Send"}
            className={`px-4 py-2 rounded-xl font-medium transition ${
              status === "Sent ✓"
                ? "bg-green-600 text-white"
                : status === "Sending..."
                ? "bg-blue-600 text-white"
                : status === "Error ❌"
                ? "bg-red-600 text-white"
                : "bg-white text-neutral-900 hover:bg-neutral-100 dark:bg-neutral-100 dark:text-black"
            }`}
          >
            {status}
          </button>
        </form>
      </div>
    </section>
  );
}
