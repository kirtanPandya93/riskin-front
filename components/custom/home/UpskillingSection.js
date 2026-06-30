"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PiSparkle } from 'react-icons/pi';
import UpskillingCard from '../base/card/home/UpskillingCard';
import UpskillingDetailModal from '../base/modal/home/UpskillingDetailModal';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import upskillingImage1 from "../../../public/homepage/upskilling/upskilling1.jpeg";
import upskillingImage2 from "../../../public/homepage/upskilling/upskilling2.jpeg";
import upskillingImage3 from "../../../public/homepage/upskilling/upskilling3.jpeg";
import upskillingImage4 from "../../../public/homepage/upskilling/upskilling4.jpeg";
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards';

const upskillingData = [
    {
        id: 'market-risk',
        title: 'Market Risk Modeling Certificate (Excel and Python)',
        imageUrl: upskillingImage2,
        shortDescription: 'Join this upskilling program to gain practical expertise in market risk management using Excel and Python. In this immersive course, you’ll learn the fundamentals of market risk, understand regulatory... ',
        fullDescription: 'Join this upskilling program to gain practical expertise in market risk management using Excel and Python. In this immersive course, you’ll learn the fundamentals of market risk, understand regulatory frameworks like FRTB, and build hands-on models for sensitivity analysis, risk charges, and Monte Carlo simulations. With over 140 hours of lectures, live workshops, and case studies, you’ll master real-world techniques for derivative pricing and risk calibration—equipping you with the skills to navigate both stable and volatile market conditions.',
        jotformUrl: '/courses-contact/market-risk-bootcamp-excel-python',
        tags: [ "Expert Crafted"],
        // discountEndingText: "Discount ends May 11th!"
    },
    {
        id: 'quant-finance',
        title: 'Deep Quant Finance (DQF) Certificate (Python & Excel)',
        imageUrl: upskillingImage3,
        shortDescription: 'This upskilling course provides an intensive overview of quantitative Finance tools essential for modern financial analytics.  Begin by mastering critical math concepts and Python basics, then progress into...',
        fullDescription: 'This upskilling course provides an intensive overview of quantitative Finance tools essential for modern financial analytics. Begin by mastering critical math concepts and Python basics, then progress into stochastic calculus, Markov models, and advanced derivative pricing methods. The curriculum covers portfolio optimization, factor models, active portfolio management, and statistical arbitrage, combined with practical projects. Designed for ambitious professionals, this program blends theory with real-life applications to help you confidently solve complex financial challenges.',
        jotformUrl: '/courses-contact/deep-quant-finance',
        tags: [ "Expert Crafted"],
        // discountEndingText: "Discount ends May 11th!"
    },
    {
        id: 'credit-risk',
        title: 'Credit Risk Modeling Certificate ( Excel and Python )',
        imageUrl: upskillingImage1,
        shortDescription: 'Join this award-winning upskilling bootcamp to enhance your expertise in credit risk management through Excel and Python. Covering key areas such as Basel Capital, IFRS 9, and stress testing, the course teaches you to...',
        fullDescription: 'Join this award-winning upskilling bootcamp to enhance your expertise in credit risk management through Excel and Python. Covering key areas such as Basel Capital, IFRS 9, and stress testing, the course teaches you to build, validate, and optimize scorecards and predictive models. Learn techniques for calculating PD, LGD, and EAD using hands-on exercises and case studies. With practical tools and downloadable templates, you’ll develop the skills needed for data-driven credit risk assessment and regulatory compliance, positioning yourself as a leader in the field.',
        jotformUrl: '/courses-contact/credit-risk-modelling-bootcamp',
        tags: [ "Expert Crafted", "Award Winning"],
        // discountEndingText: "Discount ends May 11th!"
    },
    {
        id: 'icaap-ilaap',
        title: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel',
        imageUrl: upskillingImage4,
        shortDescription: 'This intensive upskilling program equips you with advanced knowledge in bank capital planning and liquidity risk management. Explore regulatory frameworks from Basel’s Pillar 1 to ICAAP and ILAAP, and learn to model interest...',
        fullDescription: 'This intensive upskilling program equips you with advanced knowledge in bank capital planning and liquidity risk management. Explore regulatory frameworks from Basel’s Pillar 1 to ICAAP and ILAAP, and learn to model interest rate risk in the banking book (IRRBB) using Excel. Cover topics like stress testing, scenario analysis, and ALM, while developing skills in RWA computation and liquidity risk reporting. Practical demonstrations and hands-on projects help you prepare comprehensive capital reports and navigate complex regulatory landscapes with confidence.',
        jotformUrl: '/courses-contact/icaap-ilaap-irrbb-excel',
        tags: [ "Expert Crafted"],
        // discountEndingText: "Discount ends May 11th!"
    },
];


const UpskillingSection = () => {
    const sectionRef = useRef(null);
    const upskillingDataRef = useRef(upskillingData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProgram, setSelectedProgram] = useState(null);

    useGSAP(() => {
        gsap.from(sectionRef.current.querySelectorAll('.section-header > *'), {
            opacity: 0, y: 30, duration: 0.6, stagger: 0.2,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.section-header'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
        // Optional: Animate the InfiniteMovingCards container itself
        gsap.from(sectionRef.current.querySelector('.infinite-cards-container'), {
            opacity: 0, y: 50, duration: 0.8, delay: 0.2, // Add slight delay
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.infinite-cards-container'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    }, { scope: sectionRef });

    const openModal = useCallback((program) => {
        if (!program) return;
        setSelectedProgram(program);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    }, []); // Empty dependency array is fine here

    const closeModal = useCallback(() => {
        setIsModalOpen(false);
        setSelectedProgram(null);
        document.body.style.overflow = '';
    }, []);


    const handleCardRailClick = (event) => {
        const cardWrapper = event.target.closest('.upskilling-card-trigger');
        if (cardWrapper) {
            const programId = cardWrapper.getAttribute('data-program-id');
            if (programId) {
                const program = upskillingDataRef.current.find(p => p.id === programId);
                if (program) {
                    openModal(program);
                }
            }
        }
    };

    return (
        <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden w-full">
            <div className="container mx-auto">
                <div className="section-header mb-8 text-center max-w-2xl mx-auto">
                    <span className="inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        <PiSparkle /> Upskill Your Expertise
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                        Mastery Programs
                    </h2>
                    <p className="text-base text-gray-600">
                        Intensive Bootcamps and practical courses with certifications for career acceleration in Finance and Risk.
                    </p>
                </div>
                <div className="infinite-cards-container group" onClick={handleCardRailClick}>
                    <InfiniteMovingCards
                        items={upskillingDataRef.current.map((program) => (
                            <UpskillingCard
                                key={program.id}
                                program={program}
                            />
                        ))}
                        direction="left"
                        speed="super-fast"
                        pauseOnHover={true}
                        removeFade={true}
                    />
                </div>

            </div>

            {isModalOpen && selectedProgram && (
                <UpskillingDetailModal
                    program={selectedProgram}
                    onClose={closeModal}
                />
            )}

        </section>
    );
};

export default UpskillingSection;