"use client";

import React, { useState, useEffect } from 'react';

const steps = [
    {
        id: '01',
        title: 'Secure Upload',
        description: 'Drop your PDF or DOCX into the secure dropzone. The system extracts raw text and structural metadata entirely in-memory without permanently storing your PII.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 md:w-8 md:h-8 text-orange-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
        ),
    },
    {
        id: '02',
        title: 'Gemini AI Processing',
        description: 'The engine feeds your parsed data alongside your target job description into a tuned Gemini model, executing deterministic keyword gap analysis and syntactic checks.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 md:w-8 md:h-8 text-orange-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
            </svg>
        ),
    },
    {
        id: '03',
        title: 'Actionable Matrix',
        description: 'Instantly receive a visual dashboard charting your ATS compatibility score, skill topography, and line-by-line optimization directives to rewrite weak bullet points.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 md:w-8 md:h-8 text-orange-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
    }
];

const HowItWorks = () => {
    const [activeStep, setActiveStep] = useState(0);

    // Auto-advance the active step every 4 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative w-full py-24 md:py-32 bg-[#fffaf5] overflow-hidden">

            {/* Ambient Glows */}
            <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-orange-400/5 blur-[120px] pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Heading */}
                <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
                    <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-widest text-orange-600 uppercase bg-orange-100/50 rounded-full border border-orange-200/50 backdrop-blur-sm">
                        Pipeline Architecture
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
                        How the Engine <span className="bg-gradient-to-r from-[#ff7f3b] to-[#ea580c] bg-clip-text text-transparent">Operates</span>
                    </h2>
                    <p className="text-lg text-slate-600 font-medium">
                        A deterministic, three-phase evaluation pipeline designed to parse, analyze, and optimize your application in under 5 seconds.
                    </p>
                </div>

                {/* Steps Container */}
                <div className="relative w-full">

                    {/* Desktop Connecting Line (Centered dynamically) */}
                    <div className="hidden md:block absolute top-[3rem] left-[16.6%] right-[16.6%] h-[2px] bg-gradient-to-r from-orange-100 via-orange-300 to-orange-100 z-0" />

                    {/* Mobile Connecting Line */}
                    <div className="block md:hidden absolute top-8 bottom-8 left-[2rem] w-[2px] bg-gradient-to-b from-orange-100 via-orange-300 to-orange-100 z-0" />

                    <div className="flex flex-col md:grid md:grid-cols-3 gap-14 md:gap-8 relative z-10">
                        {steps.map((step, index) => {
                            const isActive = activeStep === index;

                            return (
                                <div
                                    key={step.id}
                                    className="relative flex flex-row md:flex-col items-start md:items-center cursor-pointer group"
                                    onMouseEnter={() => setActiveStep(index)} // Allow users to manually trigger states
                                >

                                    {/* Icon Container */}
                                    <div className={`relative flex-shrink-0 z-10 transition-all duration-700 ease-out flex items-center justify-center
                    w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-white/90 backdrop-blur-xl border
                    ${isActive
                                            ? 'border-orange-400 shadow-[0_0_40px_rgba(251,146,60,0.35)] scale-110 md:scale-105'
                                            : 'border-orange-200/50 shadow-sm opacity-60 scale-100'
                                        }`}
                                    >
                                        {step.icon}

                                        {/* Active Ping Indicator */}
                                        {isActive && (
                                            <div className="absolute -bottom-1 -right-1 md:bottom-0 md:-right-2 flex h-4 w-4 md:h-5 md:w-5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-4 w-4 md:h-5 md:w-5 bg-orange-500 border-2 border-white"></span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Text Content */}
                                    <div className={`ml-6 md:ml-0 md:mt-10 relative z-20 flex-grow text-left md:text-center transition-all duration-500
                    ${isActive ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-1'}`}
                                    >
                                        {/* Centered Watermark fixed safely behind text */}
                                        <div className="absolute top-1/2 left-4 md:left-1/2 -translate-y-1/2 md:-translate-x-1/2 text-[5rem] md:text-[8rem] font-black text-slate-900/[0.03] select-none pointer-events-none z-[-1]">
                                            {step.id}
                                        </div>

                                        <h3 className={`text-xl md:text-2xl font-bold mb-3 tracking-tight transition-colors duration-300
                      ${isActive ? 'text-orange-600' : 'text-slate-900'}`}
                                        >
                                            <span className="text-orange-500/50 mr-2 text-lg md:hidden">{step.id}.</span>
                                            {step.title}
                                        </h3>
                                        <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base md:px-4">
                                            {step.description}
                                        </p>
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default HowItWorks;