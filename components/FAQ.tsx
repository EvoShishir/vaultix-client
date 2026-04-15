"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, Btn } from "./ui";
import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes — every plan comes with a 14-day free trial, no credit card required. You'll have full access to all features during your trial so you can make a fully informed decision.",
  },
  {
    q: "How does Vaultix connect to my bank and tools?",
    a: "We use bank-grade OAuth and read-only API connections for financial institutions. For ERPs and accounting tools like QuickBooks, Xero, and NetSuite, we have native integrations that sync in real time.",
  },
  {
    q: "Is my financial data secure?",
    a: "Absolutely. Vaultix is SOC 2 Type II certified, uses AES-256 encryption at rest, and TLS 1.3 in transit. We never sell your data, and you can export or delete it at any time.",
  },
  {
    q: "Can I manage multiple companies or entities?",
    a: "Yes. Growth plans support up to 3 entities, and Enterprise plans have no limit. You can consolidate reporting across all entities with a single click.",
  },
  {
    q: "What happens when my trial ends?",
    a: "You'll be asked to choose a plan. If you don't, your account enters a read-only state — your data is safe and nothing is deleted. You can upgrade or export at any time.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-[5%] bg-white">
      <div className="max-w-[700px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <FadeUp>
            <Pill>FAQ</Pill>
          </FadeUp>
          <WordReveal
            className="font-display font-black text-[clamp(26px,4vw,44px)] tracking-[-0.03em] text-textMain"
            stagger={0.065}
          >
            Questions? We&apos;ve got answers.
          </WordReveal>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-2.5">
          {faqs.map(({ q, a }, i) => (
            <FadeUp key={q} delay={0.05 + i * 0.07}>
              <div
                className={`bg-white rounded-[13px] border overflow-hidden transition-colors duration-200 ${
                  open === i ? "border-accent" : "border-border"
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left gap-4 bg-transparent"
                >
                  <span className="text-[14px] font-semibold text-textMain">
                    {q}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="text-accent text-[22px] leading-none flex-shrink-0 font-light"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-[13.5px] text-muted leading-[1.72]">
                        {a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Can't find CTA */}
        <FadeUp delay={0.4} className="mt-9">
          <div className="bg-white border border-border rounded-2xl p-7 text-center shadow-card">
            <p className="text-[14px] text-muted mb-5 leading-relaxed">
              Didn&apos;t find what you were looking for?{" "}
              <span className="text-textMid font-medium">
                Our team is happy to walk you through everything.
              </span>
            </p>
            <Btn variant="outline">
              Book a 20-min demo{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="20px"
                viewBox="0 -990 960 960"
                width="20px"
                fill="#0ba86e"
              >
                <path d="m256-240-56-56 384-384H240v-80h480v480h-80v-344L256-240Z" />
              </svg>
            </Btn>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
