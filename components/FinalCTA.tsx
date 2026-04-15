"use client";

import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";
import { Pill, Btn } from "./ui";

export default function FinalCTA() {
  return (
    <section className="py-20 px-[5%] bg-white">
      <FadeUp>
        <div
          className="max-w-[860px] mx-auto rounded-[28px] px-16 py-20 text-center relative overflow-hidden border border-borderStrong shadow-cta"
          style={{
            background:
              "linear-gradient(145deg, #C5F0DC 0%, #B8EDD3 50%, #C8F2E0 100%)",
          }}
        >
          {/* Background orbs */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              top: "-35%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 640,
              height: 320,
              background:
                "radial-gradient(ellipse, rgba(11,168,110,0.22) 0%, transparent 68%)",
            }}
          />
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              bottom: "-22%",
              right: "-4%",
              width: 300,
              height: 300,
              background:
                "radial-gradient(ellipse, rgba(11,168,110,0.14) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div className="flex justify-center mb-2">
              <Pill>Start today</Pill>
            </div>

            <WordReveal
              className="font-display font-black text-[clamp(28px,4.5vw,52px)] tracking-[-0.03em] text-textMain mb-5 leading-[1.1]"
              stagger={0.06}
            >
              Your finances deserve better than a spreadsheet.
            </WordReveal>

            <FadeUp delay={0.5}>
              <p className="text-[16px] text-textMid max-w-[490px] mx-auto leading-[1.66] mb-9">
                Join 2,400+ finance teams who replaced chaos with clarity. Start
                your free trial in under 2 minutes.
              </p>
            </FadeUp>

            <FadeUp
              delay={0.65}
              className="flex gap-3 justify-center flex-wrap"
            >
              <Btn variant="primary" size="lg">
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
              <Btn variant="dark" size="lg">
                Talk to sales
              </Btn>
            </FadeUp>

            <FadeUp delay={0.75}>
              <p className="text-[12px] text-muted mt-5">
                14-day free trial · No credit card · Cancel anytime
              </p>
            </FadeUp>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
