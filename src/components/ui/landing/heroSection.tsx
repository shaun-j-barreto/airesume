import React from 'react';
import { AnalyzeResumeModal } from '../resumeModal/analyze-resume-modal';
import { Boxes } from '../background-boxes';

const HeroSection = () => {
    return (
        <section className="min-h-screen relative w-full overflow-hidden bg-[#fffaf5] flex flex-col items-center justify-center pt-20 pb-16">

            {/* Interactive Grid Background */}
            <div className="absolute inset-0 z-0">
                <Boxes />
            </div>

            {/* Gradient Mask to fade grid at edges */}
            <div className="absolute inset-0 w-full h-full bg-[#fffaf5] z-10 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,white_80%)] pointer-events-none" />

            {/* Ambient Glowing Orbs for Modern Depth */}
            <div className="absolute top-[10%] left-[15%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-orange-400/20 blur-[100px] md:blur-[120px] mix-blend-multiply pointer-events-none z-10" />
            <div className="absolute bottom-[10%] right-[15%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-orange-300/20 blur-[100px] md:blur-[120px] mix-blend-multiply pointer-events-none z-10" />

            {/* Main Content Container */}
            <div className="relative z-20 flex flex-col items-center justify-center px-4 w-full max-w-5xl mx-auto">
                <TopBadge />
                <Heading />

                {/* CTA Section with Glow Effect */}
                <div className="mt-10 md:mt-14 flex flex-col items-center gap-10 w-full">
                    <div className="relative group">
                        {/* Soft pulse behind the modal button */}
                        <div className="relative">
                            <AnalyzeResumeModal />
                        </div>
                    </div>
                    <FeatureBadge />
                </div>
            </div>
        </section>
    );
};

function TopBadge() {
    return (
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-orange-200 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs md:text-sm font-semibold text-slate-700 tracking-wide">
                Powered by Gemini AI Engine
            </span>
        </div>
    );
}

function Heading() {
    return (
        <div className="text-center flex flex-col items-center">
            {/* Replaced tracking-tighter with tracking-tight, fixed leading to 1.1 */}
            <h1 className="text-6xl md:text-[120px] leading-[1.1] tracking-tight font-extrabold text-slate-900 drop-shadow-sm mb-4 py-2">
                Short<span className="bg-gradient-to-r from-[#ff7f3b] via-[#ea580c] to-[#c2410c] bg-clip-text text-transparent">list</span>
            </h1>
            <p className="text-2xl md:text-4xl font-medium text-slate-600 max-w-2xl tracking-wide leading-relaxed mt-2 md:mt-4 px-4">
                Skip the pile. Make the list. <br className="hidden md:block" />
                <span className="text-slate-600 font-normal text-lg md:text-xl mt-1 inline-block">
                    Deterministic ATS scoring and line-by-line optimization.
                </span>
            </p>
        </div>
    );
}
function FeatureBadge() {
    const features = [
        { text: "⚡ Instant Analysis", icon: true },
        { text: "📋 ATS Optimized", icon: true },
        { text: "🔍 Career Insights", icon: true },
    ];

    return (
        <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full max-w-3xl">
            {features.map((feature, index) => (
                <div
                    key={index}
                    className="flex items-center gap-2 bg-white/50 px-4 md:px-5 py-2 md:py-2.5 rounded-2xl border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md hover:bg-white/70 hover:scale-105 hover:border-orange-200/60 transition-all duration-300 cursor-default"
                >
                    <span className="text-sm md:text-base font-semibold text-slate-700">
                        {feature.text}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default HeroSection;