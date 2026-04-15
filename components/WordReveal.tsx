"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  ReactNode,
  useRef,
} from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  MotionValue,
} from "framer-motion";

interface WordRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  hero?: boolean;
  /** extra initial delay (seconds) */
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
}

export default function WordReveal({
  children,
  className = "",
  stagger = 0.075,
  hero = false,
  delay = 0,
  as: Tag = "h2",
}: WordRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, {
    once: true,
    margin: "0px 0px -60px 0px",
  });
  const shouldAnimate = hero ? true : inView;

  // Scroll-linked blur + fade when heading scrolls above viewport
  const { scrollY } = useScroll();

  // We use a ref to read offsetTop; since this only runs client-side it's fine
  const blurPx = useTransform(scrollY, (v) => {
    const el = containerRef.current;
    if (hero) return 0;
    if (!el || v <= 0) return 0;
    const top = el.getBoundingClientRect().top + v; // approximate absolute top
    const scrolled = v - top + 50; // how far past the element we've scrolled back up
    if (scrolled <= 0) return 0;
    return Math.min(scrolled * 0.1, 14);
  });

  const blurOpacity = useTransform(scrollY, (v) => {
    const el = containerRef.current;
    if (!el) return 1;
    const top = el.getBoundingClientRect().top + v;
    const scrolled = v - top + 50;
    if (scrolled <= 0) return 1;
    return Math.max(1 - scrolled * 0.006, 0);
  });

  const blurY = useTransform(scrollY, (v) => {
    const el = containerRef.current;
    if (!el) return 0;
    const top = el.getBoundingClientRect().top + v;
    const scrolled = v - top + 50;
    if (scrolled <= 0) return 0;
    return -Math.min(scrolled * 0.12, 28);
  });

  const yValue = hero ? 0 : blurY;
  const opacityValue = hero ? 1 : blurOpacity;
  const filterValue = hero
    ? "blur(0px)"
    : useTransform(blurPx, (v) => `blur(${v}px)`);

  function splitWordNodes(node: ReactNode): ReactNode[] {
    return Children.toArray(node).flatMap((child) => {
      if (child === null || child === undefined || typeof child === "boolean") {
        return [];
      }

      if (typeof child === "string" || typeof child === "number") {
        return String(child).split(" ").filter(Boolean);
      }

      if (isValidElement(child)) {
        const innerWords = splitWordNodes(child.props.children);
        return innerWords.map((inner, index) =>
          cloneElement(child, { key: index }, inner),
        );
      }

      return [child];
    });
  }

  const words = splitWordNodes(children);

  return (
    <div ref={containerRef}>
      <motion.div
        style={{
          y: yValue,
          opacity: opacityValue,
          filter: filterValue,
          willChange: "filter, opacity, transform",
        }}
      >
        <Tag className={className}>
          <span className="flex flex-wrap gap-x-[0.26em] gap-y-[0.05em] justify-center">
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={
                  shouldAnimate ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
                }
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: delay + i * stagger,
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </Tag>
      </motion.div>
    </div>
  );
}
