// app/research/page.js
"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// Icons
import {
    PiArrowRight, PiTag, PiListChecks, PiFlask, PiChartLineUp,
    PiBookOpenText, PiMegaphone, PiUsersThree, PiLightbulbFilament, PiSpinnerGap,
    PiWarningCircle
} from 'react-icons/pi';


import kp1 from "@/public/homepage/kp/kp1.jpeg"
import ResearchPaperCard from '@/components/custom/researchPaper/ResearchPaperCard';
import ResearchSidebar from '@/components/custom/researchPaper/ResearchSidebar';
import NewsletterSubscription from '@/components/custom/shared/NewsletterSubscription';
import { useGetPublishedResearchPapersQuery, useGetTrendingResearchCategoriesQuery } from '../lib/redux/features/research/researchApiSlice';
import { convertToDirectGoogleDriveImageUrl } from '@/utils/imageUtils';

// Placeholder Data
const initialTopResearchPapers = [
    { id: 'rp1', title: 'The Impact of AI on Financial Risk Modeling in 2025', author: 'Dr. Aris Thorne', date: 'May 15, 2025', excerpt: 'Exploring how artificial intelligence is revolutionizing predictive accuracy and efficiency in modern risk assessment frameworks.', imageUrl: kp1, categoryTags: ['AI & ML', 'Financial Risk'], href: '/research/ai-risk-modeling-2025' },
    { id: 'rp2', title: 'Geopolitical Shifts and Their Effect on Market Volatility', author: 'Prof. Lena Hanson', date: 'May 10, 2025', excerpt: 'An in-depth analysis of recent geopolitical events and their cascading impact on global financial market stability.', imageUrl: kp1, categoryTags: ['Market Risk', 'Geopolitics'], href: '/research/geopolitics-market-volatility' },
    { id: 'rp3', title: 'Sustainable Finance: Integrating ESG into Credit Risk Assessment', author: 'Dr. Kenji Tanaka', date: 'May 05, 2025', excerpt: 'This paper presents a novel framework for embedding Environmental, Social, and Governance (ESG) factors into credit risk models.', imageUrl: kp1, categoryTags: ['ESG', 'Credit Risk'], href: '/research/esg-credit-risk' },
    { id: 'rp4', title: 'The Rise of Decentralized Finance (DeFi) and Regulatory Challenges', author: 'Dr. Samuel Green', date: 'April 28, 2025', excerpt: 'Examining the rapid growth of DeFi, its potential to disrupt traditional finance, and the emerging regulatory hurdles.', imageUrl: kp1, categoryTags: ['DeFi', 'Regulation'], href: '/research/defi-regulation' },
    { id: 'rp5', title: 'Cybersecurity Threats in the Banking Sector: A 2025 Outlook', author: 'Prof. Anya Sharma', date: 'April 20, 2025', excerpt: 'Identifying key cybersecurity vulnerabilities and proposing proactive defense strategies for financial institutions.', imageUrl: kp1, categoryTags: ['Cybersecurity', 'Banking'], href: '/research/cybersecurity-banking-2025' },
    // Add more for initial load and subsequent "infinite scroll" pages
    { id: 'rp6', title: 'Advanced Quantitative Models for Option Pricing', author: 'Dr. Eva Rostova', date: 'April 15, 2025', excerpt: 'A deep dive into stochastic calculus and its application in modern option pricing theories beyond Black-Scholes.', kp1, categoryTags: ['Quantitative Finance', 'Derivatives'], href: '/research/option-pricing-models' },
    { id: 'rp7', title: 'The Role of Central Banks in Managing Climate-Related Financial Risks', author: 'Dr. Ian Choi', date: 'April 10, 2025', excerpt: 'Investigating the evolving responsibilities of central banks in mitigating systemic risks arising from climate change.', imageUrl: kp1, categoryTags: ['Climate Risk', 'Regulation'], href: '/research/central-banks-climate-risk' },
    { id: 'rp8', title: 'Behavioral Finance and Its Implications for Risk Management', author: 'Prof. Alisha Khan', date: 'April 05, 2025', excerpt: 'How cognitive biases and market psychology influence investment decisions and risk perception.', kp1, categoryTags: ['Behavioral Finance', 'Investment Management'], href: '/research/behavioral-finance-risk' },
];

const researchCategories = [
    { id: 'all', name: 'All Topics', icon: <PiListChecks /> },
    { id: 'ai-ml', name: 'AI & Machine Learning', icon: <PiLightbulbFilament /> },
    { id: 'market-risk', name: 'Market Risk', icon: <PiChartLineUp /> },
    { id: 'credit-risk', name: 'Credit Risk', icon: <PiFlask /> },
    { id: 'esg', name: 'ESG & Sustainability', icon: <PiTag /> },
    { id: 'defi', name: 'DeFi & Blockchain', icon: <PiBookOpenText /> },
    { id: 'regulation', name: 'Regulatory Landscape', icon: <PiMegaphone /> },
    { id: 'geopolitics', name: 'Geopolitical Analysis', icon: <PiUsersThree /> },
];

const ITEMS_PER_PAGE = 6; // Number of papers to load per "page" for infinite scroll

const ResearchPLP = () => {
    const [selectedCategorySlug, setSelectedCategorySlug] = useState('all'); // Store slug for filtering
    const [currentPage, setCurrentPage] = useState(1);
    const [displayedPapers, setDisplayedPapers] = useState([]);
    const [hasMore, setHasMore] = useState(true);
    const [topSliderPapers, setTopSliderPapers] = useState([]);

    const observer = useRef();

    // Fetch Trending Categories
    const {
        data: trendingCategoriesData, // Expected: [{ name, slug, icon (string name), paperCount }, ...]
        isLoading: isLoadingTrendingCategories,
        isError: isTrendingCategoriesError,
    } = useGetTrendingResearchCategoriesQuery();

    // Memoize the categories list to include "All Topics"
    const researchCategoriesForFilter = useMemo(() => {
        const baseCategories = trendingCategoriesData
            ? trendingCategoriesData.map(cat => ({
                id: cat.slug, // Use slug as ID for filtering
                name: cat.name,
                // icon: getCategoryIcon(cat.icon) // Use helper to get icon component
              }))
            : [];
        return [{ id: 'all', name: 'All Topics', icon: <PiListChecks /> }, ...baseCategories];
    }, [trendingCategoriesData]);


    // Fetch Published Research Papers based on current page and selected category slug
    const {
        data: researchData,
        isLoading: isLoadingInitialPapers,
        isFetching: isLoadingMorePapers,
        isError: isPapersError,
        error: papersError,
    } = useGetPublishedResearchPapersQuery({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        category: selectedCategorySlug === 'all' ? '' : selectedCategorySlug,
    });

    // Effect to handle setting initial papers for slider and merging for infinite scroll
    useEffect(() => {
        if (researchData?.papers) {
            if (currentPage === 1) {
                setDisplayedPapers(researchData.papers);
                // Set top slider papers only from the first page load of 'all' category or initial category
                if (selectedCategorySlug === 'all' || topSliderPapers.length === 0) {
                     setTopSliderPapers(researchData.papers.slice(0, 5));
                }
            } else {
                // Append new papers for infinite scroll, avoiding duplicates
                setDisplayedPapers(prevPapers => {
                    const newPapers = researchData.papers.filter(
                        p => !prevPapers.some(existing => (existing.id === p.id || existing.slug === p.slug))
                    );
                    return [...prevPapers, ...newPapers];
                });
            }
            setHasMore(researchData.papers.length === ITEMS_PER_PAGE && researchData.currentPage < researchData.totalPages);
        }
    }, [researchData, currentPage, selectedCategorySlug, topSliderPapers.length]); // Added topSliderPapers.length to dependencies

    // Effect to reset pagination and displayed papers when category changes
    useEffect(() => {
        setCurrentPage(1);
        setDisplayedPapers([]);
        setHasMore(true);
    }, [selectedCategorySlug]);


    const lastPaperElementRef = useCallback(node => {
        if (isLoadingMorePapers) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                setCurrentPage(prevPage => prevPage + 1);
            }
        });
        if (node) observer.current.observe(node);
    }, [isLoadingMorePapers, hasMore]);

    const handleCategoryClick = (categorySlug) => {
        setSelectedCategorySlug(categorySlug);
    };


    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            {/* Top Slider Section */}
            <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] group mb-8">
                {topSliderPapers.length > 0 ? (
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay, EffectFade]}
                        spaceBetween={0} slidesPerView={1}
                        navigation={{ nextEl: '.swiper-button-next-custom', prevEl: '.swiper-button-prev-custom' }}
                        pagination={{ clickable: true, el: '.swiper-pagination-custom' }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={true} effect="fade" fadeEffect={{ crossFade: true }}
                        className="h-full w-full"
                    >
                        {topSliderPapers.map((paper) => (
                            <SwiperSlide key={paper.id || paper.slug}>
                                <div className="relative h-full w-full">
                                    <Image src={convertToDirectGoogleDriveImageUrl(paper.imageUrl) || 'https://placehold.co/1200x600/CCCCCC/FFFFFF?text=RiskInn'} alt={paper.title || 'Research Paper'} layout="fill" objectFit="cover" priority={paper.id === topSliderPapers[0]?.id} unoptimized={paper.imageUrl?.includes('drive.google.com')}/>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-16 text-white">
                                        <div className="max-w-2xl">
                                            {paper.categoryTags && paper.categoryTags.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                    {paper.categoryTags.map(tag => (
                                                        <span key={tag} className="text-xs uppercase font-semibold bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 leading-tight">
                                                {paper.title}
                                            </h2>
                                            <p className="text-xs sm:text-sm mb-3 md:mb-4 text-gray-200">
                                                By {paper.author} on {new Date(paper.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                            </p>
                                            <p className="text-sm md:text-base mb-4 md:mb-6 line-clamp-2 sm:line-clamp-3 text-gray-300">
                                                {paper.excerpt}
                                            </p>
                                            <Link href={`/research/${paper.slug}` || paper.href || '#'} legacyBehavior>
                                                <a className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#007a5c] focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 focus:ring-offset-black">
                                                    Discover More <PiArrowRight />
                                                </a>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (isLoadingInitialPapers && !topSliderPapers.length) ? (
                     <div className="h-full w-full flex justify-center items-center bg-gray-200">
                        <PiSpinnerGap className="w-12 h-12 text-[#00906D] animate-spin" />
                     </div>
                ) : (
                    <div className="h-full w-full flex justify-center items-center bg-gray-300 text-gray-600">
                        No featured papers available.
                    </div>
                )}
                {topSliderPapers.length > 0 && (
                    <>
                        <div className="swiper-button-prev-custom absolute top-1/2 left-4 z-10 -translate-y-1/2 p-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                        </div>
                        <div className="swiper-button-next-custom absolute top-1/2 right-4 z-10 -translate-y-1/2 p-2 bg-black/30 text-white rounded-full hover:bg-black/50 transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                        </div>
                        <div className="swiper-pagination-custom absolute bottom-4 left-1/2 z-10 -translate-x-1/2 flex gap-2"></div>
                    </>
                )}
            </section>

            {/* Categories Section */}
            <section className="py-8 md:py-12 bg-white shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-xs sm:text-sm uppercase font-semibold text-gray-500 tracking-wider mb-4 sm:mb-6 text-center">
                        Explore Trending Topics
                    </h3>
                    {isLoadingTrendingCategories ? (
                        <div className="flex justify-center items-center py-6">
                            <PiSpinnerGap className="w-7 h-7 text-[#00906D] animate-spin" />
                        </div>
                    ) : isTrendingCategoriesError ? (
                        <p className="text-center text-red-500 text-sm">Could not load trending topics.</p>
                    ) : researchCategoriesForFilter.length > 1 ? (
                        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                            {researchCategoriesForFilter.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => handleCategoryClick(category.id)}
                                    className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ease-in-out border-2
                                                ${selectedCategorySlug === category.id
                                                    ? 'bg-[#00906D] text-white border-[#00906D] shadow-md'
                                                    : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 hover:border-gray-300 hover:text-gray-800'
                                                }`}
                                >
                                    {category.icon && React.cloneElement(category.icon, { className: `w-3.5 h-3.5 sm:w-4 sm:h-4 ${selectedCategorySlug === category.id ? 'text-white' : 'text-[#00906D]/80'}` })}
                                    <span>{category.name}</span>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-gray-500 text-sm">No trending topics available at the moment.</p>
                    )}
                </div>
            </section>

            {/* Main Content Area: Papers List and Sidebar */}
            <section className="py-10 md:py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                        <div className="lg:w-2/3">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">
                                {researchCategoriesForFilter.find(c => c.id === selectedCategorySlug)?.name || "Research Papers"}
                            </h2>
                            {isPapersError && (
                                <div className="p-4 my-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200 flex items-center gap-2">
                                    <PiWarningCircle size={20} />
                                    <span>Error fetching papers: {papersError?.data?.message || papersError?.error || "Unknown error"}</span>
                                </div>
                            )}
                            {(isLoadingInitialPapers && !displayedPapers.length) ? (
                                <div className="flex justify-center items-center py-12">
                                    <PiSpinnerGap className="w-10 h-10 text-[#00906D] animate-spin" />
                                </div>
                            ) : displayedPapers.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                    {displayedPapers.map((paper, index) => {
                                        if (displayedPapers.length === index + 1) {
                                            return (
                                                <div ref={lastPaperElementRef} key={paper.id || paper.slug}>
                                                    <ResearchPaperCard paper={paper} />
                                                </div>
                                            );
                                        } else {
                                            return <ResearchPaperCard key={paper.id || paper.slug} paper={paper} />;
                                        }
                                    })}
                                </div>
                            ) : (
                                !isLoadingMorePapers && <p className="text-center text-gray-500 py-8 col-span-full">No research papers found for this category yet.</p>
                            )}
                            {isLoadingMorePapers && (
                                <div className="flex justify-center items-center py-8">
                                    <PiSpinnerGap className="w-8 h-8 text-[#00906D] animate-spin" />
                                    <span className="ml-2 text-gray-600">Loading more papers...</span>
                                </div>
                            )}
                            {!hasMore && displayedPapers.length > 0 && !isLoadingMorePapers && (
                                <p className="text-center text-gray-500 py-8">You&apos;ve reached the end!</p>
                            )}
                        </div>
                        <div className="lg:w-1/3">
                            <ResearchSidebar />
                        </div>
                    </div>
                </div>
            </section>

            <NewsletterSubscription />

            <style jsx global>{`
                .swiper-pagination-custom .swiper-pagination-bullet {
                    width: 10px;
                    height: 10px;
                    background-color: rgba(255, 255, 255, 0.5);
                    opacity: 1;
                    transition: background-color 0.3s, transform 0.3s;
                    border-radius: 50%;
                }
                .swiper-pagination-custom .swiper-pagination-bullet-active {
                    background-color: #00906D;
                    transform: scale(1.2);
                }
            `}</style>
        </div>
    );
};

export default ResearchPLP;
