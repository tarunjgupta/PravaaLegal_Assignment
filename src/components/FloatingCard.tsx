"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FloatingCardProps {
  icon: LucideIcon;
  label: string;
  bgColor: string;
  textColor?: string;
  rotation: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  width?: string;
  delay?: number;
  className?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  hideOnMobile?: boolean;
}

export default function FloatingCard({
  icon: Icon,
  label,
  bgColor,
  textColor = "#FFFFFF",
  rotation,
  top,
  left,
  right,
  bottom,
  width = "260px",
  delay = 0,
  className = "",
  gradient = false,
  gradientFrom,
  gradientTo,
  hideOnMobile = false,
}: FloatingCardProps) {
  const bgStyle = gradient
    ? { background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }
    : { backgroundColor: bgColor };

  return (
    <motion.div
      className={`absolute z-10 ${hideOnMobile ? "hidden md:flex" : "flex"} ${className}`}
      style={{
        top,
        left,
        right,
        bottom,
        width,
        rotate: `${rotation}deg`,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="flex items-center gap-3 rounded-full px-7 py-4 shadow-lg cursor-pointer w-full"
        style={{
          ...bgStyle,
          color: textColor,
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay,
        }}
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/15 shrink-0">
          <Icon size={22} strokeWidth={2} />
        </div>
        <span className="text-[18px] font-semibold tracking-wide whitespace-nowrap">
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}
