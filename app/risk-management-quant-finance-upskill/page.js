"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { selectUserCountryCode } from '@/app/lib/redux/features/ui/uiSlice';
import { PiSparkle, PiTrophy, PiMedal, PiCheckCircle, PiArrowRight, PiUsers, PiCertificate, PiFireSimple, PiStar, PiShootingStar } from 'react-icons/pi';
import StickyContactBar from '@/components/custom/course-contact/StickyContactBar';
import FallingSnow from '@/components/custom/effects/FallingSnow';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import upskillingImage1 from "../../public/homepage/upskilling/upskilling1.jpeg";
import upskillingImage2 from "../../public/homepage/upskilling/upskilling2.jpeg";
import upskillingImage3 from "../../public/homepage/upskilling/upskilling3.jpeg";
import upskillingImage4 from "../../public/homepage/upskilling/upskilling4.jpeg";
import upskillingImage5 from "../../public/homepage/adBanner/AceRAIGarp.jpeg"
const upskillingData = [

    {
        id: 'credit-risk',
        title: 'Credit Risk Modeling Certificate (Excel and Python)',
        imageUrl: upskillingImage1,
        shortDescription: 'Join this award-winning upskilling bootcamp to enhance your expertise in credit risk management through Excel and Python.',
        fullDescription: 'Join this award-winning upskilling bootcamp to enhance your expertise in credit risk management through Excel and Python. Covering key areas such as Basel Capital, IFRS 9, and stress testing, the course teaches you to build, validate, and optimize scorecards and predictive models. Learn techniques for calculating PD, LGD, and EAD using hands-on exercises and case studies. With practical tools and downloadable templates, you will develop the skills needed for data-driven credit risk assessment and regulatory compliance, positioning yourself as a leader in the field.',
        jotformUrl: '/courses-contact/credit-risk-modelling-bootcamp',
        tags: ["Award Winning", "Premium Program"],
        pricing: {
            india: {
                oneYear: {
                    //originalPrice: 40000,
                    salePrice: 40000,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                    //originalPrice: 48000,
                    salePrice: 48000,
                    duration: "3 Year Learning Validity"
                },
                currency: "₹"
            },
            global: {
                oneYear: {
                    // originalPrice: 600,
                    salePrice: 600,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                    // originalPrice: 750,
                    salePrice: 750,
                    duration: "3 Year Learning Validity"
                },
                currency: "$"
            }
        },
        highlights: ["180+ Hours of Hands on Learning + LIVE Workshops",
            "Award Winning Certificate ",
            "Comprehensive templates and Reading Material",
            "Python & Excel"]
    },
    {
        id: 'market-risk',
        title: 'Market Risk Modeling Certificate (Excel and Python)',
        imageUrl: upskillingImage2,
        shortDescription: 'Join this upskilling program to gain practical expertise in market risk management using Excel and Python.',
        fullDescription: 'Join this upskilling program to gain practical expertise in market risk management using Excel and Python. In this immersive course, you will learn the fundamentals of market risk, understand regulatory frameworks like FRTB, and build hands-on models for sensitivity analysis, risk charges, and Monte Carlo simulations. With over 140 hours of lectures, live workshops, and case studies, you will master real-world techniques for derivative pricing and risk calibration—equipping you with the skills to navigate both stable and volatile market conditions.',
        jotformUrl: '/courses-contact/market-risk-bootcamp-excel-python',
        tags: ["Premium Program"],
        pricing: {
            india: {
                oneYear: {
                    // originalPrice: 40000,
                    salePrice: 40000,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                    // originalPrice: 48000,
                    salePrice: 48000,
                    duration: "3 Year Learning Validity"
                },
                currency: "₹"
            },
            global: {
                oneYear: {
                    // originalPrice: 600,
                    salePrice: 600,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                    // originalPrice: 750,
                    salePrice: 750,
                    duration: "3 Year Learning Validity"
                },
                currency: "$"
            }
        },
        highlights: ["160+ Hours of comprehensive Hands on Learning + LIVE Workshops","Practical Case Studies", "Industry recognised certificate"]
    },
    {
        id: 'quant-finance',
        title: 'Deep Quant Finance (DQF) Certificate (Python & Excel)',
        imageUrl: upskillingImage3,
        shortDescription: 'This upskilling course provides an intensive overview of quantitative Finance tools essential for modern financial analytics.',
        fullDescription: 'This upskilling course provides an intensive overview of quantitative Finance tools essential for modern financial analytics. Begin by mastering critical math concepts and Python basics, then progress into stochastic calculus, Markov models, and advanced derivative pricing methods. The curriculum covers portfolio optimization, factor models, active portfolio management, and statistical arbitrage, combined with practical projects. Designed for ambitious professionals, this program blends theory with real-life applications to help you confidently solve complex financial challenges.',
        jotformUrl: '/courses-contact/deep-quant-finance',
        tags: ["Premium Program"],
        pricing: {
            india: {
                oneYear: {
                    // originalPrice: 40000,
                    salePrice: 40000,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                    // originalPrice: 48000,
                    salePrice: 48000,
                    duration: "3 Year Learning Validity"
                },
                currency: "₹"
            },
            global: {
                oneYear: {
                    // originalPrice: 600,
                    salePrice: 600,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                    // originalPrice: 750,
                    salePrice: 750,
                    duration: "3 Year Learning Validity"
                },
                currency: "$"
            }
        },
        highlights: ["175 Hours of Extensive Hands on Learning + LIVE Workshops",
            "Advanced Math & Python",
            "Machine Learning Integration",
            "Practical & Expert-Led Mentorship"]
    },
    {
        id: 'garp-rai',
        title: 'GARP Risk & AI Intensive Prep Program',
        imageUrl: upskillingImage5,
        shortDescription: 'Master your GARP Risk & AI (RAI) journey with Risk Inn\'s RAI Prep Program.',
        fullDescription: 'Master your GARP Risk & AI (RAI) journey with Risk Inn\'s RAI Prep Program. The 2025-2026 RAI curriculum covers knowledge areas necessary for individuals and organizations to successfully manage the impact of AI on organizations.',
        jotformUrl: '/courses-contact/garp-risk-and-ai-exam-prep',
        tags: ["Intensive Prep", "Premium Program"],
        pricing: {
            india: {
                sixMonth: {
                    // originalPrice: 32000,
                    salePrice: 32000, // 15% off
                    duration: "6 Month Learning Validity"
                },
                oneYear: {
                    // originalPrice: 37000,
                    salePrice: 37000, // 10% off
                    duration: "1 Year Learning Validity"
                },
                currency: "₹"
            },
            global: {
                sixMonth: {
                    // originalPrice: 450,
                    salePrice: 450, // 10% off
                    duration: "6 Month Learning Validity"
                },
                oneYear: {
                    // originalPrice: 550,
                    salePrice: 550, // 10% off
                    duration: "1 Year Learning Validity"
                },
                currency: "$"
            }
        },
        highlights: ["Intensive Prep Program for GARP RAI",
            "125+ hours of Self-Paced Learning",
            "By FRM, CFA, CQF Distinction, IIT, IIM Graduates,15+ Years Industry Experience"]
    },
    {
        id: 'icaap-ilaap',
        title: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel',
        imageUrl: upskillingImage4,
        shortDescription: 'This intensive upskilling program equips you with advanced knowledge in bank capital planning and liquidity risk management.',
        fullDescription: 'This intensive upskilling program equips you with advanced knowledge in bank capital planning and liquidity risk management. Explore regulatory frameworks from Basel Pillar 1 to ICAAP and ILAAP, and learn to model interest rate risk in the banking book (IRRBB) using Excel. Cover topics like stress testing, scenario analysis, and ALM, while developing skills in RWA computation and liquidity risk reporting. Practical demonstrations and hands-on projects help you prepare comprehensive capital reports and navigate complex regulatory landscapes with confidence.',
        jotformUrl: '/courses-contact/icaap-ilaap-irrbb-excel',
        tags: ["Premium Program"],
        pricing: {
            india: {
                oneYear: {
                    // originalPrice: 40000,
                    salePrice: 40000,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                    // originalPrice: 48000,
                    salePrice: 48000,
                    duration: "3 Year Learning Validity"
                },
                currency: "₹"
            },
            global: {
                oneYear: {
                    // originalPrice: 600,
                    salePrice: 600,
                    duration: "1 Year Learning Validity"
                },
                lifetime: {
                   // originalPrice: 750,
                    salePrice: 750,
                    duration: "3 Year Learning Validity"
                },
                currency: "$"
            }
        },
        highlights: ["Practical Project Work",
            "100 hours, 9 months ",
            "Comprehensive Curriculum ",
            "Solvency and Liquidity Focus"]
    }
];


const CourseCard = ({ course, trackEvent }) => {
    const router = useRouter();
    const userCountryCode = useSelector(selectUserCountryCode);
    
    // Debug logging
    console.log('Debug - userCountryCode from Redux:', userCountryCode);
    console.log('Debug - localStorage userCountryCode:', typeof window !== 'undefined' ? localStorage.getItem('userCountryCode') : 'SSR');
    
    const isIndia = userCountryCode === 'IN';
    const pricing = isIndia ? course.pricing.india : course.pricing.global;
    
    // Track enrollment click with GA4 ecommerce
    const handleEnrollClick = () => {
        // Determine which pricing to use for tracking (prioritize lifetime > oneYear > sixMonth)
        const trackingPrice = pricing.lifetime?.salePrice || pricing.oneYear?.salePrice || pricing.sixMonth?.salePrice;
        const trackingVariant = pricing.lifetime ? 'Lifetime Learning Validity' : pricing.oneYear ? '1 Year Learning Validity' : '6 Month Learning Validity';
        
        // GA4 Enhanced Ecommerce Event
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'begin_checkout', {
                currency: isIndia ? 'INR' : 'USD',
                value: trackingPrice,
                items: [{
                    item_id: course.id,
                    item_name: course.title,
                    item_category: 'Upskilling_Program',
                    price: trackingPrice,
                    item_variant: trackingVariant,
                    quantity: 1
                }]
            });
            
            // Custom conversion event
            window.gtag('event', 'generate_lead', {
                currency: isIndia ? 'INR' : 'USD',
                value: trackingPrice,
                course_name: course.title,
                course_id: course.id,
                pricing_type: trackingVariant
            });
        }
        
        trackEvent('enroll_button_click', 'Conversion', `${course.title}_${pricing.currency}`, trackingPrice);
        router.push(course.jotformUrl);
    };

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group relative">
            {/* <div className="absolute top-3 left-3 z-10 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                {course.discount}
            </div> */}

            {/* {course.tags.includes("Award Winning") && ( */}
            <div className='flex flex-col'>
                {course.tags?.map((tag, idx) => (
                    <div key={idx} className="absolute top-3 right-3 z-20 bg-amber-400 text-black px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                        <PiTrophy className="w-4 h-4" />
                        {tag}
                    </div>
                ))}
            </div>
            {/* )} */}

            <div className="relative h-64 md:h-72 overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-purple-50">
                {/* Decorative pattern background */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-200 via-transparent to-purple-200" />
                    <div className="absolute top-0 left-0 w-32 h-32 bg-amber-300 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-300 rounded-full blur-3xl" />
                </div>

                {/* Image container with padding */}
                <div className="relative h-full p-4 flex items-center justify-center">
                    <Image
                        src={course.imageUrl}
                        alt={course.title}
                        layout="fill"
                        objectFit="contain"
                        className="group-hover:scale-105 transition-transform duration-500 z-10"
                        priority={true}
                        unoptimized={true}
                    />
                </div>

                {/* Subtle border effect */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-purple-400 opacity-50" />
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#00906D] transition-colors">
                    {course.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {course.shortDescription}
                </p>

                <div className="grid grid-cols-2 gap-2 mb-4">
                    {course.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center gap-1 text-xs text-gray-700">
                            <PiCheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                            <span>{highlight}</span>
                        </div>
                    ))}
                </div>

                <div className="border-t pt-4 space-y-3">
                    {/* Pricing Options */}
                    <div className="space-y-3">
                        {/* Six Month Pricing (if exists) */}
                        {pricing.sixMonth && (
                            <div className={`${!pricing.oneYear && !pricing.lifetime ? 'bg-gradient-to-r from-amber-50 to-purple-50 border-2 border-amber-400' : 'bg-gray-50'} rounded-lg p-3`}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs ${!pricing.oneYear && !pricing.lifetime ? 'font-bold text-green-700' : 'font-semibold text-gray-600'} mb-1`}>{pricing.sixMonth.duration}</span>
                                            {!pricing.oneYear && !pricing.lifetime && (
                                                <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">BEST VALUE</span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {/*<span className="text-gray-400 line-through text-sm">
                                                {pricing.currency}{pricing.sixMonth.originalPrice.toLocaleString()}
                                            </span>*/}
                                            <span className={`${!pricing.oneYear && !pricing.lifetime ? 'text-2xl font-bold text-[#00906D]' : 'text-xl font-bold text-gray-900'}`}>
                                                {pricing.currency}{pricing.sixMonth.salePrice.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                    {/*<div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
                                        Save {pricing.currency}{(pricing.sixMonth.originalPrice - pricing.sixMonth.salePrice).toLocaleString()}
                                    </div>*/}
                                </div>
                            </div>
                        )}
                        
                        {/* One Year Pricing (if exists) */}
                        {pricing.oneYear && (
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-xs font-semibold text-gray-600 mb-1">{pricing.oneYear.duration}</div>
                                        <div className="flex items-center gap-2">
                                            {/*<span className="text-gray-400 line-through text-sm">
                                                {pricing.currency}{pricing.oneYear.originalPrice.toLocaleString()}
                                            </span>*/}
                                            <span className="text-xl font-bold text-gray-900">
                                                {pricing.currency}{pricing.oneYear.salePrice.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                    {/*<div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
                                        Save {pricing.currency}{(pricing.oneYear.originalPrice - pricing.oneYear.salePrice).toLocaleString()}
                                    </div>*/}
                                </div>
                            </div>
                        )}
                        
                        {/* Lifetime Pricing (if exists) */}
                        {pricing.lifetime && (
                            <div className="bg-gradient-to-r from-amber-50 to-purple-50 rounded-lg p-3 border-2 border-amber-400">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-bold text-green-700 mb-1">{pricing.lifetime.duration}</span>
                                            <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">BEST VALUE</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {/*<span className="text-gray-400 line-through text-sm">
                                                {pricing.currency}{pricing.lifetime.originalPrice.toLocaleString()}
                                            </span>*/}
                                            <span className="text-2xl font-bold text-[#00906D]">
                                                {pricing.currency}{pricing.lifetime.salePrice.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                    {/*<div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">
                                        Save {pricing.currency}{(pricing.lifetime.originalPrice - pricing.lifetime.salePrice).toLocaleString()}
                                    </div>*/}
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleEnrollClick}
                        className="w-full bg-[#00906D] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#007a5c] transition-all duration-300 flex items-center justify-center gap-2 group"
                        aria-label={`Enroll now in ${course.title}`}
                        data-ga-action="enroll_cta"
                        data-ga-label={course.title}
                    >
                        Enroll Now
                        <PiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};

// Structured Data for SEO and Rich Snippets
const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'PromotionalEvent',
    name: 'New Year Sale - Finance Upskilling Programs',
    description: 'Get FLAT 10% OFF on all premium finance and risk management upskilling programs. Industry-recognized certifications.',
    startDate: '2025-12-23',
    endDate: '2026-01-05',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: {
        '@type': 'VirtualLocation',
        url: 'https://riskinn.com/risk-management-quant-finance-upskill'
    },
    organizer: {
        '@type': 'EducationalOrganization',
        name: 'Risk Inn',
        url: 'https://riskinn.com',
        logo: 'https://riskinn.com/logo.png',
        sameAs: [
            'https://www.linkedin.com/company/riskinn',
            'https://www.instagram.com/riskinn',
            'https://twitter.com/riskinn'
        ]
    },
    offers: upskillingData.map(course => ({
        '@type': 'Offer',
        name: course.title,
        description: course.shortDescription,
        price: course.pricing.india.salePrice,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        validFrom: '2025-10-15',
        validThrough: '2025-10-25',
        category: 'Professional Certification',
        educationalLevel: 'Professional',
        url: `https://riskinn.com${course.jotformUrl}`
    })),
    image: [
        'https://riskinn.com/homepage/upskilling/upskilling1.jpeg',
        'https://riskinn.com/homepage/upskilling/upskilling2.jpeg',
        'https://riskinn.com/homepage/upskilling/upskilling3.jpeg'
    ],
    keywords: 'finance certification, risk management, upskilling, professional development, banking courses'
};

// Course List Schema for better Google visibility
const courseListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Finance & Risk Management Upskilling Programs',
    description: 'Premium professional certification programs in finance and risk management',
    numberOfItems: upskillingData.length,
    itemListElement: upskillingData.map((course, index) => ({
        '@type': 'Course',
        position: index + 1,
        name: course.title,
        description: course.shortDescription,
        provider: {
            '@type': 'Organization',
            name: 'Risk Inn'
        },
        educationalLevel: 'Professional',
        teaches: course.highlights.join(', '),
        inLanguage: 'en',
        hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'Online',
            duration: 'P6M',
            startDate: '2025-10-15'
        }
    }))
};

const WinterSale = () => {
    const pageRef = useRef(null);
    const heroRef = useRef(null);
    
    // Google Analytics Event Tracking
    const trackEvent = (action, category = 'Upskilling_Page', label = '', value = 0) => {
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', action, {
                event_category: category,
                event_label: label,
                value: value
            });
        }
    };
    
    // Track page view and user engagement
    useEffect(() => {
        // Enhanced page view tracking
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'page_view', {
                page_title: 'Risk Management & Quant Finance Upskilling',
                page_location: window.location.href,
                page_path: '/risk-management-quant-finance-upskill',
                content_group: 'Upskilling_Programs'
            });
            
            trackEvent('upskilling_page_load', 'Page_Load', 'Initial_View');
        }
        
        // Track scroll depth
        let scrollTracking = {};
        const handleScroll = () => {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            
            [25, 50, 75, 90].forEach(threshold => {
                if (scrollPercent > threshold && !scrollTracking[threshold]) {
                    scrollTracking[threshold] = true;
                    trackEvent('scroll_depth', 'Engagement', `${threshold}%`, threshold);
                }
            });
        };
        
        window.addEventListener('scroll', handleScroll);
        
        // Track time on page
        const startTime = Date.now();
        const handleUnload = () => {
            const timeSpent = Math.round((Date.now() - startTime) / 1000);
            trackEvent('time_on_page', 'Engagement', 'Seconds', timeSpent);
        };
        
        window.addEventListener('beforeunload', handleUnload);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('beforeunload', handleUnload);
        };
    }, []);

    useGSAP(() => {
        gsap.from(heroRef.current.querySelectorAll('.hero-animate'), {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        });

        gsap.from('.course-card', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
                trigger: '.courses-grid',
                start: 'top 80%',
            }
        });

        gsap.to('.flag-colors', {
            backgroundPosition: '200% 0',
            duration: 20,
            repeat: -1,
            ease: 'linear'
        });
    }, { scope: pageRef });


    return (
        <>
            {/* Falling Diyas Celebration Effect */}
           {/*<FallingSnow count={160} duration={12} />*/}

            {/* SEO Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }}
            />

            {/* Main Page Content */}
            <div ref={pageRef} className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section ref={heroRef} className="relative overflow-hidden bg-[#0B0B0F] pt-20 pb-16">
                <div className="absolute inset-0 opacity-20">
                    <div className="flag-colors absolute inset-0 bg-gradient-to-r from-[#00906D] via-teal-100 to-amber-300 bg-[length:200%_100%]" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-5xl mx-auto">
                        {/* First: Learn Grow Shine */}
                        <h1 className="hero-animate text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 whitespace-nowrap">
                          <span itemProp="headline">Lead, Elevate, Outperform </span>
                        </h1>


                        {/* Second: Main offer description */}
                        <div className="hero-animate mb-6" itemProp="description">
                            <p className="text-0.5xl md:text-2xl text-slate-200 font-medium leading-relaxed mb-2">
                                Explore our <span className="text-yellow-400">Top-Rated </span>Quant Finance and Risk Management <span className="text-yellow-400">Upskilling</span> Programs
                            </p>
                            <p className="text-lg md:text-xl text-white font-bold">
                                Make 2026 a Year of Confidence and Growth
                            </p>
                        </div>

                        {/* Third: Diwali festive offer badge */}
                       {/* <div className="hero-animate inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 bg-gradient-to-r from-emerald-800 via-green-900 to-amber-600 text-white px-8 py-4 [clip-path:ellipse(50%_60%_at_50%_50%)] mb-8 font-bold shadow-lg" itemProp="eventStatus">
                            <PiSparkle className="w-7 h-7 md:w-8 md:h-8 animate-pulse" />
                            <span itemProp="name" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
                                <span className="text-lg md:text-xl whitespace-nowrap">Holi Festive Offer</span>
                                <span className="text-3xl md:text-4xl font-extrabold">10% OFF</span>
                            </span>
                            <PiSparkle className="w-7 h-7 md:w-8 md:h-8 animate-pulse" />
                        </div>*/}

                        <div className="hero-animate mb-8">
                            <div className="inline-block bg-[#00906D] rounded-xl p-1">
                                <div className="bg-white rounded-lg px-8 py-4">
                                    <div className="flex items-center gap-3">
                                        <PiSparkle className="w-6 h-6 text-[#00906D]" />
                                        <div className="text-center">
                                            <div className="text-xl font-bold text-[#00906D]">
                                                
                                                <time>Upskill to Mastery</time>
                                            </div>
                                        </div>
                                        <PiSparkle className="w-6 h-6 text-[#00906D]" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="hero-animate flex flex-wrap gap-4 justify-center items-center">
                            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-6 py-3 flex items-center gap-2">
                                <PiCertificate className="w-6 h-6 text-[#00906D]" />
                                <span className="font-bold text-gray-800">6+ Premium Programs</span>
                            </div>
                        </div>

                        <br/>

                        {/*<div className="hero-animate flex flex-wrap gap-4 justify-center items-center">
                            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-6 py-3 flex items-center gap-2">
                                
                                <span className="font-bold text-gray-800">🚨 Last Chance to Avail LIFETIME Access</span>
                            </div>
                        </div>*/}
                    </div>
                </div>

               

                {/* Sparkle effects */}
                <div className="absolute top-10 right-1/4 animate-pulse">
                    <PiSparkle className="w-6 h-6 text-amber-400" />
                </div>
                <div className="absolute bottom-16 left-1/4 animate-pulse" style={{animationDelay: '0.4s'}}>
                    <PiSparkle className="w-6 h-6 text-orange-400" />
                </div>
            </section>


            {/* Courses Section */}
            <section className="py-16 px-4">
                <div className="container mx-auto">
                    {/*<div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Choose Your Path to Success
                        </h2>
                        <p className="text-md text-gray-600 max-w-3xl mx-auto">
                            6 comprehensive certification programs designed by FRM, CFA, CQF (distinction), IIT, IIM Alumni, Risk Management Upskilling Award winning faculty with hands-on learning covering Credit Risk Modeling (Excel & Python), Market Risk Modeling (Excel & Python), Deep Quant Finance (Excel & Python), Treasury Risk Modeling (ICAAP/ILAAP/IRRBB)(Excel), Risk & AI Prep Program & SCR Prep Program.
                        </p>
                    </div>*/}

                    <div className="courses-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {upskillingData.map((course, index) => (
                            <div key={course.id} className="course-card" data-position={index + 1}>
                                <CourseCard course={course} trackEvent={trackEvent} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Indicators */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                        <div className="p-4">
                            <PiMedal className="w-12 h-12 text-amber-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-gray-900">95%</div>
                            <div className="text-sm text-gray-600">Placement Rate</div>
                        </div>
                        <div className="p-4">
                            <PiTrophy className="w-12 h-12 text-green-600 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-gray-900">Award Winning</div>
                            <div className="text-sm text-gray-600">Programs</div>
                        </div>
                        <div className="p-4">
                            <PiUsers className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-gray-900">2.5k+</div>
                            <div className="text-sm text-gray-600">Students</div>
                        </div>
                        <div className="p-4">
                            <PiCertificate className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-gray-900">100%</div>
                            <div className="text-sm text-gray-600">Verified Certificates</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-green-600 to-[#00906D]">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Start Your Upskilling Journey Today!
                    </h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Join elite finance professionals who have advanced their careers with our specialized upskilling programs
                    </p>
                    <Link
                        href="#courses"
                        className="inline-flex items-center gap-2 bg-white text-green-600 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 text-lg group"
                        onClick={() => trackEvent('explore_programs_cta', 'CTA_Section', 'Bottom_Section')}
                    >
                        Explore Upskilling Programs
                        <PiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* Sticky Contact Bar */}
            <StickyContactBar 
                contactInfo={{
                    phoneIndia: '+91-8859702673',
                    phoneUS: '+1-415-960-7534',
                    whatsappIndia: '918859702673',
                    whatsappUS: '14159607534',
                    email: 'support@riskinn.com'
                }}
            />
            </div>
        </>
    );
};

export default WinterSale;

