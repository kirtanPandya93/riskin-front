// components/TeamMemberModal.jsx
"use client";

import React from 'react';
import Image from 'next/image';
import { IoClose } from "react-icons/io5";
// Import icons for social links if needed
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { MdOutlineEmail } from 'react-icons/md';


const TeamMemberModal = ({ member, onClose }) => {
    const handleContentClick = (e) => {
        e.stopPropagation();
    };

    if (!member) return null;

    return (
        // Overlay
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#0000003c] bg-opacity-60 p-4 backdrop-blur-sm animate-fadeIn h-[100vh] w-[100%]"
            onClick={onClose}
        >
            {/* Modal Content Box - increased max-width and added max-height */}
            <div
                className="relative w-[100%] max-w-3xl md:max-w-[70%] rounded-lg bg-white shadow-xl animate-scaleIn overflow-hidden flex flex-col max-h-[90vh] md:h-[70vh]" // Use flex-col for height management
                onClick={handleContentClick}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition-colors hover:bg-gray-300" // Adjusted styling
                    aria-label="Close modal"
                >
                    <IoClose size={20} />
                </button>

                {/* Modal Body - Scrollable */}
                <div className="flex flex-col md:flex-row gap-6 p-6 md:p-[70px] overflow-y-auto md:h-[100%]"> {/* Added overflow-y-auto */}
                    {/* Left Column: Image */}
                    <div className="w-[100%] md:w-1/3 flex-shrink-0 md:h-[100%]">
                        <div className="relative aspect-square rounded-lg overflow-hidden shadow-md w-[100%]  md:h-[100%]"> {/* Use aspect-ratio for consistent shape */}
                            <Image
                                src={member.imageUrl}
                                alt={member.name}
                                layout="fill"
                                objectFit="cover"
                                className="grayscale-0" // No grayscale in modal
                            />
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="w-full md:w-2/3">
                        {/* Name */}
                        <h2 className="text-2xl md:text-[54px] font-bold text-gray-900 mb-1">
                            {member.name}
                        </h2>

                        {/* Title & Socials/Contact Row */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mb-3">
                            <span className="font-medium text-[#00906D]">{member.title}</span>

                            {/* Optional Email */}
                            {member.email && (
                                <a href={`mailto:${member.email}`} className="flex items-center gap-1 hover:text-[#00906D] transition-colors" title={member.email}>
                                    <MdOutlineEmail className="w-4 h-4" />
                                    {/* <span className="hidden sm:inline">Email</span> */}
                                </a>
                            )}
                            {/* Optional Social Links */}
                            {member.socials?.linkedin && (
                                <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#00906D] transition-colors" title="LinkedIn Profile">
                                    <FaLinkedinIn className="w-4 h-4" />
                                </a>
                            )}
                            {member.socials?.twitter && (
                                <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-[#00906D] transition-colors" title="Twitter Profile">
                                    <FaTwitter className="w-4 h-4" />
                                </a>
                            )}
                            {/* Add other social links as needed */}
                        </div>

                        {/* Separator */}
                        <hr className="my-3 border-gray-200" />

                        {/* Secondary Title */}
                        {member.secondaryTitle && (
                            <h3 className="text-md  font-semibold text-gray-700 mb-3">
                                {member.secondaryTitle}
                            </h3>
                        )}

                        {/* Bio / Description */}
                        {/* whitespace-pre-line respects newline characters for paragraphs */}
                        <div className="text-sm md:text-[18px] text-gray-600 space-y-3 whitespace-pre-line">
                            {member.bio || 'No additional details available.'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Keep animations if desired */}
            <style jsx global>{`
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
          .animate-scaleIn { animation: scaleIn 0.2s ease-out forwards; }
      `}</style>
        </div>
    );
};

export default TeamMemberModal;