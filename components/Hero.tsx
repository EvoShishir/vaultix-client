"use client";

import { motion } from "framer-motion";
import HeroBG from "./HeroBG";
import DashboardMock from "./DashboardMock";
import WordReveal from "./WordReveal";
import FadeUp from "./FadeUp";
import { Pill, Btn } from "./ui";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-[5%] pt-[120px] pb-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #D5EEE3 0%, #F3F8F5 40%, #E4F3EC 100%)",
      }}
    >
      <HeroBG />

      <div className="relative z-10 max-w-[840px] w-full">
        {/* Eyebrow */}
        <FadeUp hero delay={0.1} className="flex justify-center">
          <Pill>Built for CFOs, founders &amp; finance teams</Pill>
        </FadeUp>

        {/* Headline — word by word */}
        <WordReveal
          hero
          delay={0.3}
          stagger={0.07}
          as="h1"
          className="font-display font-black text-[clamp(38px,5.6vw,68px)] justify-center leading-[1.06] tracking-[-0.035em] text-textMain mb-5"
        >
          Your financial intelligence,{" "}
          <span className="text-gradient">finally unified</span>
        </WordReveal>

        {/* Gradient accent below */}
        {/* <FadeUp hero delay={0.85} className="flex justify-center -mt-2 mb-5">
          <span className="font-display font-black text-[clamp(38px,5.6vw,68px)] leading-[1.06] tracking-[-0.035em] text-gradient">
            — built for scale.
          </span>
        </FadeUp> */}

        <FadeUp hero delay={1.0}>
          <p className="text-[17px] text-muted leading-[1.74] max-w-[530px] mx-auto mb-9">
            Vaultix connects your revenue streams, expenses, and forecasts in
            one real-time command center.{" "}
            <span className="text-textMid font-medium">
              Stop guessing. Start growing.
            </span>
          </p>
        </FadeUp>

        <FadeUp
          hero
          delay={1.1}
          className="flex gap-3 justify-center flex-wrap mb-3"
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
          <Btn variant="ghost" size="lg">
            <svg
              className="text-accent"
              stroke="currentColor"
              fill="currentColor"
              stroke-width="0"
              viewBox="0 0 512 512"
              height="20px"
              width="20px"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM188.3 147.1c7.6-4.2 16.8-4.1 24.3 .5l144 88c7.1 4.4 11.5 12.1 11.5 20.5s-4.4 16.1-11.5 20.5l-144 88c-7.4 4.5-16.7 4.7-24.3 .5s-12.3-12.2-12.3-20.9l0-176c0-8.7 4.7-16.7 12.3-20.9z"></path>
            </svg>
            Watch demo
          </Btn>
        </FadeUp>

        <FadeUp hero delay={1.2}>
          <p className="text-[12px] text-mutedLight mb-12 text-center">
            No credit card required · 14-day free trial · Cancel anytime
          </p>
        </FadeUp>
      </div>
      <FadeUp hero delay={1.3} className="w-[1100px] z-20">
        <DashboardMock />
      </FadeUp>
    </section>
  );
}
