// components/UpskillingDetailModal.jsx
"use client";

import React from 'react';
import { IoClose } from "react-icons/io5";
import { PiArrowRight } from "react-icons/pi";
import Link from 'next/link';

const UpskillingDetailModal = ({ program, onClose }) => {
  const handleContentClick = (e) => e.stopPropagation();

  if (!program) return null;

  return (
    // Overlay
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-70 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      {/* Modal Content Box */}
      <div
        className="relative w-full max-w-2xl rounded-lg bg-white shadow-xl animate-scaleIn overflow-hidden flex flex-col max-h-[90vh]"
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
        <div className="p-6 md:p-8 overflow-y-auto">
           {/* Title */}
           <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                {program.title}
            </h2>

            {/* Description */}
            {/* Apply prose for nice typography, handle newlines */}
            <div className="prose prose-sm sm:prose-base max-w-none text-gray-700 whitespace-pre-line">
                {program.fullDescription || "Details coming soon."}
            </div>

            {/* Jotform Link/Button */}
            {program.jotformUrl && program.jotformUrl !== '#' && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                    <Link href={program.jotformUrl} legacyBehavior>
                        <a
                         target="_blank" // Open Jotform in new tab
                         rel="noopener noreferrer"
                         className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2"
                        >
                           Register Your Interest <PiArrowRight />
                         </a>
                    </Link>
                </div>
            )}
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
          .animate-scaleIn { animation: scaleIn 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default UpskillingDetailModal;