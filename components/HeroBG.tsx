"use client";

import { motion } from "framer-motion";

const floatingSquares = [
  { top: "20%", left: "7%", size: 13, opacity: 0.4, delay: 0.9, rot: 18 },
  { top: "28%", right: "8%", size: 9, opacity: 0.3, delay: 1.1, rot: 30 },
  { top: "65%", left: "11%", size: 7, opacity: 0.22, delay: 1.3, rot: -12 },
  { top: "68%", right: "13%", size: 11, opacity: 0.28, delay: 1.0, rot: 22 },
  { top: "48%", left: "3%", size: 6, opacity: 0.18, delay: 1.5, rot: 45 },
];

export default function HeroBG() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large teal blob top-left */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="absolute rounded-full"
        style={{
          top: "-14%",
          left: "-14%",
          width: 700,
          height: 700,
          background:
            "radial-gradient(circle, rgba(11,168,110,0.22) 0%, rgba(11,168,110,0.06) 55%, transparent 78%)",
        }}
      />
      {/* Top-right blob */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut", delay: 0.15 }}
        className="absolute rounded-full"
        style={{
          top: "-8%",
          right: "-10%",
          width: 520,
          height: 520,
          background:
            "radial-gradient(circle, rgba(11,168,110,0.16) 0%, transparent 68%)",
        }}
      />
      {/* Bottom-right accent */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.35 }}
        className="absolute rounded-full"
        style={{
          bottom: "10%",
          right: "7%",
          width: 280,
          height: 280,
          background:
            "radial-gradient(circle, rgba(11,168,110,0.18) 0%, transparent 70%)",
        }}
      />
      {/* Bottom-left subtle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.25 }}
        className="absolute rounded-full"
        style={{
          bottom: "4%",
          left: "4%",
          width: 360,
          height: 360,
          background:
            "radial-gradient(circle, rgba(11,168,110,0.11) 0%, transparent 72%)",
        }}
      />
      {/* Center glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute rounded-full"
        style={{
          top: "40%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 960,
          height: 500,
          background:
            "radial-gradient(ellipse, rgba(11,168,110,0.13) 0%, transparent 62%)",
        }}
      />
      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(11,168,110,0.3) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 85% 85% at 50% 50%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 85% at 50% 50%, black 20%, transparent 100%)",
          opacity: 0.4,
        }}
      />
      {/* Rings */}
      {/* <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 2.2, ease: "easeOut", delay: 0.6 }}
        className="absolute rounded-full border border-accent"
        style={{
          top: "6%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 460,
          height: 460,
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut", delay: 0.8 }}
        className="absolute rounded-full border border-accent"
        style={{
          top: "-1%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 680,
          height: 680,
        }}
      /> */}
      {/* Floating squares */}
      {floatingSquares.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: s.opacity, y: 0 }}
          transition={{ duration: 1.2, delay: s.delay }}
          className="absolute bg-accent"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size,
            borderRadius: 2,
            transform: `rotate(${s.rot}deg)`,
          }}
        />
      ))}
    </div>
  );
}
