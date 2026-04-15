"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Pill } from "./ui";
import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";
import Image from "next/image";

const reviews = [
  {
    name: "James Hartwell",
    role: "CEO, Orbit Labs",
    src: "/male-1.webp",
    stars: 5,
    text: "Vaultix didn't just replace our spreadsheets — it replaced three separate tools. Our monthly close went from 5 days to half a day. I can't imagine running a finance team without it.",
  },
  {
    name: "Priya Nair",
    role: "Head of Finance, Fluxwave",
    src: "/female-1.webp",
    stars: 5,
    text: "The forecasting engine is genuinely scary accurate. We modeled three acquisition scenarios and our board presentation got unanimous approval on the spot. The ROI was immediate.",
  },
  {
    name: "Tom Bakker",
    role: "CFO, Brindlewood Group",
    src: "/male-2.webp",
    stars: 5,
    text: "We manage seven entities across four countries. Vaultix consolidates everything without a single manual data entry. It's the ops leverage we always wanted but couldn't find anywhere.",
  },
];

export default function Reviews() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <section ref={ref} id="reviews" className="py-24 px-[5%] bg-white">
      <div className="max-w-[1080px] mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <FadeUp>
            <Pill>Real reviews</Pill>
          </FadeUp>
          <div className="font-display font-black text-[clamp(26px,4vw,46px)] tracking-[-0.03em] text-textMain mb-3">
            <WordReveal
              stagger={0.065}
              className="font-display font-black text-[clamp(26px,4vw,46px)] tracking-[-0.03em] text-textMain"
            >
              Don&apos;t take our word for it.
            </WordReveal>
            <FadeUp delay={0.35}>
              <span className="text-gradient font-display font-black text-[clamp(26px,4vw,46px)] tracking-[-0.03em]">
                Take theirs.
              </span>
            </FadeUp>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map(({ name, role, src, stars, text }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1 + i * 0.1,
              }}
              whileHover={{ y: -6 }}
              className="bg-white border border-border rounded-2xl p-7 shadow-card hover:shadow-cardHov transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array(stars)
                  .fill(0)
                  .map((_, j) => (
                    <span key={j} className="text-gold text-[13px]">
                      ★
                    </span>
                  ))}
              </div>

              <p className="text-[14px] text-textMid leading-[1.72] mb-6 italic">
                &ldquo;{text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <Image
                  src={src}
                  alt="client"
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-[13.5px] font-bold text-textMain">
                    {name}
                  </p>
                  <p className="text-[12px] text-muted">{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust line */}
        <FadeUp delay={0.4} className="text-center mt-12">
          <p className="text-[13px] text-muted">
            Trusted by <span className="text-textMain font-bold">2,400+</span>{" "}
            startups and finance teams across{" "}
            <span className="text-textMain font-bold">60+</span> countries.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
