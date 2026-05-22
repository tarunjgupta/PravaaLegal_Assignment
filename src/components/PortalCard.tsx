"use client";

import { motion } from "framer-motion";

interface PortalCardProps {
  name: string;
  message: string;
  caseId: string;
  timeAgo: string;
  rotation: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
}

export default function PortalCard({
  name,
  message,
  caseId,
  timeAgo,
  rotation,
  top,
  left,
  right,
  bottom,
  delay = 0,
}: PortalCardProps) {
  return (
    <motion.div
      className="absolute z-10"
      style={{
        top,
        left,
        right,
        bottom,
        rotate: `${rotation}deg`,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-lg cursor-pointer"
        style={{
          backgroundColor: "var(--portal-bg)",
          transition: "background-color 0.3s ease",
          width: "300px",
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        {/* Avatar */}
        <div className="w-11 h-11 rounded-full bg-[#B8A88A] overflow-hidden shrink-0 flex items-center justify-center">
          <svg
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-11 h-11"
          >
            {/* Head */}
            <circle cx="22" cy="16" r="8" fill="#8B6914" />
            {/* Face */}
            <circle cx="22" cy="18" r="7" fill="#D4A06A" />
            {/* Eyes */}
            <circle cx="19" cy="17" r="1.2" fill="#2A1B0A" />
            <circle cx="25" cy="17" r="1.2" fill="#2A1B0A" />
            {/* Smile */}
            <path
              d="M19 21 Q22 23 25 21"
              stroke="#2A1B0A"
              strokeWidth="0.8"
              fill="none"
            />
            {/* Body */}
            <ellipse cx="22" cy="38" rx="12" ry="10" fill="#D4A06A" />
            {/* Hair top */}
            <path
              d="M14 16 Q14 8 22 8 Q30 8 30 16"
              fill="#3A2007"
            />
          </svg>
        </div>

        {/* Accent bar */}
        <div
          className="w-[3px] h-9 rounded-full shrink-0"
          style={{
            backgroundColor: "var(--portal-accent)",
            transition: "background-color 0.3s ease",
          }}
        />

        {/* Text content */}
        <div className="flex flex-col min-w-0">
          <span className="text-[13px] font-bold text-white leading-tight">
            {name}
          </span>
          <span className="text-[11px] text-white/70 leading-tight mt-0.5 truncate">
            {message}
          </span>
          <span className="text-[10px] text-[#F2994A] mt-1 font-medium">
            {caseId} · {timeAgo}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
