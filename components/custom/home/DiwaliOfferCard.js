"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowRight, PiSparkle } from 'react-icons/pi';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DiwaliOfferCard = () => {
    const sectionRef = useRef(null);

    // GSAP Animations
    useGSAP(() => {
        const card = sectionRef.current?.querySelector('.diwali-card');
        if (card) {
            gsap.from(card, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        }

        // Animate diyas
        const diyas = sectionRef.current?.querySelectorAll('.diya-animate');
        if (diyas?.length > 0) {
            gsap.from(diyas, {
                opacity: 0,
                scale: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        }
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-full">
            <div className="container mx-auto">
                <Link href="/risk-management-quant-finance-upskill" legacyBehavior>
                    <a className="block">
                        <div className="diwali-card relative w-full flex flex-col md:flex-row items-stretch rounded-2xl shadow-2xl overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-[0_20px_60px_rgba(255,153,0,0.4)] border-4 ">

                            {/* Festive Background Pattern */}
                            <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-sky-200 to-sky-300 opacity-95"></div>

                            {/* Animated Sparkles Background */}
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                <PiSparkle className="absolute top-[10%] left-[15%] w-6 h-6 text-yellow-200 animate-pulse opacity-70" />
                                <PiSparkle className="absolute top-[25%] right-[20%] w-5 h-5 text-yellow-300 animate-pulse opacity-60" style={{ animationDelay: '0.5s' }} />
                                <PiSparkle className="absolute bottom-[30%] left-[25%] w-4 h-4 text-yellow-200 animate-pulse opacity-80" style={{ animationDelay: '1s' }} />
                                <PiSparkle className="absolute top-[60%] right-[15%] w-5 h-5 text-yellow-300 animate-pulse opacity-70" style={{ animationDelay: '1.5s' }} />
                                <PiSparkle className="absolute bottom-[15%] left-[40%] w-6 h-6 text-yellow-200 animate-pulse opacity-60" style={{ animationDelay: '2s' }} />
                            </div>

                            {/* Diya Decorations */}
                            {/*<div className="absolute top-0 left-0 right-0 flex justify-around px-4 py-3 pointer-events-none z-10">
                                <span className="diya-animate text-4xl">🪔</span>
                                <span className="diya-animate text-4xl hidden sm:inline">✨</span>
                                <span className="diya-animate text-4xl">🪔</span>
                                <span className="diya-animate text-4xl hidden sm:inline">✨</span>
                                <span className="diya-animate text-4xl">🪔</span>
                            </div>*/}

                            {/* Bottom Diya Decorations */}
                            {/*<div className="absolute bottom-0 left-0 right-0 flex justify-around px-4 py-3 pointer-events-none z-10">
                                <span className="diya-animate text-3xl hidden sm:inline">✨</span>
                                <span className="diya-animate text-3xl">🪔</span>
                                <span className="diya-animate text-3xl hidden md:inline">✨</span>
                                <span className="diya-animate text-3xl">🪔</span>
                                <span className="diya-animate text-3xl hidden sm:inline">✨</span>
                            </div>*/}

                            {/* Content Area */}
                            <div className="relative flex-1 p-8 lg:p-12 flex flex-col justify-center z-20 md:w-[75%] pt-16 md:pt-8 pb-16 md:pb-8">
                                {/* Title */}
                                <h3 className="text-3xl lg:text-4xl font-bold mb-3 text-black drop-shadow-lg  transition-colors">
                                    Start 2026 With Clarity and Intent - FLAT 10% OFF 
                                </h3>

                                {/* Subtitle */}
                                <p className="text-sm font-bold text-black uppercase tracking-wider mb-4 drop-shadow-md">
                                    LAST CHANCE TO AVAIL LIFETIME ACCESS ON OUR PREMIUM UPSKILLING PROGRAMS
                                </p>

                                {/* Description */}
                                <p className="text-base text-black mb-5 leading-relaxed drop-shadow-md">
                                    Celebrate New Year 2026 with our special offer. Get 10% OFF on comprehensive programs covering Credit Risk Modeling (Excel & Python), Market Risk Modeling (Excel & Python), Deep Quant Finance (DQF) (Excel & Python), Treasury Risk Modeling (ICAAP/ILAAP/IRRBB), Risk & AI Prep Program, SCR Prep Program. Learners in 1-year programs can avail FLAT 15% OFF on lifetime extensions before it is discontinued

<br/><br/><span>📅 Offer Valid</span><br/>
<span>23 December 2025 – 5 January 2026 only!</span>
                                </p>

                                {/* Sub Description - Validity */}
                                

                                {/* CTA Button */}
                                <div className="mt-auto">
                                    <span className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-orange-600 text-lg font-bold transition-all hover:bg-yellow-50 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-xl group-hover:shadow-2xl">
                                        <span>Explore New Year Offers</span>
                                        <PiArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                                    </span>
                                </div>
                            </div>

                            {/* Image Area */}
                            <div className="relative w-full min-h-[20rem] md:min-h-[24rem] md:w-[25%] md:max-h-full max-h-[300px] z-20">
                                <Image
                                    src={getImageWithCacheBuster(require("../../../public/homepage/adBanner/main_page_offer_banner.jpeg"))}
                                    alt="Diwali Offer - Light Up Your Career"
                                    fill
                                    style={{ objectFit: 'contain' }}
                                    className="p-4"
                                    priority={true}
                                    unoptimized={true}
                                />
                                {/* Festive Glow Effect */}
                                <div className="absolute inset-0 pointer-events-none bg-gradient-to-l from-amber-600/20 via-transparent to-transparent"></div>
                            </div>

                            {/* Rangoli Pattern Corners */}
                            {/*<div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-yellow-300 rounded-tl-2xl pointer-events-none"></div>
                            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-yellow-300 rounded-br-2xl pointer-events-none"></div>*/}
                        </div>
                    </a>
                </Link>
            </div>
        </section>
    );
};

export default DiwaliOfferCard;
