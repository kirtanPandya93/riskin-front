// components/custom/course-contact/CourseContactHeader.js
"use client";
import React from 'react';
import Image from 'next/image';
import RiskinnLogo from '../../../public/risk-inn-logo.svg';
import { PiDownloadSimple, PiRocketLaunch, PiArrowRight } from 'react-icons/pi';

const CourseContactHeader = ({ 
  title, 
  mentorInfo, 
  bannerTags, 
  completionAwards,
  onEnrollClick,
  onDownloadClick 
}) => (
  <div className="mb-8 rounded-lg flex flex-col justify-center items-center">
    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 leading-tight text-center">
      {title}
    </h1>
    {mentorInfo && (
      <p className="text-sm text-gray-600 mb-3 italic text-center">{mentorInfo}</p>
    )}
    
    <div className="flex flex-wrap gap-2 mb-2 justify-center">
      {bannerTags?.map((tag, i) => (
        <span key={i} className="text-xs bg-[#00906D]/80 text-white px-2.5 py-1 rounded-full font-medium shadow-sm">
          {tag}
        </span>
      ))}
    </div>
    
    <div className="flex flex-wrap gap-2 justify-center">
      {completionAwards?.map((award, i) => (
        <span key={i} className="text-xs bg-amber-400/20 text-amber-700 px-2.5 py-1 rounded-full font-medium">
          {award}
        </span>
      ))}
    </div>

    {/* CTA Buttons */}
    {/* <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <button
        onClick={onDownloadClick}
        className="flex-1 px-6 py-2.5 bg-white border-2 border-[#00906D] text-[#00906D] rounded-lg font-semibold transition-all duration-300 hover:bg-[#00906D]/5 hover:shadow-md flex items-center justify-center gap-2 group"
      >
        <PiDownloadSimple className="w-5 h-5 group-hover:animate-bounce" />
        <span>Download Brochure</span>
      </button>

      <button
        onClick={onEnrollClick}
        className="flex-1 px-6 py-2.5 bg-[#00906D] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#007A5B] hover:shadow-lg flex items-center justify-center gap-2 group"
      >
        <PiRocketLaunch className="w-5 h-5" />
        <span>Enroll Now</span>
        <PiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div> */}
  </div>
);

export default CourseContactHeader;