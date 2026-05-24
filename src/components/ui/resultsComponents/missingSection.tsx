"use client";

import { useResumeContext } from "@/context/ResumeContext";
import { AlertTriangle, AlertCircle } from "lucide-react";

export function MissingSection() {
  const { data } = useResumeContext();

  // Fallback data for development preview
  const missingPoints = data?.missing && data.missing.length > 0
    ? data.missing
    : [
      "Awaiting analysis data from the engine..."
    ];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-rose-100 shadow-sm p-6 md:p-8 lg:p-10 flex flex-col relative overflow-hidden group mb-6">

      {/* Ambient background glows for depth */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-rose-400/5 rounded-full blur-[100px] pointer-events-none transition-all duration-700 group-hover:bg-rose-400/10" />
      <div className="absolute bottom-0 left-10 w-48 h-48 bg-red-400/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10 relative z-10 border-b border-slate-100 pb-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-50 to-red-50 border border-rose-200/50 flex-shrink-0 flex items-center justify-center shadow-sm">
          <AlertTriangle size={28} className="text-rose-600" />
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            Critical Gaps
          </div>
          <h2 className="text-slate-900 text-2xl md:text-3xl font-extrabold tracking-tight">
            Missing or Weak Areas
          </h2>
        </div>
      </div>

      {/* Missing Points List - Node Layout */}
      <div className="relative z-10 w-full max-w-4xl">

        {/* Vertical tracking line (Desktop only) */}
        <div className="hidden md:block absolute top-6 bottom-6 left-[23px] w-[2px] bg-gradient-to-b from-rose-100 via-rose-200/50 to-transparent z-0" />

        <div className="flex flex-col gap-4 md:gap-6">
          {missingPoints.map((point: string, index: number) => (
            <div
              key={index}
              className="relative flex items-start gap-4 md:gap-6 group/item"
            >
              {/* Node Icon */}
              <div className="relative z-10 flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border-2 border-rose-100 flex items-center justify-center shadow-sm group-hover/item:border-rose-400 group-hover/item:shadow-md transition-all duration-300 mt-1 md:mt-0">
                <AlertCircle size={20} className="text-rose-500 group-hover/item:scale-110 transition-transform duration-300" />
              </div>

              {/* Content Card */}
              <div className="flex-grow bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-rose-200/60 rounded-2xl p-4 md:p-5 shadow-sm hover:shadow-[0_8px_30px_rgb(225,29,72,0.08)] transition-all duration-300 relative overflow-hidden">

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