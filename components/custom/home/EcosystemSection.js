"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image'; // For GIFs/Images
import { PiBriefcaseBold, PiChatCircleDotsBold, PiCheckCircleFill, PiExamBold, PiUsersThreeBold } from 'react-icons/pi';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import careerGIF from "../../../public/animations/ecosystem/career_mentorship_ecosystem.gif"
import timedTestingGIF from "../../../public/animations/ecosystem/Timed_Testing_Exam_Preparation.gif"
import precisionTalentGIF from "../../../public/animations/ecosystem/Precision_Talent_Matching.gif"
import communityDrivenGIF from "../../../public/animations/ecosystem/Community_Driven_Learning.gif"

const ecosystemData = [
    {
        id: 'mentorship',
        title: 'Career Mentorship Programs',
        purpose: 'To provide individualized career guidance to professionals at all stages, from early-career aspirants to mid-level pivots and senior risk experts.',
        details: ['1:1 mentorship with industry-certified experts (CFA, FRM, CQF)', 'Personalized career planning aligned with industry demand', 'Interview Guidance, Resume Deep Dives and Behavioral Prep'],
        gifUrl: careerGIF,
        icon: <PiUsersThreeBold />
    },
    {
        id: 'testing',
        title: 'Timed Testing & Exam Preparation',
        purpose: 'To prepare candidates rigorously for globally recognized certifications that elevate professional credibility.',
        details: ['Simulation-based exam prep for FRM, SCR, and RAI', 'Time-bound, adaptive quizzes and mock assessments', 'Progress dashboards and topic-wise analytics'],
        gifUrl: timedTestingGIF,
        icon: <PiExamBold />
    },
    {
        id: 'talent',
        title: 'Precision Talent Matching',
        purpose: 'To connect companies with candidates who are not only skilled, but also aligned with their culture, mission, and growth vision.',
        details: ['Proprietary skills-to-role matching engine', 'Personality and values mapping for culture fit', 'Real-time pipeline generation for urgent hiring needs', 'Pre-vetted candidate pools with certification and test scores'],
        gifUrl: precisionTalentGIF,
        icon: <PiBriefcaseBold />
    },
    {
        id: 'community',
        title: 'Community-Driven Learning & Collaboration',
        purpose: 'To foster peer-to-peer connection, knowledge sharing, and mutual upliftment in a global network.',
        details: ['A thriving network of 20,000+ professionals across continents', 'Thematic knowledge forums, fireside chats, and webinars', 'A sense of belonging and identity within the risk discipline'],
        gifUrl: communityDrivenGIF,
        icon: <PiChatCircleDotsBold />
    }
];

const TAB_DURATION = 5000;

const EcosystemSection = () => {
    const sectionRef = useRef(null);
    const [activeTabId, setActiveTabId] = useState(ecosystemData[0].id);
    const [progress, setProgress] = useState(0);
    const timerRef = useRef(null);
    const progressIntervalRef = useRef(null);

    useGSAP(() => {
        gsap.from(sectionRef.current.querySelector('.section-header-ecosystem'), {
            opacity: 0, y: -30, duration: 0.6,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.section-header-ecosystem'),
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
        gsap.from(sectionRef.current.querySelector('.ecosystem-content-area'), {
            opacity: 0, y: 50, duration: 0.7, delay: 0.3,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.ecosystem-content-area'),
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    }, { scope: sectionRef });


    useEffect(() => {
        const switchTab = () => {
            setActiveTabId(currentId => {
                const currentIndex = ecosystemData.findIndex(item => item.id === currentId);
                const nextIndex = (currentIndex + 1) % ecosystemData.length;
                return ecosystemData[nextIndex].id;
            });
        };

        clearInterval(timerRef.current);
        clearInterval(progressIntervalRef.current);
        setProgress(0);

        const startTime = Date.now();
        progressIntervalRef.current = setInterval(() => {
            const elapsedTime = Date.now() - startTime;
            const currentProgress = Math.min(100, (elapsedTime / TAB_DURATION) * 100);
            setProgress(currentProgress);
        }, 50);

        timerRef.current = setTimeout(switchTab, TAB_DURATION);

        return () => {
            clearTimeout(timerRef.current);
            clearInterval(progressIntervalRef.current);
        };
    }, [activeTabId]);

    const handleTabClick = (tabId) => {
        setActiveTabId(tabId);
    };

    const activeItem = ecosystemData.find(item => item.id === activeTabId) || ecosystemData[0];

    return (
        <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-full">
            <div className="container mx-auto">
                <div className="section-header-ecosystem mb-10 md:mb-16 text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                        Our Ecosystem Approach
                    </h2>
                    <p className="mt-4 text-base lg:text-lg text-gray-600">
                        A holistic framework designed to empower your journey in Finance and Risk Management.
                    </p>
                </div>
                <div className="ecosystem-main-content-wrapper max-w-6xl mx-auto bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-xl border border-gray-200">
                    {/* <div className="md:hidden mb-6">
                        <div className="relative w-full aspect-square rounded-lg overflow-hidden shadow-lg border border-gray-200">
                            <Image
                                key={`${activeItem.id}-mobile`}
                                src={activeItem.gifUrl}
                                alt={`${activeItem.title} GIF`}
                                layout="fill"
                                objectFit="cover"
                                className="animate-fadeIn"
                                unoptimized={true}
                            />
                        </div>
                    </div> */}

                    <div className="flex md:flex-row flex-col gap-6 md:gap-8 lg:gap-12 items-start">
                        <div className="md:col-span-3 space-y-3 justify-center h-[100%] items-center">
                            {ecosystemData.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleTabClick(item.id)}
                                    className={`w-full text-left p-3.5 rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00906D]
                                                ${activeTabId === item.id ? 'bg-[#00906D] text-white shadow-lg transform md:scale-105 md:py-[40px]' : 'bg-gray-100 hover:bg-gray-200/70 text-gray-700 hover:shadow-sm'}`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {item.icon && <span className={activeTabId === item.id ? 'text-white/80' : 'text-[#00906D]'}>{item.icon}</span>}
                                            <h4 className={`text-sm font-semibold ${activeTabId === item.id ? 'text-base' : ''}`}>{item.title}</h4>
                                        </div>
                                    </div>

                                    {/* Progress bar for active tab */}
                                    {activeTabId === item.id && (
                                        <div className="mt-2 h-1 w-full bg-white/25 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-white transition-all duration-100 ease-linear"
                                                style={{ width: `${progress}%` }}
                                            ></div>
                                        </div>
                                    )}

                                    {/* Content for active tab (Desktop Left Column) */}
                                    {activeTabId === item.id && (
                                        <div className="hidden md:block mt-3 pt-3 border-t border-white/20">
                                            <p className="text-xs text-white/90 mb-2 leading-relaxed">
                                                {item.purpose}
                                            </p>
                                            <ul className="space-y-1">
                                                {item.details.map((detail, index) => (
                                                    <li key={index} className="flex items-start gap-1.5 text-xs text-white/90">
                                                        <PiCheckCircleFill className="w-3.5 h-3.5 text-white/70 flex-shrink-0 mt-0.5" />
                                                        <span>{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="">
                            {/* <div className="hidden md:block relative w-full aspect-square rounded-lg overflow-hidden shadow-lg border border-gray-200">
                                <Image
                                    key={`${activeItem.id}-desktop`}
                                    src={activeItem.gifUrl}
                                    alt={`${activeItem.title} GIF`}
                                    layout="fill"
                                    objectFit="cover"
                                    className="animate-fadeIn"
                                    unoptimized={true}
                                />
                            </div> */}

                            {/* Content for Mobile (shown below tabs) */}
                            <div className="md:hidden mt-4">
                                <h3 className="text-lg font-bold text-gray-800 mb-1">
                                    {activeItem.title}
                                </h3>
                                <p className="text-xs text-gray-500 mb-3 leading-relaxed">
                                    {activeItem.purpose}
                                </p>
                                <ul className="space-y-1.5">
                                    {activeItem.details.map((detail, index) => (
                                        <li key={index} className="flex items-start gap-2 text-xs text-gray-600">
                                            <PiCheckCircleFill className="w-3.5 h-3.5 text-[#00906D] flex-shrink-0 mt-0.5" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0.3; }
                    to { opacity: 1; }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-in-out forwards;
                }
            `}</style>
        </section>
    );
};

export default EcosystemSection;
