// components/PodcastPlayerModal.jsx
"use client";

import React from 'react';
import { IoClose } from "react-icons/io5";

const PodcastPlayerModal = ({ videoId, onClose }) => {
  const handleContentClick = (e) => e.stopPropagation();

  if (!videoId) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-80 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-lg bg-black shadow-xl animate-scaleIn overflow-hidden" // Black bg for video feel
        onClick={handleContentClick}
      >
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-opacity hover:opacity-80"
          aria-label="Close player"
        >
          <IoClose size={20} />
        </button>

        {/* Responsive YouTube Embed */}
        <div className="aspect-video"> {/* Maintain 16:9 aspect ratio */}
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`} // Autoplay, hide related videos
            title="Risk Inn Podcast Player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      {/* Animations (same as previous modal) */}
      <style jsx global>{`
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes scaleIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
          .animate-scaleIn { animation: scaleIn 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default PodcastPlayerModal;