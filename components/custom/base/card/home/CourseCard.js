// components/CourseCard.jsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiStarFill, PiUserCircle } from 'react-icons/pi'; // Icons
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const CourseCard = ({ course }) => {
  // Helper to format price
  const formatPrice = (price) => {
    if (!price) return null;
    if (price.current === 'Free') return <span className="text-lg font-bold text-[#00906D]">Free</span>;

    return (
      <div className="text-right">
        <span className="text-lg font-bold text-[#00906D]">₹{price.current.toFixed(2)}</span>
        {price.original && (
          <span className="ml-2 text-sm text-gray-400 line-through">₹{price.original.toFixed(2)}</span>
        )}
      </div>
    );
  };

  return (
    <Link href={course.href || '#'} legacyBehavior className='w-[750px]'>
      <a className="group block h-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md w-[100%]">
        {/* Image */}
        <div className="relative w-full h-40 overflow-hidden">
          <Image
            src={getImageWithCacheBuster(course.imageUrl || '/courses/placeholder-course.jpg')}
            alt={course.title}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-300 group-hover:scale-105"
            priority={true}
            unoptimized={true}
          />
          {/* Category Tags */}
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {course.categories?.slice(0, 2).map((cat) => ( // Show max 2 categories
              <span key={cat} className="rounded bg-[#00906D]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#00906D] backdrop-blur-sm">
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col h-[calc(100%-10rem)] w-[100%]"> {/* Adjust height calculation based on image height (h-40 = 10rem) */}
            {/* Rating */}
             {course.rating && (
                <div className="mb-1 flex items-center gap-1 text-xs text-amber-500">
                    <PiStarFill />
                    <span className="font-semibold text-gray-700">{course.rating.toFixed(1)}</span>
                    {/* Optional: Review Count */}
                    {/* <span className="text-gray-400">(120)</span> */}
                </div>
             )}
          <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2 flex-grow group-hover:text-[#00906D]">
            {course.title}
          </h3>

          {/* Instructor */}
          {course.instructor && (
            <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
              {course.instructor.avatarUrl ? (
                 <Image src={course.instructor.avatarUrl} alt={course.instructor.name} width={20} height={20} className="rounded-full object-cover"/>
              ) : (
                 <PiUserCircle className="w-5 h-5 text-gray-400"/>
              )}
              <span>{course.instructor.name}</span>
            </div>
          )}

          {/* Meta & Price */}
          <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
             {/* Optional Meta */}
             {/* <div className="flex items-center gap-2 text-xs text-gray-400">
                 <span><PiUsers /> {course.metadata?.students || 0}</span>
                 <span><PiBookOpen /> {course.metadata?.lessons || 0}</span>
             </div> */}
             <div className="flex-grow"></div> {/* Spacer */}
             {formatPrice(course.price)}
          </div>
        </div>
      </a>
    </Link>
  );
};

export default CourseCard;