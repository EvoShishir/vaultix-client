"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  /** Delay between each word (seconds) */
  stagger?: number;
  /** Whether this is the hero heading (animate on mount vs scroll) */
  hero?: boolean;
  /** Render as h1, h2, h3, etc. */
  as?: "h1" | "h2" | "h3" | "p";
  /** Any inline accent spans — pass as JSX children instead */
  children?: React.ReactNode;
}

/**
 * Splits text into words and animates each one in with a fade+slide-up reveal.
 * On scroll-up the heading blurs out via a scroll-linked filter.
 */
export default function AnimatedHeading({
  text,
  className = "",
  stagger = 0.07,
  hero = false,
  as: Tag = "h2",
  children,
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -48px 0px" });

  // Scroll-linked blur: as user scrolls up PAST the element, blur it out
  const { scrollY } = useScroll();
  const [elementTop, setElementTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setElementTop(rect.top + window.scrollY);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // blur goes from 0 <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="200px" width="200px" xmlns="http://www.w3.org/2000/svg"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg> 12px as scroll position goes from elementTop <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="200px" width="200px" xmlns="http://www.w3.org/2000/svg"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg> elementTop - 120
  const blurValue = useTransform(
    scrollY,
    [elementTop - 10, elementTop - 160],
    [0, 12],
  );
  const opacityValue = useTransform(
    scrollY,
    [elementTop - 10, elementTop - 180],
    [1, 0],
  );
  const yValue = useTransform(
    scrollY,
    [elementTop - 10, elementTop - 200],
    [0, -20],
  );

  const words = text.split(" ");
  const shouldAnimate = hero ? true : inView;

  const wordVariants = {
    hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: hero ? i * stagger + 0.3 : i * stagger,
      },
    }),
  };

  return (
    <div ref={ref}>
      {/* Use motion.style binding properly */}
      <ScrollBlurWrapper
        blurValue={blurValue}
        opacityValue={opacityValue}
        yValue={yValue}
      >
        <Tag className={`leading-tight ${className}`}>
          <span className="flex flex-wrap gap-x-[0.28em] gap-y-1 justify-center">
            {words.map((word, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate={shouldAnimate ? "visible" : "hidden"}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
            {children && (
              <motion.span
                custom={words.length}
                variants={wordVariants}
                initial="hidden"
                animate={shouldAnimate ? "visible" : "hidden"}
                className="inline-block"
              >
                {children}
              </motion.span>
            )}
          </span>
        </Tag>
      </ScrollBlurWrapper>
    </div>
  );
}

// Inner wrapper that uses motion values via style prop
function ScrollBlurWrapper({
  children,
  blurValue,
  opacityValue,
  yValue,
}: {
  children: React.ReactNode;
  blurValue: any;
  opacityValue: any;
  yValue: any;
}) {
  return (
    <motion.div
      style={{
        filter: blurValue.to((v: number) => `blur(${v}px)`),
        opacity: opacityValue,
        y: yValue,
      }}
    >
      {children}
    </motion.div>
  );
}
