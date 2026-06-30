// components/CourseSidebarCard.jsx
"use client"; // May need client interactivity later for buttons

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    PiHeart, PiShareNetwork, PiGauge, PiClock, PiBookOpenText,
    PiPuzzlePiece, PiTag, PiTranslate, PiArrowRight
} from 'react-icons/pi'; // Icons

// Helper to format price (reuse or define here)
const formatPrice = (price) => {
    if (!price) return <span className="text-lg font-bold text-gray-800">-</span>;
    if (price.current === 'Free') return <span className="text-lg font-bold text-[#00906D]">Free</span>;
    const formatCurrency = (value) => typeof value === 'number' ? `$${value.toFixed(2)}` : value; // Use INR (₹) or $ based on your needs
    return (
        <div className="text-right">
            <span className="text-lg md:text-xl font-bold text-gray-800">{formatCurrency(price.current)}</span>
            {price.original && (
            <span className="ml-1 text-sm text-gray-400 line-through">{formatCurrency(price.original)}</span>
            )}
        </div>
    );
};

const CourseSidebarCard = ({ course }) => {
    // Placeholder handlers - implement actual logic later
    const handleWishlist = () => console.log('Add to Wishlist:', course.id);
    const handleShare = () => console.log('Share Course:', course.id);
    const handleBuyNow = () => console.log('Buy Now:', course.id);

    const metadata = [
        { icon: <PiGauge />, label: 'Course Level', value: course.level },
        { icon: <PiClock />, label: 'Duration', value: course.duration }, // Add duration field to data
        { icon: <PiBookOpenText />, label: 'Lessons', value: course.metadata?.lessons },
        { icon: <PiPuzzlePiece />, label: 'Quizzes', value: course.metadata?.quizzes }, // Add quizzes field
        { icon: <PiTag />, label: 'Tags', value: course.tags?.join(', ') }, // Add tags field
        { icon: <PiTranslate />, label: 'Language', value: course.language || 'English' }, // Add language field
    ];

    if (!course) return null; // Handle case where course data isn't loaded yet

    return (
        <div className="w-full rounded-lg border border-gray-200 bg-white shadow-lg course-sidebar-card"> {/* Added class for GSAP */}
            {/* Top Buttons: Wishlist & Share */}
            <div className="flex border-b border-gray-200">
                <button
                    onClick={handleWishlist}
                    className="flex-1 inline-flex items-center justify-center gap-2 p-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#00906D] transition-colors border-r border-gray-200"
                >
                    <PiHeart /> Wishlist
                </button>
                <button
                    onClick={handleShare}
                    className="flex-1 inline-flex items-center justify-center gap-2 p-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#00906D] transition-colors"
                >
                    <PiShareNetwork /> Share Course
                </button>
            </div>

            {/* Image / Video Thumbnail */}
            {course.imageUrl && (
                <div className="relative w-full aspect-video"> {/* Use aspect-video for thumbnail */}
                    <Image
                        src={course.imageUrl}
                        alt={`${course.title} thumbnail`}
                        layout="fill"
                        objectFit="cover"
                    />
                     {/* Optional: Play button overlay? */}
                </div>
            )}

             {/* Pricing & Purchase */}
             <div className='p-5 border-b border-gray-200'>
                <div className="flex justify-between items-center mb-1">
                     <span className="text-sm font-medium text-gray-600">Course Fee</span>
                     {formatPrice(course.price)}
                </div>
                 <p className="text-xs text-gray-500 mb-4">
                     {/* Optional: Guarantee Text */}
                     {/* 30-Day Money-Back Guarantee */}
                 </p>
                 <button
                    onClick={handleBuyNow}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-base font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2"
                >
                    Buy Now
                    {/* Or Enroll Now if Free */}
                 </button>
             </div>

             {/* Course Includes Metadata */}
             <div className="p-5">
                <h3 className="text-md font-semibold text-gray-800 mb-3">
                    This Course Includes:
                </h3>
                <ul className="space-y-2.5">
                    {metadata.map((item) => (
                         // Render only if value exists
                        item.value !== undefined && item.value !== null && item.value?.length !== 0 && (
                             <li key={item.label} className="flex justify-between items-center text-sm">
                                 <span className="flex items-center gap-2 text-gray-600">
                                    {React.cloneElement(item.icon, { className: 'w-4 h-4 text-gray-400' })}
                                    {item.label}
                                 </span>
                                 <span className="font-medium text-gray-700 text-right">{item.value}</span>
                             </li>
                        )
                    ))}
                </ul>
             </div>
        </div>
    );
};

export default CourseSidebarCard;