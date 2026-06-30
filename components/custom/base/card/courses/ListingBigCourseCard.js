// components/ListingBigCourseCard.jsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiStarFill, PiStarHalfFill, PiStar, PiUsers, PiBookOpenText } from 'react-icons/pi';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

// RatingStars helper component (can be reused or defined here)
const RatingStars = ({ rating = 0 }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.4;
    const emptyStars = Math.max(0, 5 - fullStars - (halfStar ? 1 : 0));
    return (
        <div className="flex items-center text-amber-400">
            {[...Array(fullStars)].map((_, i) => <PiStarFill key={`full-${i}`} className="w-4 h-4" />)}
            {halfStar && <PiStarHalfFill key="half" className="w-4 h-4" />}
            {[...Array(emptyStars)].map((_, i) => <PiStar key={`empty-${i}`} className="w-4 h-4" />)}
        </div>
    );
};

const ListingBigCourseCard = ({ course }) => {
    const formatPrice = (price) => {
        if (!price) return null;
        if (price.priceType === 'Free') return <span className="text-lg font-bold text-[#00906D]">Free</span>;
        const formatCurrency = (value) => typeof value === 'number' ? `₹${value.toFixed(2)}` : value;
        return (
            <div className="text-right">
                <span className="text-lg font-bold text-gray-800">{formatCurrency(price.priceValue)}</span>
                {price.original && (
                <span className="ml-2 text-sm text-gray-400 line-through">{formatCurrency(price.priceValue)}</span>
                )}
            </div>
        );
    };

    return (
        <Link href={course.href || '#'} legacyBehavior>
            <a className="group flex flex-col h-[100%] sm:flex-row items-center w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">

                {/* Image Section (Left) */}
                <div className="relative w-full sm:w-48 md:w-56 flex-shrink-0 h-48 sm:h-full self-stretch"> {/* Fixed width on desktop, full on mobile */}
                    <Image
                        src={getImageWithCacheBuster(course.imageUrl || '/courses/placeholder-course.jpg')}
                        alt={course.title || 'Course image'}
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-300 group-hover:scale-105"
                        priority={true}
                        unoptimized={true}
                    />
                    {/* Category Tag */}
                    {course.categories?.[0] && (
                        <span className="absolute top-2 left-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm z-10">
                            {course.categories[0]}
                        </span>
                    )}
                </div>

                {/* Content Section (Right) */}
                <div className="p-4 sm:p-5 flex flex-col flex-grow self-stretch justify-between"> {/* Use flex-grow and justify-between */}
                    <div> {/* Top content block */}
                        {/* Metadata */}
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                            {course.metadata?.students !== undefined && (
                                <span className="inline-flex items-center gap-1"><PiUsers /> {course.metadata.students} Students</span>
                            )}
                            {course.metadata?.lessons !== undefined && (
                                <span className="inline-flex items-center gap-1"><PiBookOpenText /> {course.metadata.lessons} Lessons</span>
                            )}
                        </div>

                        {/* Title */}
                        <h3 className="text-md lg:text-lg font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-[#00906D] transition-colors">
                            {course.title}
                        </h3>

                        {/* Description (Optional - Added based on image) */}
                        {course.description && (
                            <p className="text-xs text-gray-500 line-clamp-2 my-1">
                                {course.description} {/* You might need a short description field */}
                            </p>
                        )}

                        {/* Instructor */}
                        {course.instructor?.name && (
                            <p className="text-xs text-gray-500 mb-3">
                                - {course.instructor.name}
                            </p>
                        )}
                    </div>

                    <div> {/* Bottom content block */}
                        {/* Rating & Price Row */}
                        <div className="flex items-center justify-between pt-2 mt-2 border-t border-gray-100">
                            <RatingStars rating={course.rating} />
                            {formatPrice(course)}
                        </div>
                    </div>
                </div>
            </a>
        </Link>
    );
};

export default ListingBigCourseCard;