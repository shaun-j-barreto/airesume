"use client";

import { useResumeContext } from "@/context/ResumeContext";
import { Wrench, Lightbulb } from "lucide-react";

export function ImprovementSection() {
  const { data } = useResumeContext();

  // Fallback data for development preview
  const improvements = data?.improvement && data.improvement.length > 0
    ? data.improvement
    : [
      "Awaiting actionable suggestions from the engine..."
    ];

  return (
    <div className="w-full bg-white rounded-[2rem] border border-blue-100 shadow-sm p-6 md:p-8 lg:p-10 flex flex-col relative overflow-hidden group mb-6">

      {/* Ambient background glows for depth */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-400/5 rounded-full blur-[100px] pointer-events-none transition-all duration-700 group-hover:bg-blue-400/10" />
      <div className="absolute bottom-0 left-10 w-48 h-48 bg-indigo-400/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10 relative z-10 border-b border-slate-100 pb-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200/50 flex-shrink-0 flex items-center justify-center shadow-sm">
          <Wrench size={28} className="text-blue-600" />
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Actionable Advice
          </div>
          <h2 className="text-slate-900 text-2xl md:text-3xl font-extrabold tracking-tight">
            Suggestions for Improvement
          </h2>
        </div>
      </div>

      {/* Improvement Points List - Node Layout */}
      <div className="relative z-10 w-full max-w-4xl">

        {/* Vertical tracking line (Desktop only) */}
        <div className="hidden md:block absolute top-6 bottom-6 left-[23px] w-[2px] bg-gradient-to-b from-blue-100 via-blue-200/50 to-transparent z-0" />

        <div className="flex flex-col gap-4 md:gap-6">
          {improvements.map((point: string, index: number) => (
            <div
              key={index}
              className="relative flex items-start gap-4 md:gap-6 group/item"
            >
              {/* Node Icon */}
              <div className="relative z-10 flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border-2 border-blue-100 flex items-center justify-center shadow-sm group-hover/item:border-blue-400 group-hover/item:shadow-md transition-all duration-300 mt-1 md:mt-0">
                <Lightbulb size={20} className="text-blue-500 group-hover/item:scale-110 transition-transform duration-300" />
              </div>

              {/* Content Card */}
              <div className="flex-grow bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-blue-200/60 rounded-2xl p-4 md:p-5 shadow-sm hover:shadow-[0_8px_30px_rgb(59,130,246,0.08)] transition-all duration-300 relative overflow-hidden">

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