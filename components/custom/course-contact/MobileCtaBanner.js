// components/custom/course-contact/MobileCtaBanner.js
"use client";

import Image from 'next/image';
import React from 'react';
import { PiPhoneCall, PiArrowDown } from 'react-icons/pi';

const MobileCtaBanner = ({ onScrollToForm }) => {
    return (
        <div className="lg:hidden block w-full bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-200 shadow-lg rounded-md">
            <button
                onClick={onScrollToForm}
                className="w-full flex items-center justify-between px-4 py-3 group"
            >
                <div className="flex items-center gap-3">
                    {/* Counsellor Image */}
                    <div className="relative w-34 h-24 rounded-full overflow-hidden border-2 border-white shadow-md">
                        <Image
                            src="/homepage/adBanner/councellor_courses.jpg"
                            alt="Career Counsellor"
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="text-left">
                        <span className="font-bold text-xl text-gray-800 block">
                            Connect with a Counsellor Now
                        </span>
                        {/* <span className="text-xs text-gray-700">
                            Get personalized guidance
                        </span> */}
                    </div>
                </div>

                <PiArrowDown className="text-2xl text-gray-800 group-hover:translate-y-1 transition-transform animate-bounce" />
            </button>
        </div>
    );
};

export default MobileCtaBanner;