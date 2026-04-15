"use client";

import { motion } from "framer-motion";

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-accentLight border border-borderStrong rounded-full px-3.5 py-1 text-[11px] font-bold tracking-[0.07em] uppercase text-accentDark mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
      {children}
    </span>
  );
}

interface BtnProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

export function Btn({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: BtnProps) {
  const base =
    "inline-flex items-center gap-2 rounded-[10px] font-semibold cursor-pointer transition-all duration-200 border font-sans";

  const sizes = {
    sm: "text-[13px] px-[18px] py-2",
    md: "text-[13.5px] px-[22px] py-2.5",
    lg: "text-[15px] px-8 py-3.5",
  };

  const variants = {
    primary:
      "bg-accent text-white shadow-green hover:bg-accentDark border-transparent",
    ghost:
      "bg-transparent border-border text-textMid hover:border-borderStrong hover:text-textMain",
    outline: "bg-transparent border-accent text-accent hover:bg-accentLight",
    dark: "bg-textMain text-white hover:opacity-90",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
