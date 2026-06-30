// components/PodcastFeaturedCard.jsx
"use client";

import React from 'react';
import Image from 'next/image'; // Use next/image if using actual thumbnails later
import { BsPlayCircleFill } from "react-icons/bs"; // Play icon
import { PiArrowRight } from "react-icons/pi";
import Link from 'next/link'; // Keep Link if needed for other potential links
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const PodcastFeaturedCard = ({ episode, onPlay }) => {
  if (!episode) return (
    <div className="rounded-lg bg-gray-100 border border-gray-200 p-6 min-h-[300px] flex items-center justify-center text-gray-500">
        Select an episode from the list.
    </div>
  );

  // Handler for both overlay/button click and Watch Now button
  const handlePlayClick = () => {
      if (episode?.youtubeId) {
        onPlay(episode.youtubeId);
      } else {
        console.warn("No YouTube ID found for this episode.");
        // Optionally show a user-friendly message
      }
  };

  return (
    // Main card container
    <div className="md:w-[600px] w-[400px] rounded-lg bg-white border border-gray-200 p-6 shadow-sm flex flex-col h-full podcast-featured-card">
      {/* Top Meta */}
      <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
        <span>Episode {episode.episodeNumber}</span>
        <div className="flex items-center gap-2">
            <span>{episode.host}</span>
            <span>•</span>
            <span>{episode.duration}</span>
        </div>
      </div>

      {/* --- Image/Waveform Area with Overlay --- */}
      {/* Relative container for positioning overlay */}
      <div className="relative w-full h-40 md:h-[250px] my-4 rounded-md overflow-hidden group cursor-pointer" onClick={handlePlayClick}>
          {/* Image/Waveform */}
          {/* Using img tag as before, switch to next/image if needed */}
          <Image
             src={getImageWithCacheBuster(episode.thumbnailUrl || episode.waveformUrl || "/placeholder-waveform.svg")} // Use thumbnail if available, then waveform, then placeholder
             alt={episode.title || "Podcast visual"}
             fill
             priority={true}
             unoptimized={true}
             className='object-cover transition-transform duration-300 group-hover:scale-105' // Image scales on hover
          />
          {/* Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-100  transition-opacity duration-300">
             {/* Play Button */}
             <BsPlayCircleFill className="text-white/80 text-5xl md:text-6xl transform transition-transform duration-300 group-hover:scale-110" />
          </div>
      </div>
      {/* --- End Image/Waveform Area --- */}


      {/* Title & Description */}
      <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">{episode.title}</h3>
      <p className="text-sm text-gray-600 flex-grow mb-6 line-clamp-3">{episode.description}</p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-auto">
          {/* Watch Now Button */}
          <button
            onClick={handlePlayClick} // Use the same handler
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90" // Use primary color
          >
             <BsPlayCircleFill /> Watch Now
          </button>
           {/* Optional Read More / Link */}
           {/* <Link href={`/podcast/${episode.id}`}> ... </Link> */}
      </div>
    </div>
  );
};

export default PodcastFeaturedCard;
