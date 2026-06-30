"use client";

import React, { useCallback, useRef, useState } from 'react';
import { PiArrowLeft, PiArrowRight, PiSparkle } from 'react-icons/pi'; // Added arrows


import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);


import kp1 from "../../../public/homepage/kp/kp1.jpeg"
import kp2 from "../../../public/homepage/kp/kp2.jpeg"
import kp3 from "../../../public/homepage/kp/kp3.jpeg"
import kp4 from "../../../public/homepage/kp/kp4.jpeg"
import KnowledgePointCard from '../base/card/home/KnowledgePointCard';
import KnowledgePointModal from '../base/modal/home/knowledgePointModal';

const knowledgePointsData = [
    {
        id: 'kp1',
        title: 'Machine Learning in Credit Risk & Default Prediction',
        summary: "This latest research benchmarks six models namely LDA, logistic regression (LR), SVM, XGBoost, random forests, and DNN for predicting credit card defaults using data from 30,000 Taiwanese users. DNN achieved the highest accuracy (81.8%) and AUC (77%), outperforming all models. While traditional models like LR and LDA showed high specificity and interpretability, they struggled with correctly identifying defaults. Key predictors included bill sum, payment history, and credit limit.",
        linkedInUrl: 'https://shorturl.at/dPNVI',
        imageUrl: kp1
    },
    {
        id: 'kp2',
        title: 'Monetary Regimes and Market Risk: Enhanced HJM Model',
        summary: 'Monetary policy significantly influences market risk, especially through its effects on interest rate derivatives. This study delves into the intricacies of how changes in policy regimes, like tightening or loosening cycles, impact the valuation of derivatives through shifts in volatility. Utilizing an improved HJM model, the authors present a solid framework for understanding these dynamics, highlighting volatility as the primary factor driving pricing changes.',
        linkedInUrl: 'https://shorturl.at/I3nLY',
        imageUrl: kp2
    },
    {
        id: 'kp3',
        title: 'Credit Deterioration: SICR Framework for Proactive Risk Management',
        summary: 'New Month Knowledge share! The study finds that IFRS 9 credit risk assessment improves with a three-parameter SICR framework, refining how banks detect significant increases in credit risk (SICR). The authors introduce a dynamic classification model using delinquency thresholds, stickiness analysis, and outcome periods, enhancing early warning, loan classification, and regulatory compliance. Validated on South African mortgage data, the approach improves SICR-event detection, risk provisioning, and credit loss estimation through predictive modeling.',
        linkedInUrl: 'https://shorturl.at/1KE2x',
        imageUrl: kp3
    },
    {
        id: 'kp4',
        title: "How ECB's QE Reshaped the Euro Area Bond Market: Key Insights for Risk Managers",
        summary: 'Week ending reading! ECB’s Quantitative Easing (QE) has significantly reshaped the euro area bond market, influencing investor behavior and market stability. This research highlights how insurance companies, pension funds, and foreign official investors acted as preferred habitat investors, holding onto bonds despite rising prices, while non-euro area private investors and banks were the primary sellers. The study highlights that balance sheet reduction requires a measured pace to prevent market disruptions, ensuring sufficient investor absorption of bond supply. Essential reading for understanding investor behavior and bond market dynamics under ECB’s QE.',
        linkedInUrl: 'https://shorturl.at/oBp84',
        imageUrl: kp4
    },
];


const KnowledgePointSection = () => {
    const sectionRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const scrollPrevRef = useRef(null);
    const scrollNextRef = useRef(null);

    useGSAP(() => {
        gsap.from(sectionRef.current.querySelectorAll('.section-header > *'), {
            opacity: 0, y: 30, duration: 0.6, stagger: 0.2,
            scrollTrigger: { trigger: sectionRef.current.querySelector('.section-header'), start: 'top 85%', toggleActions: 'play none none none' }
        });
        gsap.from(sectionRef.current.querySelector('.scroll-container-wrapper'), {
            opacity: 0, y: 50, duration: 0.8,
            scrollTrigger: { trigger: sectionRef.current.querySelector('.scroll-container-wrapper'), start: 'top 85%', toggleActions: 'play none none none' }
        });
    }, { scope: sectionRef });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPoint, setSelectedPoint] = useState(null);

    const handleScroll = (direction) => {
        const container = scrollContainerRef.current;
        if (container) {
            const cardWidth = container.querySelector('.knowledge-point-card-wrapper')?.offsetWidth || 300; // Estimate width
            const gap = parseInt(window.getComputedStyle(container).gap || '16', 10);
            const scrollAmount = (cardWidth + gap) * 1.5; // Scroll ~1.5 cards
            container.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const openModal = useCallback((point) => {
        if (!point) return;
        setSelectedPoint(point);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    }, []);

    const closeModal = useCallback(() => {
        setIsModalOpen(false);
        setSelectedPoint(null);
        document.body.style.overflow = '';
    }, []);

    return (
        // Section background - using white now based on recent components
        <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-full">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="section-header mb-10 text-center max-w-3xl mx-auto">
                    <span className="inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        <PiSparkle /> Risk Inn Insights
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 leading-tight">
                        Discover Cutting Edge Peer Reviewed Research
                    </h2>
                    <p className="text-base lg:text-lg text-gray-600">
                        Read latest research and engage in brainstorming
                    </p>
                </div>

                {/* Scrollable Container Wrapper (for relative positioning of arrows) */}
                <div className="relative scroll-container-wrapper">

                    {/* Navigation Buttons */}
                    <button
                        ref={scrollPrevRef}
                        onClick={() => handleScroll('left')}
                        // Buttons always present, but might be visually disabled by browser if no scroll possible
                        className="absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2 rounded-full bg-white/80 border border-gray-300/50 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -ml-2 lg:-ml-4"
                        aria-label="Scroll left"
                    >
                        <PiArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                        ref={scrollNextRef}
                        onClick={() => handleScroll('right')}
                        className="absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2 rounded-full bg-white/80 border border-gray-300/50 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -mr-2 lg:-mr-4"
                        aria-label="Scroll right"
                    >
                        <PiArrowRight className="w-5 h-5" />
                    </button>

                    {/* Scrollable Div using Flexbox */}
                    <div
                        ref={scrollContainerRef}
                        // Setup for horizontal scrolling on all screen sizes
                        className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide pl-2 pr-2 snap-x snap-mandatory"
                    >
                        {knowledgePointsData.map((point) => (
                            // Card wrapper: Set width and prevent shrinking
                            <div
                                key={point.id}
                                className="knowledge-point-card-wrapper flex-shrink-0 w-72 sm:w-80 md:w-96 snap-start" // Adjust width as needed
                            >
                                <div className="h-full">
                                    <KnowledgePointCard point={point} onOpenModal={openModal} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {isModalOpen && selectedPoint && (
                <KnowledgePointModal
                    point={selectedPoint}
                    onClose={closeModal}
                />
            )}

            <style jsx global>{`
                .scrollbar-hide::-webkit-scrollbar { display: none; }
                .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </section>
    );
};

export default KnowledgePointSection;