"use client";

import { motion } from "framer-motion";

export default function BackgroundBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* ===== LEFT SIDE BLOBS — positioned lower on screen ===== */}

      {/* Left Blob 1 — mid-height, leftmost */}
      <motion.div
        className="absolute"
        style={{
          backgroundColor: "var(--blob-color)",
          transition: "background-color 0.3s ease",
          opacity: 0.8,
          width: "300px",
          height: "75px",
          borderRadius: "40px",
          top: "45%",
          left: "-60px",
          filter: "blur(8px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      />

      {/* Left Blob 2 — below mid, wider */}
      <motion.div
        className="absolute"
        style={{
          backgroundColor: "var(--blob-color)",
          transition: "background-color 0.3s ease",
          opacity: 0.75,
          width: "370px",
          height: "70px",
          borderRadius: "40px",
          top: "58%",
          left: "20px",
          filter: "blur(8px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      />

      {/* Left Blob 3 — lowest */}
      <motion.div
        className="absolute"
        style={{
          backgroundColor: "var(--blob-color)",
          transition: "background-color 0.3s ease",
          opacity: 0.7,
          width: "330px",
          height: "65px",
          borderRadius: "40px",
          top: "72%",
          left: "-30px",
          filter: "blur(8px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />

      {/* ===== RIGHT SIDE BLOBS — positioned higher on screen ===== */}

      {/* Right Blob 1 — highest, top-right */}
      <motion.div
        className="absolute"
        style={{
          backgroundColor: "var(--blob-color)",
          transition: "background-color 0.3s ease",
          opacity: 0.8,
          width: "290px",
          height: "65px",
          borderRadius: "40px",
          top: "8%",
          right: "-40px",
          filter: "blur(8px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />

      {/* Right Blob 2 — slightly below first, wider */}
      <motion.div
        className="absolute"
        style={{
          backgroundColor: "var(--blob-color)",
          transition: "background-color 0.3s ease",
          opacity: 0.75,
          width: "350px",
          height: "70px",
          borderRadius: "40px",
          top: "20%",
          right: "10px",
          filter: "blur(8px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ duration: 1.2, delay: 0.5 }}
      />

      {/* Right Blob 3 — mid-upper area */}
      <motion.div
        className="absolute"
        style={{
          backgroundColor: "var(--blob-color)",
          transition: "background-color 0.3s ease",
          opacity: 0.7,
          width: "270px",
          height: "60px",
          borderRadius: "40px",
          top: "33%",
          right: "-20px",
          filter: "blur(8px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1.2, delay: 0.7 }}
      />
    </div>
  );
}
