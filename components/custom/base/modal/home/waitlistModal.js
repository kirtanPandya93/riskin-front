"use client";

import React from 'react';
import Link from 'next/link';
import { IoClose } from 'react-icons/io5';
import { PiBellRinging, PiRocketLaunch, PiArrowRight } from 'react-icons/pi'; // Example icons

const WaitlistModal = ({ onClose }) => {
    const handleContentClick = (e) => {
        e.stopPropagation();
    };

    return (
        // Overlay
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-60 p-4 backdrop-blur-sm animate-fadeIn"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-md rounded-xl bg-gradient-to-br from-[#00906D]/50 via-[#dbdbdb] to-[#00906D]/50 p-6 pt-8 shadow-xl animate-scaleIn text-center border border-gray-200"
                onClick={handleContentClick}
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-colors hover:bg-gray-300 hover:text-gray-900"
                    aria-label="Close modal"
                >
                    <IoClose size={18} />
                </button>

                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#00906D]/10 text-[#00906D]">
                    <PiBellRinging size={40} weight="light" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Unlock Full Access!
                </h2>

                <p className="text-sm text-gray-600 mb-6 px-4">
                    Join the Risk Inn community to access exclusive job postings, get notified about new courses & bootcamps, and accelerate your career.
                </p>

                <Link href="/join" >
                    <div
                        onClick={onClose}
                        className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-lg bg-[#00906D] text-white text-base font-semibold transition-all hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Join the Waitlist (Sign Up)
                        <PiArrowRight />
                    </div>
                </Link>
            </div>

            <style jsx global>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                .animate-fadeIn { animation: fadeIn 0.25s ease-out forwards; }
                .animate-scaleIn { animation: scaleIn 0.25s ease-out forwards; }
            `}</style>
        </div>
    );
};

export default WaitlistModal;