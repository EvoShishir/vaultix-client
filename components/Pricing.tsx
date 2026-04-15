"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Pill, Btn } from "./ui";
import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    desc: "Perfect for early-stage startups and solo founders.",
    features: [
      "1 entity",
      "Up to 5 users",
      "Real-time dashboard",
      "Basic forecasting",
      "Email support",
    ],
    cta: "Get started",
    variant: "ghost" as const,
  },
  {
    name: "Growth",
    price: "$79",
    period: "/mo",
    desc: "For scaling companies that need deeper insight.",
    features: [
      "3 entities",
      "Unlimited users",
      "AI forecasting",
      "Automated reports",
      "500+ integrations",
      "Slack alerts",
      "Priority support",
    ],
    cta: "Start free trial",
    variant: "primary" as const,
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For finance teams with complex, multi-entity needs.",
    features: [
      "Unlimited entities",
      "Dedicated CSM",
      "Custom ERP integration",
      "White-label exports",
      "SOC 2 + audit logs",
      "SLA guarantee",
    ],
    cta: "Book a demo",
    variant: "ghost" as const,
  },
];

export default function Pricing() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <section ref={ref} id="pricing" className="py-24 px-[5%] bg-white">
      <div className="max-w-[1060px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <FadeUp>
            <Pill>Simple pricing</Pill>
          </FadeUp>
          <WordReveal
            className="font-display font-black text-[clamp(26px,4vw,44px)] tracking-[-0.03em] text-textMain mb-3"
            stagger={0.065}
          >
            Transparent plans. Zero surprises.
          </WordReveal>
          <FadeUp delay={0.3}>
            <p className="text-[15px] text-muted">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </FadeUp>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map(
            (
              { name, price, period, desc, features, cta, variant, popular },
              i,
            ) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1 + i * 0.1,
                }}
                className={`relative bg-white rounded-2xl p-7 border ${
                  popular
                    ? "border-accent shadow-cta"
                    : "border-border shadow-card"
                }`}
              >
                {popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-white text-[10.5px] font-bold px-4 py-1 rounded-full tracking-[0.07em] whitespace-nowrap">
                    MOST POPULAR
                  </div>
                )}

                <p className="text-[11.5px] font-bold text-muted tracking-[0.05em] mb-2">
                  {name.toUpperCase()}
                </p>

                <div className="flex items-baseline gap-0.5 mb-2">
                  <span className="font-display font-black text-[42px] text-textMain tracking-[-0.04em]">
                    {price}
                  </span>
                  <span className="text-[13px] text-muted">{period}</span>
                </div>

                <p className="text-[13px] text-muted leading-relaxed mb-5">
                  {desc}
                </p>

                <Btn variant={variant} className="w-full justify-center mb-5">
                  {cta}
                </Btn>

                <ul className="flex flex-col gap-2.5">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="text-accent text-[13px] mt-px flex-shrink-0">
                        ✓
                      </span>
                      <span className="text-[13px] text-textMid">{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
