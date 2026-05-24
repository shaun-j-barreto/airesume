"use client";

import React, { useState } from 'react';

const faqs = [
    {
        id: "01",
        question: "What exactly does 'ATS Optimized' mean?",
        answer: "Applicant Tracking Systems (ATS) like Workday, Greenhouse, and Lever use strict parsing algorithms to filter candidates before a human ever sees them. Our engine structures your data, injects missing high-priority keywords from your target Job Description, and removes formatting that causes parsing failures, ensuring you bypass the bot."
    },
    {
        id: "02",
        question: "Is my personal resume data kept private?",
        answer: "Absolutely. We operate on a strict Zero Data Retention policy. Your PDF or DOCX is processed entirely in-memory to generate the analysis and is immediately discarded. We do not store your PII (Personally Identifiable Information), and we do not use your resume to train public AI models."
    },
    {
        id: "03",
        question: "How does the Gemini AI scoring system work?",
        answer: "The engine doesn't just look for keywords. It evaluates the semantic strength of your document. It checks for quantifiable metrics, penalizes passive voice, analyzes readability density, and compares your technical stack against current industry baselines to calculate a deterministic score out of 100."
    },
    {
        id: "04",
        question: "What file formats does the analyzer support?",
        answer: "Currently, we support standard PDF (.pdf) and Word Document (.docx) formats. We strongly recommend uploading a PDF, as it locks your formatting in place and represents exactly what a recruiter will see on their screen."
    },
    {
        id: "05",
        question: "Will this tool rewrite my entire resume for me?",
        answer: "No, Shortlist acts as a strategic co-pilot, not an autopilot. While it provides exact, line-by-line optimization directives and shows you how to rewrite weak bullet points, we believe preserving your authentic voice and actual career trajectory is crucial for the interview stage."
    }
];

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number): void => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="relative w-full py-24 md:py-32 bg-[#fffaf5]">

            {/* Background Elements - Isolated to prevent breaking sticky positioning */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-orange-300/15 blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] rounded-full bg-orange-400/10 blur-[150px]" />
            </div>

            <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

                    {/* Left Column: Sticky Header & Support Card */}
                    <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col gap-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-orange-700 text-sm font-semibold tracking-wide mb-6">
                                System Parameters
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
                                Frequently <br className="hidden lg:block" /> Asked <br className="hidden lg:block" />
                                <span className="bg-gradient-to-r from-[#ff7f3b] to-[#ea580c] bg-clip-text text-transparent">Questions.</span>
                            </h2>
                            <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-md">
                                Detailed breakdowns of our parsing logic, data security protocols, and operational parameters.
                            </p>
                        </div>

                        {/* Floating Support Ticket Card */}
                        <div className="bg-white/80 backdrop-blur-xl border border-orange-100 rounded-[2rem] p-8 shadow-sm max-w-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-bl-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-110" />
                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6 border border-orange-200/50 shadow-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-orange-600">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                    </svg>
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Still need clarity?</h4>
                                <p className="text-slate-600 font-medium text-sm mb-6">
                                    Our engineering team is available to explain our ATS optimization matrix in detail.
                                </p>
                                <button className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
                                    Contact Support
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Accordion List */}
                    <div className="lg:col-span-7 flex flex-col gap-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <div
                                    key={faq.id}
                                    className={`group relative transition-all duration-500 rounded-[1.5rem] bg-white overflow-hidden
                    ${isOpen
                                            ? 'border-2 border-orange-400 shadow-[0_20px_40px_-15px_rgba(234,88,12,0.15)]'
                                            : 'border border-slate-200/80 shadow-sm hover:border-orange-300 hover:shadow-md'
                                        }
                  `}
                                >
                                    <button
                                        onClick={() => toggleFAQ(index)}
                                        className="w-full text-left px-6 py-6 md:px-8 md:py-8 flex items-start gap-4 focus:outline-none"
                                        aria-expanded={isOpen}
                                    >
                                        {/* Index Number */}
                                        <span className={`font-mono text-sm font-bold pt-1 transition-colors duration-300 ${isOpen ? 'text-orange-500' : 'text-slate-400'}`}>
                                            {faq.id}
                                        </span>

                                        {/* Question Text */}
                                        <h3 className={`flex-grow text-xl md:text-2xl font-bold pr-4 leading-snug transition-colors duration-300 ${isOpen ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'}`}>
                                            {faq.question}
                                        </h3>

                                        {/* Animated Plus/Minus Icon */}
                                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border ${isOpen
                                            ? 'bg-orange-500 border-orange-500 text-white rotate-180'
                                            : 'bg-slate-50 border-slate-200 text-slate-500 group-hover:border-orange-300 group-hover:text-orange-500'
                                            }`}
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={2}
                                                stroke="currentColor"
                                                className="w-5 h-5"
                                            >
                                                {isOpen ? (
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /> // Minus
                                                ) : (
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /> // Plus
                                                )}
                                            </svg>
                                        </div>
                                    </button>

                                    {/* Answer Content with Smooth Grid Transition */}
                                    <div
                                        className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="pl-14 md:pl-16 pr-6 md:pr-12 pb-8 pt-0">
                                                <div className="w-full h-px bg-slate-100 mb-6" /> {/* Inner divider line */}
                                                <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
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

export default FAQSection;