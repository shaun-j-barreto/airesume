"use client";

import React, { useState } from 'react';

const scenarios = [
    {
        id: 0,
        category: "Software Engineering",
        beforeText: "Worked on the backend APIs using Node.js and fixed bugs to make the app faster for users.",
        afterText: (
            <>
                <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">Architected robust RESTful APIs</span> in Node.js, resolving <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">40+ critical latency bottlenecks</span> and decreasing server response times by <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">60% under peak loads.</span>
            </>
        ),
        logic: "Replaced vague duties with strong architectural verbs. Quantified the exact number of bugs fixed and the precise percentage of performance improvement gained."
    },
    {
        id: 1,
        category: "Marketing & Growth",
        beforeText: "Managed the marketing team and handled the budget to run ads on social media to get more customers.",
        afterText: (
            <>
                <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">Directed a 12-person division</span>, managing a <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">$2M annual ad spend</span> across Meta and Google Ads, yielding a <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">35% reduction in Customer Acquisition Cost.</span>
            </>
        ),
        logic: "Defined the scope of leadership (12 people, $2M budget). Specified the platforms for ATS parsing, and linked the ad spend to a critical business metric (CAC)."
    },
    {
        id: 2,
        category: "B2B Sales",
        beforeText: "Sold software to clients and consistently met my sales quotas every single quarter.",
        afterText: (
            <>
                <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">Exceeded enterprise sales quotas by 125%</span> for 4 consecutive quarters, generating <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">$1.4M in New ARR</span> through <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">strategic outbound prospecting.</span>
            </>
        ),
        logic: "Transformed a baseline expectation ('met quotas') into a high-achiever metric ('exceeded by 125%'). Injected strict financial terminology (New ARR)."
    },
    {
        id: 3,
        category: "Product Management",
        beforeText: "Talked to users to figure out what features to build and worked with the devs to launch them.",
        afterText: (
            <>
                <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">Spearheaded user-centric product discovery</span>, translating feedback from <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">500+ users</span> into a technical roadmap that accelerated delivery by <span className="bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">2 sprint cycles.</span>
            </>
        ),
        logic: "Elevated passive communication ('talked to users') to strategic leadership ('spearheaded discovery'). Quantified the user base and the operational time saved."
    }
];

const TransformationPreview = () => {
    const [activeScenario, setActiveScenario] = useState(0);

    return (
        <section className="relative w-full py-24 md:py-32 bg-[#faf9f6] border-y border-orange-200/30 overflow-hidden">

            {/* --- NEW BACKGROUND ARCHITECTURE --- */}
            {/* 1. Dot Matrix Pattern with Radial Fade */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(#fb923c_1px,transparent_1px)] [background-size:24px_24px] opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
            </div>

            {/* 2. Ambient Mesh Gradients for Depth */}
            <div className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-orange-400/10 blur-[120px] mix-blend-multiply pointer-events-none z-0" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full bg-orange-300/15 blur-[150px] mix-blend-multiply pointer-events-none z-0" />
            {/* ----------------------------------- */}

            <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Massive, Readable Header */}
                <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-orange-200 text-orange-700 text-sm font-semibold tracking-wide mb-6 backdrop-blur-sm shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-orange-500" />
                        Live AI Comparison
                    </div>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                        The Difference Between <br className="hidden md:block" />
                        <span className="text-slate-400">Reading</span> and <span className="bg-gradient-to-r from-[#ff7f3b] to-[#ea580c] bg-clip-text text-transparent">Succeeding</span>
                    </h2>
                    <p className="text-xl text-slate-700 font-medium leading-relaxed">
                        Select an industry below to see how our engine transforms standard resume filler into undeniable, metric-driven proof of value.
                    </p>
                </div>

                {/* Category Selector Buttons */}
                <div className="flex flex-wrap justify-center gap-3 md:gap-5 mb-12 md:mb-16 relative z-20">
                    {scenarios.map((scenario, index) => (
                        <button
                            key={scenario.id}
                            onClick={() => setActiveScenario(index)}
                            className={`px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-xl font-bold transition-all duration-300 ${activeScenario === index
                                ? 'bg-slate-900 text-white shadow-xl scale-105 border-transparent'
                                : 'bg-white/80 backdrop-blur-sm text-slate-600 border border-slate-200 shadow-sm hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200'
                                }`}
                        >
                            {scenario.category}
                        </button>
                    ))}
                </div>

                {/* Massive Split Display Container */}
                <div className="w-full relative animate-in fade-in zoom-in-95 duration-500" key={activeScenario}>

                    <div className="flex flex-col lg:flex-row gap-6 md:gap-10 items-stretch">

                        {/* The Before Panel */}
                        <div className="w-full lg:w-1/2 bg-white/50 backdrop-blur-md rounded-[2rem] p-8 md:p-12 border border-slate-200/80 flex flex-col shadow-sm">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 rounded-full bg-slate-200/80 flex items-center justify-center">
                                    <span className="text-slate-500 font-bold text-xl">X</span>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800">The Raw Draft</h3>
                            </div>

                            <div className="flex-grow flex items-center">
                                <p className="text-xl md:text-3xl text-slate-600 font-medium leading-relaxed md:leading-snug">
                                    &quot;{scenarios[activeScenario].beforeText} &quot;
                                </p>
                            </div>
                        </div>

                        {/* The After Panel (Highly Emphasized) */}
                        <div className="w-full lg:w-1/2 bg-white rounded-[2rem] p-8 md:p-12 border-2 border-orange-300 shadow-[0_20px_60px_-15px_rgba(234,88,12,0.2)] flex flex-col relative overflow-hidden group">

                            {/* Subtle ambient glow inside the card */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl pointer-events-none transition-all duration-700 group-hover:bg-orange-400/20" />

                            <div className="flex items-center gap-3 mb-8 relative z-10">
                                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-orange-600">
                                        <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">Gemini Optimized</h3>
                            </div>

                            <div className="flex-grow flex items-center relative z-10">
                                <p className="text-xl md:text-3xl text-slate-900 font-bold leading-relaxed md:leading-snug">
                                    &quot;{scenarios[activeScenario].afterText}&quot;
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* AI Logic Explanation Banner */}
                    <div className="mt-6 md:mt-10 bg-white/70 backdrop-blur-xl border border-orange-200/80 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 shadow-sm">
                        <div className="bg-gradient-to-r from-orange-100 to-orange-50 text-orange-700 border border-orange-200 px-4 py-2 rounded-xl font-bold text-lg whitespace-nowrap shadow-sm">
                            System Logic
                        </div>
                        <p className="text-lg md:text-xl text-slate-800 font-medium">
                            {scenarios[activeScenario].logic}
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TransformationPreview;