// components/JobsSection.jsx
"use client";

import React, { useRef, useState, useEffect } from 'react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// Import required modules
import { Navigation } from 'swiper/modules';

import { PiArrowLeft, PiArrowRight, PiBriefcase } from 'react-icons/pi'; // Updated icon

// --- GSAP Optional ---
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import JobCard from '../base/card/home/JobCard';
gsap.registerPlugin(ScrollTrigger);

import CompanyLogo1 from "../../../public/firmLogos/DeloitteLogo.jpeg";
import CompanyLogo2 from "../../../public/firmLogos/kpmgLogo.png";
import CompanyLogo3 from "../../../public/firmLogos/pwcLogo.png";
import CompanyLogo4 from "../../../public/firmLogos/State-StreetLogo.jpg";
import WaitlistModal from '../base/modal/home/waitlistModal';


const jobData = [
    { id: 'job5', companyName: 'Risk Analytics & Advisory Firm (MnC)', companyLogoUrl: [CompanyLogo1,CompanyLogo3,CompanyLogo2,CompanyLogo4], location: 'India', jobTitle: 'Credit Risk Analyst (3+ Years)', employmentType: 'Full-time', skills: ['Credit Risk', 'ECL Modeling', 'Risk Weighted Assets', 'IFRS9', 'BCBS239', 'SAS'], salary: '20- 35 LPA INR', href: 'https://wa.me/+918859702673' },
    { id: 'job1', companyName: 'Leading Risk Analytics Firm', companyLogoUrl: [CompanyLogo1,CompanyLogo3,CompanyLogo2,CompanyLogo4], location: 'Mumbai, India', jobTitle: 'Model Governance Stats', employmentType: 'Full-time', skills: ['Python', 'SQL', 'Market Risk', 'VaR'], salary: '25,00,000 INR P.A', href: 'https://www.linkedin.com/jobs/view/4164131721/' },
    { id: 'job2', companyName: 'Financial Advisory & Compliance Consulting Group', companyLogoUrl: [CompanyLogo1,CompanyLogo3,CompanyLogo2,CompanyLogo4], location: 'Kuwait 🇰🇼', jobTitle: 'Credit and Market Risk Analytics', employmentType: 'Full-time', skills: ['Credit Modeling', 'IFRS 9', 'Team Lead', 'FRM'], salary: 'Competitive LPA', href: 'https://www.linkedin.com/posts/global-careers-club-at-risk-inn_riskmanagement-creditrisk-marketrisk-activity-7295882443755028492-JmYa?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvDe_8BAxMkorzqByizmx9M7uEUr05gjAM' },
    { id: 'job3', companyName: 'Big 4', companyLogoUrl: [CompanyLogo1,CompanyLogo3,CompanyLogo2,CompanyLogo4], location: 'Mumbai, Bangalore, Pune', jobTitle: 'Market Risk & Analytics', employmentType: 'Full-time', skills: ['Machine Learning', 'Python', 'Fraud Detection', 'AWS'], salary: 'Competitive', href: 'https://www.linkedin.com/posts/global-careers-club-at-risk-inn_marketrisk-riskmanagement-analyticsjobs-activity-7282716641082101760-Msk2/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAvDe_8BAxMkorzqByizmx9M7uEUr05gjAM' },
    { id: 'job4', companyName: 'State Street', companyLogoUrl: [CompanyLogo1,CompanyLogo3,CompanyLogo2,CompanyLogo4], location: 'Bangalore, India', jobTitle: 'Market Risk', employmentType: 'Full-time', skills: ['Risk Assessment', 'Compliance', 'Control Frameworks'], salary: 'Competitive LPA', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7280649686472888321/' }
];

const JobsSection = () => {
    const sectionRef = useRef(null);
    const swiperPrevRef = useRef(null);
    const swiperNextRef = useRef(null);
    const [swiperInstance, setSwiperInstance] = useState(null);

    useGSAP(() => {
        gsap.from(sectionRef.current.querySelectorAll('.section-header > *'), {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.2,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.section-header'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
        gsap.from(sectionRef.current.querySelector('.swiper-container'), {
            opacity: 0,
            y: 50,
            duration: 0.8,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.swiper-container'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });

    }, { scope: sectionRef });

    useEffect(() => {
        if (swiperInstance && swiperInstance.params && swiperPrevRef.current && swiperNextRef.current) {
            swiperInstance.params.navigation.prevEl = swiperPrevRef.current;
            swiperInstance.params.navigation.nextEl = swiperNextRef.current;
            swiperInstance.navigation.destroy();
            swiperInstance.navigation.init();
            swiperInstance.navigation.update();
        }
    }, [swiperInstance]);

    const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false);

    const handleOpenWaitlist = () => setIsWaitlistModalOpen(true);
    const handleCloseWaitlist = () => setIsWaitlistModalOpen(false);

    return (
        <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-[100%]">
            <div className="container mx-auto">
                <div className="section-header mb-8 text-center max-w-2xl mx-auto">
                    <span className="inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        <PiBriefcase /> Featured Opportunities
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                        Find Your Next Role in Risk
                    </h2>
                    <p className="text-base text-gray-600">
                        Explore curated job openings from leading firms in the Finance and Risk sectors.
                    </p>
                </div>

                <div className="relative swiper-container">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={20}
                        slidesPerView={'auto'}
                        breakpoints={{
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            768: { slidesPerView: 2, spaceBetween: 20 }, 
                            1024: { slidesPerView: 3, spaceBetween: 24 }, 
                            1280: { slidesPerView: 4, spaceBetween: 24 }, 
                        }}
                        onSwiper={setSwiperInstance}
                        navigation={{ enabled: true }} 
                        className="!pb-2"
                    >
                        {jobData.map((job) => (
                            <SwiperSlide key={job.id} className="!h-auto">
                                <div className="h-full"> 
                                    <JobCard job={job}  />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button ref={swiperPrevRef} className="absolute top-1/2 -translate-y-1/2 left-0 z-10 ... " aria-label="Previous job"> <PiArrowLeft /> </button>
                    <button ref={swiperNextRef} className="absolute top-1/2 -translate-y-1/2 right-0 z-10 ... " aria-label="Next job"> <PiArrowRight /> </button>
                </div>
            </div>

        </section>
    );
};

export default JobsSection;