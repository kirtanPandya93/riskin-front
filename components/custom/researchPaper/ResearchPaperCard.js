// components/custom/research/ResearchPaperCard.js
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowRight, PiTag } from 'react-icons/pi';
import { convertToDirectGoogleDriveImageUrl } from '@/utils/imageUtils';

const ResearchPaperCard = ({ paper }) => {
  if (!paper) return null;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200/80 hover:shadow-xl transition-shadow duration-300 ease-in-out flex flex-col h-full">
      {paper.imageUrl && (
        <Link href={`/research/${paper.slug}`} legacyBehavior>
          <a className="block relative w-full h-48 sm:h-56 group">
            <Image
              src={convertToDirectGoogleDriveImageUrl(paper.imageUrl)} // Request a slightly smaller image for cards
              alt={paper.title || 'Research Paper Image'}
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-75 group-hover:opacity-50 transition-opacity duration-300"></div>
            {paper.categoryTags && paper.categoryTags.length > 0 && (
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                {paper.categoryTags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-[10px] uppercase font-semibold bg-[#00906D]/80 text-white px-2 py-0.5 rounded-sm backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </a>
        </Link>
      )}
      <div className="p-5 flex flex-col flex-grow">
        <div>
          <p className="text-xs text-gray-500 mb-1">
            By <span className="font-medium text-gray-700">{paper.author || 'RiskInn Team'}</span> on {paper.date || 'N/A'}
          </p>
          <Link href={`/research/${paper.slug}`} legacyBehavior>
            <a className="block mb-2">
              <h3 className="text-lg font-bold text-gray-800 hover:text-[#00906D] transition-colors duration-200 line-clamp-2">
                {paper.title || 'Untitled Research Paper'}
              </h3>
            </a>
          </Link>
          <p className="text-sm text-gray-600 line-clamp-3 mb-4">
            {paper.excerpt || 'No excerpt available.'}
          </p>
        </div>
        <div className="mt-auto">
          <Link href={`/research/${paper.slug}`} legacyBehavior>
            <a className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00906D] hover:text-[#007a5c] transition-colors group">
              Discover More
              <PiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResearchPaperCard;
