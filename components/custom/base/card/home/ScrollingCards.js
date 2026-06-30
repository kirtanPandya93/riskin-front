// components/ScrollingCards.jsx
"use client";
import React from "react";
import {
    PiExam, // Example FRM Prep
    PiRocketLaunch, // Example Career Accelerator
    PiBriefcase, // Example Talent Placement
    PiChartLineUp // Example Specialized Training
} from "react-icons/pi";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

const cardData = [
    {
        icon: <PiExam className="h-8 w-8  " />,
        title: "⁠Career Accelerator",
        description: "Accelerate your career with expert counseling, interview prep, upskilling, and mentoring, plus Global Careers Club connections to discover opportunities, develop skills, and drive real professional growth.",
        link: "/frm-prep",
    },
    {
        icon: <PiRocketLaunch className="h-8 w-8  " />,
        title: "Timed Testing",
        description: "Ace your FRM, SCR, or RAI exams with our expert-crafted Timed Test Series. Join 18,000+ Risk Inn members for free support!",
        link: "/career-accelerator",
    },
    {
        icon: <PiChartLineUp className="h-8 w-8  " />,
        title: "Certification Pathway",
        description: "Get certified in investment banking with our Investment Banking Intensive (IBI) certification, featuring over 120 hours of live training, plus rankings and spotlight for the top three performers.",
        link: "/career-accelerator",
    },
    {
        icon: <PiBriefcase className="h-8 w-8  " />,
        title: "Recruitment Simplified",
        description: "Connect with top talent. Our platform seamlessly links the right opportunities to the right people, driving success for both!",
        link: "/talent-placement",
    },
    {
        icon: <PiChartLineUp className="h-8 w-8  " />,
        title: "⁠Mentorship & Upskilling",
        description: "Master FRM, RAI, and SCR with expert mentorship from charterholders and top-rated mentors, delivering industry‑focused training in market Risk, Credit Risk, investment banking, Deep Quant Finance (DQF) Certificate, and more.",
        link: "/training",
    },
    {
        icon: <PiBriefcase className="h-8 w-8  " />,
        title: "⁠Global Careers Club",
        description: "Join our Careers Club, a private network of professionals and aspirants for upskilling, collaboration, and dedicated forums on FRM, SCR, RAI, CFA, market and Credit Risk, investment banking and social lounge.",
        link: "/training",
    },
];

const ScrollingCards = () => {
    return (
        <div className="relative flex h-[300px] sm:h-[320px] md:h-[350px] flex-col items-center justify-end overflow-hidden rounded-md antialiased ">
            <InfiniteMovingCards
                items={cardData.map((card, id) => (
                    <div className="flex h-full w-[300px] max-w-xs flex-col justify-between  bg-[#132338] rounded-md bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-10 p-6 shadow-md sm:w-[350px]" key={id}>
                        <div>
                            <div className="mb-4 text-white">{card.icon}</div>
                            <h3 className="mb-2 text-lg font-semibold text-white">{card.title}</h3>
                            <p className="text-sm md:leading-relaxed text-neutral-300 leading-4">{card.description}</p>
                        </div>
                        {/* <Link href={card.link} className="group mt-4 inline-flex items-center text-sm font-medium text-white  transition-colors hover: /80">
                            Learn More
                            <FaArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                        </Link> */}
                    </div>
                ))}
                direction="left" 
                speed="fast" 
            />
        </div>
    );
};

export default ScrollingCards;