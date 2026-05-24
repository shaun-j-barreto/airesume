"use client";
import { motion, AnimatePresence } from "motion/react"; // Added AnimatePresence
import React, { useState, useEffect } from "react";

// The sequence of tasks the AI is "performing" to keep the user engaged
const processingPhases = [
  "Extracting raw text and metadata...",
  "Analyzing syntactical structure...",
  "Executing keyword gap analysis...",
  "Calibrating against industry standards...",
  "Calculating deterministic ATS score...",
  "Generating actionable insights matrix..."
];

export const LoaderFive = ({ text }: { text: string }) => {
  const [phaseIndex, setPhaseIndex] = useState(0);

  // Cycle through the processing phases every 3.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPhaseIndex((prev) => (prev < processingPhases.length - 1 ? prev + 1 : prev));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#fffaf5] w-full flex flex-col justify-center items-center h-screen font-sans overflow-hidden z-[100]">

      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[30rem] md:w-[40rem] h-[30rem] md:h-[40rem] bg-orange-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[20rem] md:w-[30rem] h-[20rem] md:h-[30rem] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="flex flex-col items-center relative z-10 w-full">

        {/* ORIGINAL TEXT ANIMATION (Untouched logic, just updated text color) */}
        <div className="text-slate-900 font-extrabold tracking-tight mb-16">
          {text.split("").map((char, i) => (
            <motion.div
              key={i}
              className="inline-block md:text-7xl text-4xl drop-shadow-sm"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "loop",
                delay: i * 0.05,
                ease: "easeInOut",
                repeatDelay: 2,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.div>
          ))}
        </div>

        {/* NEW PROGRESS BAR & STATUS UI */}
        <div className="w-full max-w-md px-6 flex flex-col gap-3">

          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              Engine Status
            </span>
            <span className="text-xs font-bold text-orange-700 bg-orange-100/80 border border-orange-200 px-2 py-0.5 rounded-md shadow-sm animate-pulse">
              Processing
            </span>
          </div>

          {/* Indeterminate Scanner Bar */}
          <div className="h-1.5 w-full bg-slate-200/60 rounded-full overflow-hidden relative shadow-inner">
            <motion.div
              className="absolute top-0 h-full bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-full w-1/3 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
              animate={{
                left: ["-30%", "100%"]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          {/* Cycling Status Text */}
          <div className="h-6 mt-2 flex items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={phaseIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-sm md:text-base font-semibold text-slate-600 absolute text-center w-full"
              >
                {processingPhases[phaseIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="text-xs text-slate-600 font-medium text-center mt-6">
            Deep analysis can take up to 60 seconds. Please do not close this window.
          </p>

        </div>
      </div>
    </div>
  );
};