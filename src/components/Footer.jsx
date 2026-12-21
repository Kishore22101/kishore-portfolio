import React from "react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 hairline-top flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-steel-400">
      <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
      <div className="flex items-center gap-5">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ice-300 transition-colors"
        >
          GitHub
        </a>
        <span aria-hidden="true" className="text-steel-600">·</span>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ice-300 transition-colors"
        >
          LinkedIn
        </a>
        <span aria-hidden="true" className="text-steel-600">·</span>
        <a
          href={PROFILE.resumePath}
          download
          className="hover:text-ice-300 transition-colors"
        >
          Resume
        </a>
      </div>
    </footer>
  );
}
