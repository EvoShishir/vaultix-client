"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Pill } from "./ui";
import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
        <rect
          x="3"
          y="14"
          width="6"
          height="11"
          rx="2"
          fill="currentColor"
          opacity="0.35"
        />
        <rect
          x="11"
          y="9"
          width="6"
          height="16"
          rx="2"
          fill="currentColor"
          opacity="0.65"
        />
        <rect x="19" y="3" width="6" height="22" rx="2" fill="currentColor" />
      </svg>
    ),
    title: "Real-time Analytics",
    desc: "Live dashboards that update the moment money moves — no more stale spreadsheets or end-of-month surprises.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
        <circle
          cx="14"
          cy="14"
          r="10"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.3"
        />
        <path
          d="M14 8v6l4 4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="2" fill="currentColor" />
      </svg>
    ),
    title: "Cash Flow Forecasting",
    desc: "AI-powered projections built from your actual transaction patterns. Know your runway months in advance.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
        <path
          d="M4 20l8-8 4 4 8-10"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
        />
        <circle cx="22" cy="7" r="4" fill="currentColor" opacity="0.9" />
      </svg>
    ),
    title: "Automated Reports",
    desc: "Board-ready P&Ls, balance sheets, and investor updates generated in one click — formatted and ready to share.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
        <rect
          x="3"
          y="3"
          width="10"
          height="10"
          rx="3"
          fill="currentColor"
          opacity="0.38"
        />
        <rect
          x="15"
          y="3"
          width="10"
          height="10"
          rx="3"
          fill="currentColor"
          opacity="0.22"
        />
        <rect
          x="3"
          y="15"
          width="10"
          height="10"
          rx="3"
          fill="currentColor"
          opacity="0.22"
        />
        <rect
          x="15"
          y="15"
          width="10"
          height="10"
          rx="3"
          fill="currentColor"
          opacity="0.88"
        />
      </svg>
    ),
    title: "Multi-entity Support",
    desc: "Manage multiple entities, subsidiaries, or portfolios from a single workspace with consolidated reporting.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 4C8.48 4 4 8.48 4 14s4.48 10 10 10 10-4.48 10-10S19.52 4 14 4z"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.32"
        />
        <path
          d="M10 14l3 3 5-6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Smart Budget Alerts",
    desc: "Get notified before you overspend — intelligent thresholds that learn your spending patterns over time.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
        <path
          d="M6 6h16M6 11h10M6 16h12M6 21h8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="22" cy="20" r="4" fill="currentColor" opacity="0.9" />
        <path
          d="M20 20h4M22 18v4"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "500+ Integrations",
    desc: "Connect your bank, ERP, CRM, and payroll tools. Vaultix syncs everything so you never enter data twice.",
  },
];

export default function Features() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <section ref={ref} id="features" className="py-24 px-[5%] bg-white">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-14">
          <FadeUp>
            <Pill>Why teams love Vaultix</Pill>
          </FadeUp>
          <WordReveal
            className="font-display font-black text-[clamp(28px,4vw,46px)] tracking-[-0.03em] text-textMain mb-4"
            stagger={0.06}
          >
            Everything you need. Nothing you don&apos;t.
          </WordReveal>
          <FadeUp delay={0.3}>
            <p className="text-[16px] text-muted max-w-[440px] mx-auto leading-relaxed">
              Purpose-built for modern finance teams who need clarity, speed,
              and control.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1 + i * 0.08,
              }}
              whileHover={{ y: -5 }}
              className="bg-white border border-border rounded-2xl p-6 shadow-card hover:shadow-cardHov transition-shadow duration-300 cursor-default"
            >
              <div className="w-12 h-12 rounded-[13px] bg-accentLight border border-borderStrong flex items-center justify-center text-accent mb-5">
                {icon}
              </div>
              <h3 className="font-display font-bold text-[15px] text-textMain mb-2.5">
                {title}
              </h3>
              <p className="text-[13.5px] text-muted leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
