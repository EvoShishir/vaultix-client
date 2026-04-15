"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Btn } from "./ui";
import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";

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

export default function JoinLogos() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section ref={ref} className="py-20 bg-white overflow-hidden">
      <div className="text-center px-[5%] mb-11">
        <WordReveal
          className="font-display font-black text-[clamp(22px,3vw,34px)] tracking-[-0.02em] text-textMain mb-2.5"
          stagger={0.065}
        >
          They made the switch. You should too.
        </WordReveal>
        <FadeUp delay={0.25}>
          <p className="text-[15px] text-muted">
            Join 2,400+ companies already running smarter finances on Vaultix.
          </p>
        </FadeUp>
      </div>

      {/* Reverse-direction marquee */}
      <div className="relative overflow-hidden mb-11 marquee-track max-w-[800px] mx-auto">
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        <div className="flex w-max animate-marquee-rev marquee-inner">
          {doubled.map((logo, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-9 border-r border-border whitespace-nowrap py-1"
            >
              <span className="text-[12px] text-accent">{logo.sym}</span>
              <span className="font-display font-bold text-[15px] text-muted tracking-tight">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <FadeUp className="flex justify-center px-[5%]" delay={0.1}>
        <Btn variant="primary" size="lg">
          Join them today{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -990 960 960"
            width="20px"
            fill="#e3e3e3"
          >
            <path d="m256-240-56-56 384-384H240v-80h480v480h-80v-344L256-240Z" />
          </svg>
        </Btn>
      </FadeUp>
    </section>
  );
}
