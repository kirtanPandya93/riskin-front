"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import { PiQuotes, PiArrowLeft, PiArrowRight, PiLinkedinLogo } from 'react-icons/pi';
import PlaceholderImage from "../../../public/team/team_placeholder.jpg";
import Diweshimage from "../../../public/team/Divesh_risk_inn.jpeg";

const reviewsData = [
    {
        id: 'review1',
        shortQuote: "Understands the evolving challenges professionals face and provides precise, relevant support.",
        reviewText: "I've had the pleasure of interacting with Ripul Dutt and can confidently say he is a thorough professional who truly stands out in his approach. Ripul is quick to respond, works from the ground up, and ensures timely follow-ups on every query. What I appreciate most is his ability to share precise, relevant information while maintaining a humble and approachable demeanor. He understands the evolving challenges professionals face today, especially in navigating career development and course-related decisions. His proactive nature in sharing job opportunities, combined with his openness to feedback, makes him a valuable connection and a dependable resource. Anyone working with Ripul will appreciate his clarity, consistency, and commitment to supporting others. Highly recommended!",
        authorName: 'Farhat Nasim',
        authorTitle: 'Credit Risk Analyst',
        authorAvatar: PlaceholderImage,
        linkedinProfileUrl: 'https://www.linkedin.com/in/san-b-282384313/',
    },
    {
        id: 'review3',
        shortQuote: "Risk Inn's potential for knowledge sharing and synergy is immense!",
        reviewText: "Huge kudos to Ripul and his team for creating the revolutionary platform, RiskInn! This innovative platform is bridging gaps and connecting professionals across industries with risk management expertise, while also providing a unique space for those without a risk background to learn and grow. Risk Inn's potential for knowledge sharing and synergy is immense! I strongly encourage everyone to leverage this platform, share experiences, and tap into the collective expertise. Remember, no knowledge goes to waste – it will undoubtedly benefit you in countless ways, now and in the future! Once again, heartfelt thanks to Ripul and his team for crafting this groundbreaking platform. Your vision and dedication are truly appreciated!",
        authorName: 'Vishal Maru',
        authorTitle: 'Chartered Financial Analyst',
        authorAvatar: PlaceholderImage,
        linkedinProfileUrl: '/',
    },
    {
        id: 'review2',
        shortQuote: "Expert mentors and real-world application meaningfully shaped my approach to finance.",
        reviewText: "I've had the privilege of learning from the mentors of the IB certification  program, whose depth of expertise and clarity of thought have meaningfully shaped how I approach this field today. What truly sets this program apart is its emphasis on real-world application, strategic insight, and practicality, all of which are critical for anyone serious about advancing in finance. If you're exploring structured upskilling or a transition within the domain, feel free to reach out. I'd be happy to offer a few insights or help you decide if this path aligns with your goals.",
        authorName: '⁠Divesh Jethwa',
        authorTitle: 'Investment Banking Consultant',
        authorAvatar: Diweshimage,
        linkedinProfileUrl: 'https://www.linkedin.com/in/divesh-jethwa-frm-cfa-l1-05a541135/',
    },
];

const InspiringJourneysSection = () => {
    const swiperRef = useRef(null);

    return (
        <section className="py-16 lg:py-24 bg-gray-50 overflow-hidden w-full">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-10 md:mb-16 text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                        Inspiring Journeys
                    </h2>
                    <p className="mt-3 text-base lg:text-lg text-gray-600">
                        Hear from professionals who have transformed their careers with Risk Inn.
                    </p>
                </div>

                {/* Reviews Carousel */}
                <div className="relative max-w-3xl mx-auto group">
                    <Swiper
                        ref={swiperRef}
                        modules={[Navigation, Pagination, Autoplay, EffectFade]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation={{
                            nextEl: '.swiper-button-next-journeys',
                            prevEl: '.swiper-button-prev-journeys',
                        }}
                        pagination={{
                            el: '.swiper-pagination-journeys',
                            clickable: true,
                            bulletClass: 'swiper-pagination-bullet-journeys',
                            bulletActiveClass: 'swiper-pagination-bullet-active-journeys',
                        }}
                        autoplay={{
                            delay: 7000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={reviewsData.length > 1}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        className="h-full w-full rounded-xl"
                    >
                        {reviewsData.map((review) => (
                            <SwiperSlide key={review.id} className="p-1">
                                <div className="bg-white rounded-xl shadow-lg border border-gray-200/70 p-5 sm:p-6 md:p-10 flex flex-col items-center text-center relative overflow-hidden">
                                    {/* Decorative background quote */}
                                    <div className="absolute top-2 right-2 md:top-4 md:right-4 opacity-[0.04] pointer-events-none">
                                        <PiQuotes className="w-28 h-28 md:w-40 md:h-40 text-[#00906D]" />
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10 flex flex-col items-center w-full">
                                        <PiQuotes className="w-8 h-8 md:w-10 md:h-10 text-[#00906D]/25 mb-3" />

                                        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-3 leading-snug md:leading-tight max-w-lg">
                                            {review.shortQuote}
                                        </h3>

                                        {/* Full review text — no truncation */}
                                        <p className="text-sm text-gray-600 mb-6 leading-relaxed max-w-xl">
                                            {review.reviewText}
                                        </p>

                                        {/* Author info */}
                                        <div className="flex items-center mt-auto pt-4 border-t border-gray-100 w-full max-w-xs justify-center">
                                            {review.authorAvatar && (
                                                <div className="relative w-11 h-11 md:w-12 md:h-12 mr-3 flex-shrink-0">
                                                    <Image
                                                        src={review.authorAvatar}
                                                        alt={review.authorName}
                                                        fill
                                                        sizes="48px"
                                                        className="rounded-full border-2 border-[#00906D]/20 shadow-sm object-cover"
                                                        placeholder={typeof review.authorAvatar === 'string' ? undefined : "blur"}
                                                    />
                                                </div>
                                            )}
                                            <div className="text-left">
                                                <p className="font-semibold text-gray-900 text-sm md:text-base leading-tight">{review.authorName}</p>
                                                {review.linkedinProfileUrl ? (
                                                    <Link href={review.linkedinProfileUrl} legacyBehavior>
                                                        <a target="_blank" rel="noopener noreferrer" className="text-xs text-[#0077B5] hover:text-[#005f8f] hover:underline flex items-center gap-1 mt-0.5">
                                                            <PiLinkedinLogo weight="fill" /> {review.authorTitle || 'View Profile'}
                                                        </a>
                                                    </Link>
                                                ) : (
                                                    <p className="text-xs text-gray-500 mt-0.5">{review.authorTitle}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Navigation Buttons */}
                    {reviewsData.length > 1 && (
                        <>
                            <div className="swiper-button-prev-journeys absolute top-1/2 left-0 sm:-left-6 z-10 -translate-y-1/2 w-10 h-10 hidden sm:flex items-center justify-center bg-white/95 text-gray-700 rounded-full shadow-md border border-gray-200 hover:bg-gray-50 hover:border-[#00906D]/30 hover:text-[#00906D] transition-all opacity-0 group-hover:opacity-100 cursor-pointer">
                                <PiArrowLeft size={18} />
                            </div>
                            <div className="swiper-button-next-journeys absolute top-1/2 right-0 sm:-right-6 z-10 -translate-y-1/2 w-10 h-10 hidden sm:flex items-center justify-center bg-white/95 text-gray-700 rounded-full shadow-md border border-gray-200 hover:bg-gray-50 hover:border-[#00906D]/30 hover:text-[#00906D] transition-all opacity-0 group-hover:opacity-100 cursor-pointer">
                                <PiArrowRight size={18} />
                            </div>
                        </>
                    )}

                    {/* Custom Pagination Container */}
                    {reviewsData.length > 1 && (
                         <div className="swiper-pagination-journeys text-center mt-8 flex justify-center gap-2.5"></div>
                    )}
                </div>
            </div>
            {/* Custom Swiper Pagination Styles */}
            <style jsx global>{`
                .swiper-pagination-bullet-journeys {
                    width: 10px;
                    height: 10px;
                    background-color: #CBD5E1;
                    opacity: 0.7;
                    border-radius: 50%;
                    transition: background-color 0.3s, transform 0.3s, opacity 0.3s;
                    cursor: pointer;
                }
                .swiper-pagination-bullet-active-journeys {
                    background-color: #00906D;
                    transform: scale(1.2);
                    opacity: 1;
                }
            `}</style>
        </section>
    );
};

export default InspiringJourneysSection;
