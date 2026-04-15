"use client";

import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";
import { Btn } from "./ui";
import Image from "next/image";

export default function MiniProof() {
  return (
    <section className="py-16 px-[5%] bg-white">
      <FadeUp>
        <div
          className="max-w-[860px] mx-auto rounded-3xl p-12 flex flex-col md:flex-row gap-12 items-center border border-borderStrong shadow-cta"
          style={{ background: "linear-gradient(135deg, #C5F0DC, #D4F5E8)" }}
        >
          {/* Quote */}
          <div className="flex-1 min-w-0">
            <span className="font-display text-5xl text-accent leading-none block mb-4">
              "
            </span>
            <WordReveal
              as="p"
              className="font-display font-bold text-[19px] text-textMain leading-[1.5] mb-6 tracking-[-0.015em]"
              stagger={0.04}
            >
              We closed our Series A with Vaultix reports. Investors loved the
              clarity — and so did our board.
            </WordReveal>
            <div className="flex items-center gap-3">
              <Image
                src={"/female-3.webp"}
                alt="female 3"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold text-textMain">Maya Reyes</p>
                <p className="text-xs text-muted">CFO, Archon AI · Series A</p>
              </div>
            </div>
          </div>

          {/* CTA side */}
          <div className="flex flex-col gap-4 md:w-[240px] flex-shrink-0">
            <p className="text-[13px] text-textMid leading-[1.65]">
              Join 2,400+ finance teams who already trust Vaultix to tell their
              financial story.
            </p>
            <Btn variant="primary" className="flex justify-between">
              Start free trial{" "}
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
            <p className="text-[11px] text-muted">
              No credit card · 14 days free
            </p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
