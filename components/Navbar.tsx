"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = ["Features", "Pricing", "Reviews", "FAQ"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      // initial={{ opacity: 0, y: -16 }}
      // animate={{ opacity: 1, y: 0 }}
      // transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between py-4 px-3 xl:px-0 max-w-[1100px] mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-accent to-accentDark flex items-center justify-center flex-shrink-0">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 12L6 7L9 10L13 4"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="font-display text-[17px] font-black text-textMain tracking-tight">
            Vaultix
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-muted text-sm font-medium hover:text-textMain transition-colors duration-200"
            >
              {l}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex gap-2.5 items-center">
          <button className="text-sm font-semibold text-muted px-4 py-2 rounded-[9px] border border-border hover:border-borderStrong hover:text-textMain transition-all duration-200">
            Log in
          </button>
          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="text-sm flex items-end font-semibold text-white bg-accent px-4 py-2 rounded-[9px] shadow-green hover:bg-accentDark transition-colors duration-200"
          >
            Get started{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="20px"
              viewBox="0 -990 960 960"
              width="20px"
              fill="#e3e3e3"
            >
              <path d="m256-240-56-56 384-384H240v-80h480v480h-80v-344L256-240Z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
