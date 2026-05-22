"use client";

import { motion } from "framer-motion";
import {
  Receipt,
  Tag,
  ListChecks,
  FileText,
} from "lucide-react";
import FloatingCard from "./FloatingCard";
import PortalCard from "./PortalCard";
import BackgroundBlobs from "./BackgroundBlobs";
import ThemeToggle from "./ThemeToggle";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        backgroundColor: "var(--bg-primary)",
        transition: "background-color 0.3s ease",
      }}
    >
      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Background Blobs */}
      <BackgroundBlobs />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1200px] flex-col md:flex-row items-center px-6 md:px-10 py-16 md:py-0">
        {/* ===== LEFT SIDE (55%) — Text ===== */}
        <motion.div
          className="w-full md:w-[55%] flex flex-col justify-center z-20 pt-8 md:pt-0"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Main Heading */}
          <h1
            className="font-inter leading-[1.1] tracking-[-0.5px]"
            style={{ fontSize: "clamp(36px, 5vw, 60px)" }}
          >
            <span style={{ color: "var(--text-light)", fontWeight: 300, transition: "color 0.3s ease" }}>
              A single platform to{" "}
            </span>
            <br />
            <span style={{ color: "var(--text-bold)", fontWeight: 600, transition: "color 0.3s ease" }}>manage</span>{" "}
            <span style={{ color: "var(--text-light)", fontWeight: 300, transition: "color 0.3s ease" }}>every part of</span>
            <br />
            <span style={{ color: "var(--text-light)", fontWeight: 300, transition: "color 0.3s ease" }}>your </span>
            <span style={{ color: "var(--text-bold)", fontWeight: 600, transition: "color 0.3s ease" }}>legal work</span>
          </h1>

          {/* Subtext */}
          <motion.p
            className="mt-5 max-w-[420px] text-[16px] leading-relaxed"
            style={{ color: "var(--accent-blue)", transition: "color 0.3s ease" }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication – all in one system.
          </motion.p>
        </motion.div>

        {/* ===== RIGHT SIDE (45%) — Floating Cards ===== */}
        <div className="relative w-full md:w-[45%] h-[500px] md:h-[600px] mt-10 md:mt-0">
          {/* ---- Billing Card ---- */}
          <FloatingCard
            icon={Receipt}
            label="Billing"
            bgColor=""
            gradient={true}
            gradientFrom="#3B5BFF"
            gradientTo="#2F3FEF"
            textColor="#FFFFFF"
            rotation={12}
            top="8%"
            left="15%"
            width="260px"
            delay={0.3}
          />

          {/* ---- Matters Card ---- */}
          <FloatingCard
            icon={Tag}
            label="Matters"
            bgColor="#E57A2F"
            textColor="#FFFFFF"
            rotation={-15}
            top="35%"
            left="-15%"
            width="250px"
            delay={0.5}
            hideOnMobile={true}
          />

          {/* ---- John Doe Portal Card ---- */}
          <PortalCard
            name="John Doe - Portal"
            message="Hey! Could you please review a document for me?"
            caseId="MAT-2237"
            timeAgo="2 h ago"
            rotation={-5}
            top="38%"
            left="25%"
            delay={0.7}
          />

          {/* ---- Tasks Card ---- */}
          <FloatingCard
            icon={ListChecks}
            label="Tasks"
            bgColor="#2E2646"
            textColor="#F2994A"
            rotation={0}
            top="62%"
            left="5%"
            width="270px"
            delay={0.6}
          />

          {/* ---- Documents Card ---- */}
          <FloatingCard
            icon={FileText}
            label="Documents"
            bgColor="#2A223F"
            textColor="#F2994A"
            rotation={8}
            top="68%"
            right="-10%"
            width="260px"
            delay={0.8}
            hideOnMobile={true}
          />
        </div>
      </div>
    </section>
  );
}
