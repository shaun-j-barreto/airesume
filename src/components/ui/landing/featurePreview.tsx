"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const features = [
    {
        id: 1,
        tag: "Phase 1: Evaluation",
        title: "Algorithmic Scoring & Executive Summary",
        description: "Go beyond basic keyword matching. Our engine instantly evaluates your resume against thousands of successful industry profiles, calculating a deterministic ATS compatibility score. We accompany this with a crisp, executive-level summary that highlights your immediate baseline impact, identifies critical formatting errors, and sets the stage for targeted improvements.",
        imageSrc: '/images/score.png',
        altText: 'Resume score and summary explanation',
    },
    {
        id: 2,
        tag: "Phase 2: Visualization",
        title: "Granular Skill Mapping & Topography",
        description: "Stop guessing how recruiters perceive your expertise. We visually deconstruct your core competencies into intuitive bar charts and category-based pie graphs, mapping both your technical arsenal and soft skills. This data-driven visualization instantly reveals your dominant attributes and exposes hidden gaps in your profile compared to current market demands.",
        imageSrc: '/images/graphs.png',
        altText: 'Bar graphs and pie charts showing skill distribution',
    },
    {
        id: 3,
        tag: "Phase 3: Optimization",
        title: "Strategic Roadmapping & Actionable Insights",
        description: "Receive a surgical breakdown of your document. We isolate your core strengths, pinpoint glaring weaknesses, and provide highly specific, line-by-line optimization directives. Learn how to transform passive task descriptions into quantifiable, metrics-driven achievements tailored explicitly to bypass modern Applicant Tracking Systems and secure interviews.",
        imageSrc: '/images/insights.png',
        altText: 'Detailed breakdown of resume strengths and weaknesses',
    }
];

const FeaturePreview = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // Auto-advance carousel
    useEffect(() => {
        if (isHovered) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev === features.length - 1 ? 0 : prev + 1));
        }, 6000);
        return () => clearInterval(timer);
    }, [isHovered]);

    const nextSlide = () => setCurrentIndex((prev) => (prev === features.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1));

    return (
        <section className="relative w-full py-28 md:py-40 overflow-hidden bg-gradient-to-b from-[#fffaf5] via-[#fff2e8] to-[#ffead6]">

            {/* Ambient Background Elements for Modern Depth */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-[20%] -right-[10%] w-[700px] h-[700px] rounded-full bg-orange-300/20 blur-[120px] mix-blend-multiply" />
                <div className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-orange-400/15 blur-[100px] mix-blend-multiply" />
                {/* Subtle Grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#fb923c10_1px,transparent_1px),linear-gradient(to_bottom,#fb923c10_1px,transparent_1px)] bg-[size:4rem_4rem]" />
            </div>

            <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">

                {/* Expanded Section Heading */}
                <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-orange-700 text-sm font-semibold tracking-wide mb-6 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                        System Architecture
                    </div>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                        Uncover the <span className="bg-gradient-to-r from-[#ff7f3b] to-[#ea580c] bg-clip-text text-transparent">DNA</span> of Your Resume
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
                        We do not just skim your resume; our AI dismantles it section by section. Explore comprehensive metrics, actionable insights, and industry-calibrated scoring designed to transform your application into an undeniable pitch.
                    </p>
                </div>

                {/* Enlarged, Glassmorphic Carousel Container */}
                <div
                    className="relative w-full bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white/50 shadow-[0_20px_60px_-15px_rgba(234,88,12,0.15)] overflow-hidden h-[850px] md:h-[650px] ring-1 ring-orange-100"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Slides */}
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`absolute inset-0 w-full h-full flex flex-col md:flex-row transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${index === currentIndex
                                ? 'opacity-100 translate-y-0 z-10'
                                : 'opacity-0 translate-y-8 z-0 pointer-events-none'
                                }`}
                        >
                            {/* Image Side (Left) - Takes up more space now */}
                            <div className="relative w-full h-[45%] md:w-[55%] md:h-full bg-gradient-to-br from-orange-50/50 to-orange-100/30 p-8 md:p-16 border-b md:border-b-0 md:border-r border-orange-200/50 flex items-center justify-center group">
                                <div className="absolute inset-0 bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="relative w-full h-full transform transition-transform duration-700 group-hover:scale-[1.02]">
                                    <Image
                                        src={feature.imageSrc}
                                        alt={feature.altText}
                                        fill
                                        className="object-contain drop-shadow-2xl"
                                        sizes="(max-width: 768px) 100vw, 55vw"
                                        priority={index === 0}
                                    />
                                </div>
                            </div>

                            {/* Text Side (Right) */}
                            <div className="w-full h-[55%] md:w-[45%] md:h-full p-8 md:p-16 flex flex-col justify-center bg-white/40">
                                <div className="inline-block px-4 py-1.5 mb-6 text-xs md:text-sm font-bold tracking-widest text-orange-600 uppercase bg-orange-100/50 rounded-lg border border-orange-200/50 w-fit">
                                    {feature.tag}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 leading-loose text-base md:text-lg">
                                    {feature.description}
                                </p>

                                {/* Progress/Indicator bar specific to the slide */}
                                <div className="mt-10 flex items-center gap-4">
                                    <div className="h-1 flex-grow bg-orange-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full transition-all duration-[6000ms] ease-linear"
                                            style={{ width: index === currentIndex && !isHovered ? '100%' : '0%' }}
                                        />
                                    </div>
                                    <span className="text-sm font-semibold text-orange-500 tabular-nums">
                                        0{index + 1} / 0{features.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Navigation Controls - Restyled for modern UI */}
                    <div className="absolute top-6 right-6 md:bottom-10 md:top-auto md:right-10 z-20 flex gap-3">
                        <button
                            onClick={prevSlide}
                            className="p-3 md:p-4 rounded-2xl bg-white/80 border border-orange-200 text-slate-700 shadow-sm hover:bg-orange-50 hover:text-orange-600 hover:scale-105 transition-all backdrop-blur-md"
                            aria-label="Previous slide"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="p-3 md:p-4 rounded-2xl bg-white/80 border border-orange-200 text-slate-700 shadow-sm hover:bg-orange-50 hover:text-orange-600 hover:scale-105 transition-all backdrop-blur-md"
                            aria-label="Next slide"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FeaturePreview;