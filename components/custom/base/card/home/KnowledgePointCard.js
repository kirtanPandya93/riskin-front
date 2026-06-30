"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaLinkedin } from 'react-icons/fa';
import { PiArrowRight, PiGlobeHemisphereWest } from 'react-icons/pi';

import RiskinnLogo from "../../../../../public/risk-inn-logo.jpeg";

const KnowledgePointCard = ({ point, onOpenModal }) => {
    return (
        <div
            onClick={() => onOpenModal(point)}
            className="knowledge-point-card flex flex-col h-full rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md overflow-hidden"
        >

            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                <Link href="/" aria-label="Riskinn Profile">
                    <Image
                        src={RiskinnLogo}
                        alt="Riskinn Logo"
                        width={40}
                        height={40}
                        className="rounded-full flex-shrink-0"
                    />
                </Link>
                <div className="flex-grow">
                    <p className="text-sm font-semibold text-gray-800 leading-tight">
                        <Link href="/" className="hover:underline">Risk Inn</Link>
                    </p>
                    <p className="text-xs text-gray-500 leading-tight">
                        Financial Research & Insights
                    </p>
                    {/* Optional Time */}
                    {/* <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">2d • <PiGlobeHemisphereWest/></p> */}
                </div>
            </div>

            {/* --- ADDED Image Section --- */}
            {/* Conditionally render only if imageUrl exists */}
            {point.imageUrl && (
                <div className="relative w-full aspect-video bg-gray-100">
                    <Image
                        src={point.imageUrl}
                        alt={point.title || 'Knowledge Point Visual'}
                        layout="fill"
                        objectFit="cover"
                    />
                </div>
            )}

            <div className={`px-4 flex-grow ${point.imageUrl ? 'pt-3' : 'pt-4'}`}>
                {point.title && (
                    <h3 className="text-md font-semibold text-gray-800 mb-2">
                        {point.title}
                    </h3>
                )}
                <p className={`text-sm text-gray-700 mb-4 ${point.imageUrl ? 'line-clamp-4' : 'line-clamp-6'}`}> {/* Fewer lines if image takes space */}
                    {point.summary}
                </p>
            </div>

            <div className="px-4 pb-3 pt-2 mt-auto">
                <p className="text-[11px] text-gray-400 mb-1.5 italic">
                    Check for Article Source on LinkedIn
                </p>
                <a
                    href={point.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00906D] hover:underline group"
                >
                    Join the Discussion on LinkedIn
                    <FaLinkedin className="w-3.5 h-3.5" />
                </a>
            </div>
        </div>
    );
};

export default KnowledgePointCard;