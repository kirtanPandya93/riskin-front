// components/NewsFlashSection.jsx
"use client";

import React, { useRef } from 'react';
import { PiSpeakerHigh } from 'react-icons/pi'; // Icon for header

// --- GSAP Optional ---
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards';
import NewsFlashCard from '../base/card/home/NewsFlashCard';
gsap.registerPlugin(ScrollTrigger);

const newsFlashData = [
    {
        id: 'nf1',
        type: 'Course',
        date: '2025-06-09', // <<< ADD Date (YYYY-MM-DD format is good for parsing)
        heading: 'FRM Part I: LIVE Mentorship', // <<< ADD Heading
        // subheading: 'Starting May 5th!', // <<< ADD Subheading
        text: '210+ hours of live video lessons, timed mocks, weekend workshops, club membership, and daily doubt‑resolution, starts 9th June 2025. Enroll today!', // <<< Existing text becomes main body
        // link: { href: '/test-series/frm-part-2', text: 'Learn More' }
    },
    {
        id: 'nf2',
        type: 'Job',
        // date: '2025-04-17',
        heading: 'Senior ECL Implementation Role in Mumbai',
        // subheading: 'Top Investment Bank - Mumbai',
        text: 'Lead IFRS 9/PD‑LGD‑EAD projects with 6-8 years’ ECL product experience. Up to ₹45 LPA. DM us now to join the selection process!',
        link: { href: 'https://form.jotform.com/242388445023456', text: 'See Job' }
    },
    {
        id: 'nf3',
        type: 'Upskiling',
        // date: '2025-04-16',
        heading: 'Credit Risk Upskilling',
        // subheading: 'Navigating Ethical Dilemmas',
        text: 'Master Credit Risk Modeling, IFRS 9, PD/LGD/EAD, Stress Testing, Regulatory Frameworks & More. Get in touch today ',
        link: { href: 'https://bit.ly/4b8JeI0', text: 'Register Now' }
    },
    {
        id: 'nf4',
        type: 'Course',
        date: '2025-06-09',
        heading: 'FRM 1 Exclusive Guided Prep',
        // subheading: 'Scheduled Sunday 2 AM - 4 AM IST',
        text: 'Get access to Risk Inn Mentorship in both Peer Groups and 1:1 Settings with Mentor at Special Prices.',
        link: { href: 'https://form.jotform.com/duttripul7/Certification-Mentorship-student', text: 'Register Now' }
    },
    {
        id: 'nf5',
        type: 'Course',
        date: '2025-06-09',
        heading: 'Credit Risk Bootcamp Enrollment',
        subheading: 'Special Exclusive Offer for Limited Time Starts!',
        text: 'Final call to join the intensive Credit Risk Modeling Bootcamp. Enhance your skills today.',
        link: { href: 'https://bit.ly/4b8JeI0', text: 'Enroll Now' }
    },
    {
        id: 'nf6',
        type: 'Course',
        date: '2025-06-09',
        heading: 'Timed Mocks with Ranking Launching Soon',
        // subheading: 'With Sudhanshu Kanwar',
        text: 'Get early access to Risk Inn Timed Mocks for FRM, RAI, SCR by signing up.',
        // link: { href: '/mentorship', text: 'Book Slot' }
    },
    // Add more news items...
];

const NewsFlashSection = () => {
    const sectionRef = useRef(null);

    // GSAP Animation for Header (Optional)
    useGSAP(() => {
        gsap.from(sectionRef.current.querySelectorAll('.section-header > *'), {
            opacity: 0, y: 30, duration: 0.6, stagger: 0.2,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.section-header'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
        // Note: Animating the InfiniteMovingCards container itself might conflict
        // with its internal animations. Best to let it handle its own entrance.
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-12 lg:py-16 bg-[#00906D]/5 w-full overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="section-header mb-6 text-center max-w-xl mx-auto">
                    <span className="inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        <PiSpeakerHigh /> News Flash
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                        Latest Updates & Announcements
                    </h2>
                    {/* Optional subtitle */}
                    {/* <p className="text-sm text-gray-600 mt-2">
                       Stay informed about new courses, job opportunities, and events at Riskinn.
                    </p> */}
                </div>

                {/* Infinite Moving Cards */}
                <InfiniteMovingCards
                    items={newsFlashData.map((item) => (
                        // Render the card component for each item
                        <NewsFlashCard key={item.id} item={item} />
                    ))}
                    direction="left"
                    speed="fast"    // "slow", "normal", "fast"
                    pauseOnHover={true}
                // Style the container if needed
                // className="h-[100px]" // Example: Constrain height if cards are short
                />

            </div>
        </section>
    );
};

export default NewsFlashSection;