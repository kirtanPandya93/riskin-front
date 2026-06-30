"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PiArrowRight } from 'react-icons/pi';
import { convertToDirectGoogleDriveImageUrl } from '@/utils/imageUtils';

// Using a simplified card structure for "Read Next"
const ReadNextCard = ({ paper }) => {
    if (!paper) return null;
    return (
        <Link href={`/research/${paper?.slug}`} legacyBehavior>
            <a className="block group bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200/80">
                {paper.imageUrl && (
                    <div className="relative w-full h-32 sm:h-36 md:h-40">
                        <Image
                            src={convertToDirectGoogleDriveImageUrl(paper.imageUrl)} // Request smaller image
                            alt={paper.title || 'Related research paper'}
                            layout="fill"
                            objectFit="cover"
                            className="transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                )}
                <div className="p-4">
                    {paper.categoryTags && paper.categoryTags.length > 0 && (
                        <span className="text-[10px] uppercase font-semibold bg-[#00906D]/10 text-[#00906D] px-1.5 py-0.5 rounded mb-1 inline-block">
                            {paper.categoryTags[0]}
                        </span>
                    )}
                    <h4 className="text-sm font-semibold text-gray-800 group-hover:text-[#007a5c] line-clamp-2 leading-tight">
                        {paper.title}
                    </h4>
                    {/* Optional: Add author/date if design allows */}
                    {/* <p className="text-xs text-gray-500 mt-1 line-clamp-1">By {paper.author}</p> */}
                </div>
            </a>
        </Link>
    );
};

const ReadNextSection = ({ relatedPapers }) => {
    if (!relatedPapers || relatedPapers.length === 0) {
        return null; // Don't render if no related papers
    }

    return (
        <section className="py-12 md:py-16 bg-gray-100"> {/* Slightly different background for separation */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 md:mb-8 text-center sm:text-left">
                    Read Next
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {relatedPapers.slice(0, 3).map(paper => ( // Show up to 3 related papers
                        <ReadNextCard key={paper.id} paper={paper} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ReadNextSection;
