"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const logos = [
  { name: "Stripe", sym: "⟡" },
  { name: "Notion", sym: "◻" },
  { name: "Linear", sym: "◈" },
  { name: "Vercel", sym: "▲" },
  { name: "Figma", sym: "◎" },
  { name: "Loom", sym: "⊙" },
  { name: "Intercom", sym: "◬" },
  { name: "Webflow", sym: "⟁" },
  { name: "Slack", sym: "✦" },
  { name: "Atlassian", sym: "◇" },
];
const doubled = [...logos, ...logos];

interface LogoStripProps {
  label?: string;
  reverse?: boolean;
}

export default function LogoStrip({
  label = "Trusted by teams at the world's fastest-growing companies",
  reverse = false,
}: LogoStripProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-12 bg-white overflow-hidden">
      {label && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-[11.5px] text-mutedLight uppercase tracking-[0.08em] font-semibold mb-7"
        >
          {label}
        </motion.p>
      )}

      {/* Marquee */}
      <div className="relative overflow-hidden marquee-track max-w-[800px] mx-auto">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee-fwd"} marquee-inner`}
        >
          {doubled.map((logo, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-10 border-r border-border whitespace-nowrap"
            >
              <span className="text-[12px] text-accent">{logo.sym}</span>
              <span className="font-display text-[15px] font-bold text-muted tracking-tight">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
