"use client";

import { useResumeContext } from "@/context/ResumeContext";
import React, { useEffect, useState } from "react";

// Theme configuration updated with softer backgrounds for the analysis box
const getScoreTheme = (score: number) => {
  if (score >= 96) {
    return {
      tier: "Perfect",
      message: "Elite level—you're at the top of the pile!",
      gradient: { from: "#facc15", to: "#f59e0b" },
      text: "text-amber-500",
      bg: "bg-amber-50/60",
      border: "border-amber-200/50",
      shadow: "drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]",
    };
  } else if (score >= 80) {
    return {
      tier: "Good",
      message: "Strong profile—you're ready for the shortlist.",
      gradient: { from: "#34d399", to: "#10b981" },
      text: "text-emerald-500",
      bg: "bg-emerald-50/60",
      border: "border-emerald-200/50",
      shadow: "drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]",
    };
  } else if (score >= 60) {
    return {
      tier: "Satisfactory",
      message: "Decent start—there's room to stand out more.",
      gradient: { from: "#fb923c", to: "#f97316" },
      text: "text-orange-500",
      bg: "bg-orange-50/60",
      border: "border-orange-200/50",
      shadow: "drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]",
    };
  } else {
    return {
      tier: "Needs Work",
      message: "Needs work—let's bridge those gaps.",
      gradient: { from: "#fb7185", to: "#e11d48" },
      text: "text-rose-500",
      bg: "bg-rose-50/60",
      border: "border-rose-200/50",
      shadow: "drop-shadow-[0_0_15px_rgba(225,29,72,0.3)]",
    };
  }
};

const scoringKey = [
  { label: "Perfect", range: "96 - 100", color: "bg-amber-500" },
  { label: "Good", range: "80 - 95", color: "bg-emerald-500" },
  { label: "Average", range: "60 - 79", color: "bg-orange-500" },
  { label: "Weak", range: "< 60", color: "bg-rose-500" },
];

export function ScoreSection() {
  const { data } = useResumeContext();
  const score = data?.score ?? 0;
  const theme = getScoreTheme(score);

  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = 100;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * animatedScore) / 100;

  return (
    <div className="w-full bg-white rounded-[2rem] border border-slate-200 shadow-sm p-6 md:p-10 mb-8 md:mb-12 flex flex-col lg:flex-row gap-10 md:gap-14 items-center lg:items-start relative overflow-hidden">

      {/* Ambient background glow */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-20"
        style={{ backgroundColor: theme.gradient.to }}
      />

      {/* --- LEFT: The Gauge Dashboard --- */}
      <div className="relative shrink-0 flex flex-col items-center">
        <div className="relative w-64 h-64 md:w-[320px] md:h-[320px] flex items-center justify-center">

          <svg className={`w-full h-full transform -rotate-90 ${theme.shadow}`} viewBox="0 0 250 250">
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={theme.gradient.from} />
                <stop offset="100%" stopColor={theme.gradient.to} />
              </linearGradient>
            </defs>

            {/* Outer Track Base */}
            <circle cx="125" cy="125" r={radius} stroke="#f8fafc" strokeWidth="18" fill="none" />

            {/* Inner Technical Dashed Ring */}
            <circle cx="125" cy="125" r="80" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4 6" fill="none" />

            {/* Animated Progress Ring */}
            <circle
              cx="125"
              cy="125"
              r={radius}
              stroke="url(#scoreGradient)"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1500 ease-[cubic-bezier(0.4,0,0.2,1)]"
            />
          </svg>

          {/* Center Score Readout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center transform translate-y-1">
            <span className="text-slate-400 font-bold text-xs md:text-sm uppercase tracking-widest mb-1">
              ATS Match
            </span>
            {/* Fixed alignment and spacing issue here */}
            <div className="flex items-baseline gap-1 mt-1">
              <span className={`text-6xl md:text-7xl font-black ${theme.text} tracking-tight leading-none`}>
                {animatedScore}
              </span>
              <span className="text-xl md:text-2xl font-bold text-slate-300">
                /100
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* --- RIGHT: Insights & Context --- */}
      <div className="flex flex-col w-full relative z-10">

        {/* Tier Badge & Headline */}
        <div className="mb-6 text-center lg:text-left">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.bg} border ${theme.border} ${theme.text} text-xs md:text-sm font-bold uppercase tracking-widest mb-4`}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.gradient.to }} />
            {theme.tier} Score
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {theme.message}
          </h2>
        </div>

        {/* AI Justification Box - Replaced gray/inner-shadow with dynamic theme colors */}
        <div className={`${theme.bg} border ${theme.border} rounded-2xl p-6 md:p-8 mb-8`}>
          <div className="flex items-center gap-2 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${theme.text}`}>
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
            </svg>
            <span className={`text-sm font-bold uppercase tracking-wider ${theme.text}`}>
              Engine Analysis
            </span>
          </div>
          <p className="text-slate-700 text-base md:text-lg font-medium leading-relaxed whitespace-pre-line">
            {data?.scoreJustification || "Awaiting score justification data from the engine..."}
          </p>
        </div>

        {/* Scoring Key - Removed hard borders, replaced with soft flat panels */}
        <div>
          <span className="text-small font-bold text-slate-500 uppercase tracking-widest mb-3 block text-center lg:text-left">
            Scoring Key
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {scoringKey.map((item, index) => (
              <div key={index} className="bg-slate-50/80 rounded-xl p-3 md:p-4 flex flex-col items-center lg:items-start hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.color} shadow-sm`} />
                  <span className="text-slate-800 font-bold text-sm">{item.label}</span>
                </div>
                <span className="text-slate-500 text-base font-medium pl-0 lg:pl-4.5">{item.range}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}