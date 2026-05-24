"use client";

import { useResumeContext } from "@/context/ResumeContext";
import { ShieldPlus, CheckCircle2 } from "lucide-react";

export function StrengthSection() {
  const { data } = useResumeContext();

  // Fallback data for development preview
  const strengths = data?.strenghts && data.strenghts.length > 0
    ? data.strenghts
    : [
      "Awaiting analysis data from the engine..."
    ];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-emerald-100 shadow-sm p-6 md:p-8 lg:p-10 flex flex-col relative overflow-hidden group mb-6">

      {/* Ambient background glows for depth */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-400/5 rounded-full blur-[100px] pointer-events-none transition-all duration-700 group-hover:bg-emerald-400/10" />
      <div className="absolute bottom-0 left-10 w-48 h-48 bg-teal-400/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10 relative z-10 border-b border-slate-100 pb-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/50 flex-shrink-0 flex items-center justify-center shadow-sm">
          <ShieldPlus size={28} className="text-emerald-600" />
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Positive Indicators
          </div>
          <h2 className="text-slate-900 text-2xl md:text-3xl font-extrabold tracking-tight">
            Identified Strengths
          </h2>
        </div>
      </div>

      {/* Strengths List - Node Layout */}
      <div className="relative z-10 w-full max-w-4xl">

        {/* Vertical tracking line (Desktop only) */}
        <div className="hidden md:block absolute top-6 bottom-6 left-[23px] w-[2px] bg-gradient-to-b from-emerald-100 via-emerald-200/50 to-transparent z-0" />

        <div className="flex flex-col gap-4 md:gap-6">
          {strengths.map((point: string, index: number) => (
            <div
              key={index}
              className="relative flex items-start gap-4 md:gap-6 group/item"
            >
              {/* Node Icon */}
              <div className="relative z-10 flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border-2 border-emerald-100 flex items-center justify-center shadow-sm group-hover/item:border-emerald-400 group-hover/item:shadow-md transition-all duration-300 mt-1 md:mt-0">
                <CheckCircle2 size={20} className="text-emerald-500 group-hover/item:scale-110 transition-transform duration-300" />
              </div>

              {/* Content Card */}
              <div className="flex-grow bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-emerald-200/60 rounded-2xl p-4 md:p-5 shadow-sm hover:shadow-[0_8px_30px_rgb(16,185,129,0.08)] transition-all duration-300 relative overflow-hidden">

                {/* Structural Watermark Number */}
                <div className="absolute -right-2 -bottom-4 text-[4rem] font-black text-slate-900/[0.02] select-none pointer-events-none group-hover/item:-translate-y-2 transition-transform duration-500">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <p className="text-slate-700 text-sm md:text-base font-medium leading-relaxed relative z-10">
                  {point}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}