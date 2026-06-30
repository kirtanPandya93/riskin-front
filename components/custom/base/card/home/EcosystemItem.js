// components/EcosystemItem.jsx (adjust path as needed)
"use client";

import React from 'react';
import { PiCheckCircleFill } from 'react-icons/pi'; // Icon for detail list

const EcosystemItem = ({ item }) => {
  return (
    // Main container for one ecosystem item
    // Using flex for the two-column layout on medium screens and up
    <div className="ecosystem-item flex flex-col md:flex-row md:gap-8 py-6">

      {/* Left Column: Title and Purpose */}
      <div className="md:w-5/12 flex-shrink-0 mb-4 md:mb-0">
        <div className="flex items-center mb-2">
          {/* Accent Bar */}
          <span className="block w-1 h-5 bg-[#00906D] rounded-full mr-2"></span>
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
        </div>
        {/* Purpose */}
        <p className="text-sm text-gray-600 leading-relaxed">
          <span className="font-medium text-gray-700">Purpose:</span> {item.purpose}
        </p>
      </div>

      {/* Optional: Vertical Separator for Desktop (visible on md and up) */}
      <div className="hidden md:flex justify-center items-stretch">
        <div className="border-l border-[#00906D]/30 h-auto"></div>
      </div>

      {/* Right Column: Details List */}
      <div className="md:w-7/12 flex-shrink-0 md:pl-8">
        <ul className="space-y-2">
          {item.details.map((detail, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-gray-700">
              <PiCheckCircleFill className="w-4 h-4 text-[#00906D] flex-shrink-0 mt-0.5" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default EcosystemItem;
