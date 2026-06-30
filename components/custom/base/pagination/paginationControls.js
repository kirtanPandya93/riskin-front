// components/PaginationControls.jsx
"use client";

import React from 'react';
import { PiArrowLeft, PiArrowRight } from 'react-icons/pi';

const PaginationControls = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // Basic pagination - shows Prev/Next and current page info
  // Can be expanded to show page numbers
  if (totalPages <= 1) {
      return null; // Don't show if only one page
  }

  return (
    <div className="flex justify-center items-center gap-3 mt-8 py-4 pagination-controls">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="p-2 rounded-full bg-white border border-gray-300 text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 hover:text-[#00906D] transition-colors"
        aria-label="Previous page"
      >
        <PiArrowLeft className="w-5 h-5" />
      </button>
      <span className="text-sm text-gray-700 font-medium">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="p-2 rounded-full bg-white border border-gray-300 text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 hover:text-[#00906D] transition-colors"
        aria-label="Next page"
      >
        <PiArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default PaginationControls;