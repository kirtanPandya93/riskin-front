// components/KnowledgePointModal.jsx
"use client";

import React from 'react';
import Image from 'next/image';
import { IoClose } from "react-icons/io5";
import { FaLinkedin } from 'react-icons/fa';
// Removed RiskinnLogo import

const KnowledgePointModal = ({ point, onClose }) => {
    const handleContentClick = (e) => e.stopPropagation();

    if (!point) return null;

    return (
        // Overlay
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-70 p-4 backdrop-blur-sm animate-fadeIn"
            onClick={onClose}
        >
            {/* Modal Content Box */}
            <div
                className="relative w-full max-w-2xl rounded-lg bg-white shadow-xl animate-scaleIn overflow-hidden flex flex-col max-h-[90vh]" // Max height to prevent overflow
                onClick={handleContentClick}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition-colors hover:bg-gray-300"
                    aria-label="Close modal"
                >
                    <IoClose size={20} />
                </button>

                {/* Modal Body - Scrollable */}
                {/* This div handles scrolling if content exceeds max-h */}
                <div className="overflow-y-auto">
                    {/* Image (Top) */}
                    {point.imageUrl && (
                        <div className="relative w-full aspect-video bg-gray-100 border-b border-gray-200">
                            <Image
                                src={point.imageUrl}
                                alt={point.title || 'Knowledge Point Visual'}
                                layout="fill"
                                objectFit="cover"
                            />
                        </div>
                    )}

                    {/* Content Area */}
                    <div className="p-6 md:p-8"> {/* Consistent padding */}
                        {/* Heading */}
                        {point.title && (
                            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 leading-snug">
                                {point.title}
                            </h2>
                        )}

                        {/* Summary Text */}
                        {/* Ensure no line-clamp class is applied here */}
                        {/* prose classes handle typography, max-w-none removes width limit */}
                        <div className="prose prose-sm sm:prose-base max-w-none text-gray-700 prose-headings:font-semibold prose-headings:text-gray-800 prose-p:mb-4 prose-p:leading-relaxed whitespace-pre-line">
                             {/* Render the full summary directly */}
                             {point.summary || "Summary not available."}
                             {/* NOTE: If summary is HTML, use dangerouslySetInnerHTML cautiously */}
                        </div>

                        {/* Footer: LinkedIn Button */}
                        <div className="mt-6 pt-5 border-t border-gray-200 text-right">
                            <a
                                href={point.linkedInUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2"
                            >
                                Join the Discussion on LinkedIn
                                <FaLinkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
                 {/* --- End Modal Body --- */}
            </div>

            {/* Keyframe Animations */}
            <style jsx global>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
                .animate-scaleIn { animation: scaleIn 0.2s ease-out forwards; }
            `}</style>
        </div>
    );
};

export default KnowledgePointModal;