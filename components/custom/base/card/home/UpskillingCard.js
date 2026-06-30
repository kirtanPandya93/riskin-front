"use client";

import React from 'react';
import Image from 'next/image';
import { PiMedal, PiUserGear, PiTimer, PiSparkle, PiTag, PiClockClockwise } from 'react-icons/pi';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const tagStyles = {
  DEFAULT: { icon: PiTag, classes: 'bg-gray-400 text-white' },
  DISCOUNT: { icon: PiTimer, classes: 'bg-blue-500 text-white' },
  AWARD: { icon: PiMedal, classes: 'bg-amber-400 text-black' },
  EXPERT: { icon: PiUserGear, classes: 'bg-gray-500 text-white' },
  NEW: { icon: PiSparkle, classes: 'bg-green-500 text-white' },
};

const getTagStyle = (tagString = '') => {
  const lowerTag = tagString.toLowerCase();
  if (lowerTag.includes('off') || lowerTag.includes('discount') || lowerTag.includes('limited')) return tagStyles.DISCOUNT;
  if (lowerTag.includes('award')) return tagStyles.AWARD;
  if (lowerTag.includes('expert')) return tagStyles.EXPERT;
  if (lowerTag.includes('new')) return tagStyles.NEW;
  return tagStyles.DEFAULT; 
};


const UpskillingCard = ({ program, onOpenModal }) => {
  return (
    <div
      onClick={() => onOpenModal(program)}
      data-program-id={program.id}
      className="upskilling-card-trigger group block h-full cursor-pointer overflow-hidden rounded-lg border border-gray-200/80 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
    >
      <div className="relative w-full h-100 md:h-100 overflow-hidden bg-gray-50">
        <Image
          src={getImageWithCacheBuster(program.imageUrl || '/courses/placeholder-course.jpg')}
          alt={program.title}
          layout="fill"
          objectFit="contain"
          priority={true}
          unoptimized={true}
          className="transition-transform duration-300 group-hover:scale-105"
        />

        {Array.isArray(program.tags) && program.tags.length > 0 && (
          <div className="absolute bottom-2 left-2 z-10 flex flex-col items-start gap-1">
            {program.tags.map((tagText, index) => {
              const style = getTagStyle(tagText);
              const Icon = style.icon;
              return (
                <span
                  key={index}
                  className={`inline-flex items-center gap-1 rounded ${style.classes} px-1.5 py-0.5 text-[14px] font-bold uppercase tracking-wider shadow`}
                >
                  <Icon weight="fill" className="w-2.5 h-2.5" />
                  {tagText}
                </span>
              );
            })}
          </div>
        )}
      {program && program?.discountEndingText && (
            <div className="absolute top-2 left-2 z-10">
                <span
                    className="inline-flex items-center gap-1.5 rounded bg-red-600 px-2 py-1 text-[14px] font-bold tracking-wide text-white shadow-md animate-pulse" 
                >
                    <PiClockClockwise weight="bold" className="w-5 h-5"/>
                    {program?.discountEndingText}
                </span>
            </div>
        )}
      </div>


      <div className="p-4">
        <h3 className="text-md sm:text-md font-semibold text-gray-800 mb-1 line-clamp-2 group-hover:text-[#00906D] transition-colors">
          {program.title}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2 w-[400px]">
          {program.shortDescription}
        </p>
      </div>
    </div>
  );
};

export default UpskillingCard;
