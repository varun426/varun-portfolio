import React from "react";

export default function Footer() {
  return (
    <footer className="section py-10 text-sm text-neutral-400">
      <div className="border-t border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© <span>{new Date().getFullYear()}</span> Sai Varun Tallapally. All rights reserved.</p>
        <p>Built with React & Tailwind • Deployed on your favorite host</p>
      </div>
    </footer>
  );
}
