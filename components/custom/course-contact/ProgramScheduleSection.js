// components/custom/course-contact/ProgramScheduleSection.js
"use client";

import React, { useRef, useEffect } from 'react';
import { PiCalendarDuotone, PiClockDuotone, PiDesktopTowerDuotone, PiVideoDuotone, PiSparkleDuotone } from 'react-icons/pi';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScheduleDetailCard = ({ icon, title, details, delay }) => {
    const cardRef = useRef(null);

    useGSAP(() => {
        gsap.from(cardRef.current, {
            opacity: 0,
            y: 50,
            scale: 0.95,
            duration: 0.5,
            delay: delay * 0.15, // Stagger based on delay prop
            ease: 'power3.out',
            scrollTrigger: {
                trigger: cardRef.current,
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    }, { scope: cardRef });

    return (
        <div ref={cardRef} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200/80 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col items-center text-center h-full">
            {/* <div className="p-4 bg-gradient-to-br from-[#00906D]/10 to-teal-50 rounded-full mb-4 text-[#007A5B]">
                {React.cloneElement(icon, { size: 32, weight: "duotone" })}
            </div> */}
            <h4 className="text-lg font-semibold text-gray-800 mb-2">{title}</h4>
            {details && details.map((detail, index) => (
                <p key={index} className="text-xs text-gray-600 leading-relaxed">{detail}</p>
            ))}
        </div>
    );
};

const ProgramScheduleSection = ({ programScheduleHeader, programScheduleSchema }) => {
    const sectionRef = useRef(null);

    const scheduleData = [
        {
            icon: <PiClockDuotone />,
            title: "Flexible Timings",
            details: ["Weekend Classes (Sat-Sun)", "7 PM - 10 PM IST", "3 hours per intensive session"],
        },
        {
            icon: <PiDesktopTowerDuotone />,
            title: "Tech Setup",
            details: ["Zoom Account Required", "Active & Stable Internet", "Headset/Mic Recommended"],
        },
        {
            icon: <PiVideoDuotone />,
            title: "Session Recordings",
            details: ["All sessions recorded", "Available for review 24/7", "(Non-downloadable for IP protection)"],
        }
    ];

    useGSAP(() => {
        gsap.from(sectionRef.current.querySelector('.section-title'), {
            opacity: 0,
            y: -30,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.section-title'),
                start: 'top 90%',
                toggleActions: 'play none none none',
            }
        });
    }, { scope: sectionRef });


    return (
        <section ref={sectionRef} className="py-12 md:py-16 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-12">
                    <h2 className="section-title text-2xl md:text-3xl font-bold text-gray-800 relative inline-block pb-2">
                        {programScheduleHeader ? programScheduleHeader?.heading : "Program Schedule & Logistics"}
                        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-transparent via-[#00906D] to-transparent"></span>
                    </h2>
                    {(programScheduleHeader?.subHeading) && (
                        <p className="text-base md:text-lg text-gray-600">
                            {programScheduleHeader?.subHeading || ""}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {programScheduleSchema && programScheduleSchema.map((item, index) => {
                        return (
                        <div key={index}>
                            {
                                item?.isActive &&
                                <ScheduleDetailCard
                                    key={index}
                                    icon={item?.icon}
                                    title={item?.heading}
                                    details={item?.subHeading}
                                    delay={index}
                                />
                            }
                        </div>
                    )})}
                </div>

                {/* <div className="mt-10 text-center">
                    <div className="inline-flex items-center gap-2 p-4 bg-white border border-dashed border-[#00906D]/50 rounded-lg shadow-sm text-sm text-gray-700">
                        <PiSparkleDuotone className="text-[#00906D] text-xl" />
                        <span>All sessions are designed for interactive learning and practical application.</span>
                    </div>
                </div> */}
            </div>
        </section>
    );
};

export default ProgramScheduleSection;