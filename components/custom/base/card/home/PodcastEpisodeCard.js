// components/PodcastEpisodeCard.jsx
"use client";

import React from 'react';
import Image from 'next/image';
import { PiArrowRight } from "react-icons/pi";
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const PodcastEpisodeCard = ({ episode, onSelect, isSelected }) => {
  return (
    <button
      onClick={() => onSelect(episode)}
      // Updated Theme: Light background, primary border/bg on select
      className={`group flex items-center w-full gap-4 p-3 rounded-lg text-left  transition-colors duration-200 ${
        isSelected
          ? ' bg-[#00906D]/5 shadow-sm border' // Highlight selected
          : 'border-gray-200 bg-white hover:border-gray-300 border hover:bg-gray-50' // Default and hover
      }`}
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0 w-16 h-16 rounded-md overflow-hidden">
        <Image src={getImageWithCacheBuster(episode.thumbnailUrl)} alt={episode.title} fill priority={true} unoptimized={true} className='object-cover' />
      </div>
      {/* Details */}
      <div className="flex-grow">
         {/* Updated Theme: Darker text */}
        <h4 className={`text-sm font-semibold mb-1 ${isSelected ? 'text-[#00906D]' : 'text-gray-800 group-hover:text-gray-900'}`}>
            {episode.title}
        </h4>
        <p className="text-xs text-gray-500">
          Ep. {episode.episodeNumber} • {episode.host}
        </p>
      </div>
      {/* Arrow Icon */}
       {/* Updated Theme: Primary color accent */}
      <div className={`flex-shrink-0 ml-auto p-2 rounded-full transition-colors ${isSelected ? 'bg-[#00906D]/10 text-[#00906D]' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200 group-hover:text-gray-700'}`}>
          <PiArrowRight className="w-4 h-4" />
      </div>
    </button>
  );
};

export default PodcastEpisodeCard;