"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    PiStarFill, PiStarHalfFill, PiStar, PiUsers,
    PiBookOpenText, PiCheckCircleFill, PiCalendarBlank,
    PiSparkle,
    PiInfo
} from 'react-icons/pi';
import { MdOutlineMoreTime } from 'react-icons/md';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import { findPriceByCurrency } from '@/utils/utils';
import { selectUserCountryCode } from '@/app/lib/redux/features/ui/uiSlice';
import { useSelector } from 'react-redux';
import { getCourseImage } from '@/utils/courseImageHelper';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const RatingStars = ({ rating = 0 }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.4;
    const emptyStars = Math.max(0, 5 - fullStars - (halfStar ? 1 : 0));
    return (
        <div className="flex items-center text-amber-400">
            {[...Array(fullStars)].map((_, i) => <PiStarFill key={`full-${i}`} className="w-3.5 h-3.5" />)}
            {halfStar && <PiStarHalfFill key="half" className="w-3.5 h-3.5" />}
            {[...Array(emptyStars)].map((_, i) => <PiStar key={`empty-${i}`} className="w-3.5 h-3.5 text-gray-300" />)}
        </div>
    );
};

const ListingSmallCourseCard = ({ course, handleOpenWaitlist }) => {
    const userCountryCode = useSelector(selectUserCountryCode); 

    const renderPrice = (price) => {
        if (!price) return null;

        // Handle Free case
        // if (typeof price.current === 'string' ) {
        //     return <span className="text-lg font-bold text-[#00906D]">{price.current}</span>;
        // }

        // Format numeric prices
        const formatCurrency = (value) => typeof value === 'number' ? price.currency === "INR" ? `₹${value.toFixed(0)}` : `$ ${value.toFixed(0)}` : value; // Using INR, no decimals

        const currentPrice = price.current;
        const originalPrice = typeof price.original === 'number' ? price.original : null;
        let discountPercent = null;

        // Calculate discount only if both prices are valid numbers and original > current
        if (originalPrice && currentPrice && originalPrice > currentPrice) {
            discountPercent = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
        }
        if (typeof price.current === 'string') {
            return (
                <div className="flex flex-col items-end">
                    <div className="flex flex-col md:flex-row md:items-center items-end md:gap-2 gap-0">

                        {currentPrice !== null && (
                            <span className="text-lg font-bold text-gray-800">{formatCurrency(currentPrice)}</span>
                        )}
                        {originalPrice && discountPercent === null && (
                            <span className="text-md font-semibold text-gray-400 line-through">{formatCurrency(originalPrice)}</span>
                        )}
                        {originalPrice && discountPercent === null && currentPrice === null && (
                            <span className="text-lg font-bold text-gray-800">{formatCurrency(currentPrice)}</span>
                        )}
                    </div>
                    {/* Discount Percentage Badge */}
                    {/* {discountPercent !== null && discountPercent > 0 && (
                        <span className="mt-0.5 text-[10px] font-semibold bg-red-100 text-red-700 px-1.5 py-0.5 rounded">
                            {discountPercent}% off
                        </span>
                    )} */}
                </div>
            );
        } else {
            return (
                <div className="flex flex-col items-end">
                    <div className="flex flex-col md:flex-row md:items-center items-end md:gap-2 gap-0">
                        {currentPrice !== null && (
                            <span className="text-lg font-bold text-gray-800">{formatCurrency(currentPrice)}</span>
                        )}
                        {originalPrice && discountPercent !== null && (
                            <span className="text-md font-semibold text-gray-400 line-through">{formatCurrency(originalPrice)}</span>
                        )}
                        {originalPrice && discountPercent === null && currentPrice === null && (
                            <span className="text-lg font-bold text-gray-800">{formatCurrency(originalPrice)}</span>
                        )}
                    </div>
                    {discountPercent !== null && discountPercent > 0 && (
                        <span className="mt-0.5 text-[10px] font-semibold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                            {/* Launch Offer: {discountPercent}% off */}
                            {/*Winter Offer - Limited Slots*/}
                        </span>
                    )}
                </div>
            );
        }
    };

    const isClickable = course.href && course.href !== '#';
    const CardWrapper = isClickable ? Link : 'div';
    const wrapperProps = isClickable
        ? { href: course.href, legacyBehavior: true }
        : { onClick: handleOpenWaitlist, role: 'button', tabIndex: 0, 'aria-label': `Join waitlist for ${course.title}` };

        const courseImage = getImageWithCacheBuster(getCourseImage(course.imageUrl))
    return (
        <CardWrapper {...wrapperProps}>
            <div className='flex flex-col h-[702px] md:h-[600px] '>
                <a className={`group block h-full overflow-hidden rounded-t-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md ${!isClickable ? 'cursor-pointer' : ''}`}>

                    <div className="relative w-full h-60 overflow-hidden">
                        <Image
                            src={courseImage}
                            alt={course.title || 'Course image'}
                            layout="fill"
                            objectFit="cover"
                            className="transition-transform duration-300 group-hover:scale-105"
                            priority={true}
                            unoptimized={true}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent pointer-events-none"></div>
                        {course.categories?.[0] && (
                            <span className="absolute top-2 left-2 z-10 rounded bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                                {course.categories[0]}
                            </span>
                        )}

                        <div className="absolute top-2 right-2 z-10 flex flex-col items-end gap-1">
                            {course.isEarlyAccess && (
                                <span className="inline-flex items-center gap-1 rounded bg-orange-500 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                                    <PiSparkle weight="fill" /> Early Access
                                </span>
                            )}
                            {course.isTimedTesting && (
                                <span className="inline-flex items-center gap-1 rounded bg-orange-500 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                                    <PiSparkle weight="fill" /> Timed Testing
                                </span>
                            )}
                            {course.isLimitedTime && (
                                <span className="inline-flex items-center gap-1 rounded bg-blue-500 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                                    <PiSparkle weight="fill" />  Coming Soon
                                </span>
                            )}
                            {course.isPremium && (
                                <span className="inline-flex items-center gap-1 rounded bg-yellow-500 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                                    <PiSparkle weight="fill" />  Premium
                                </span>
                            )}
                            {course.isBestSeller && (
                                <span className="inline-flex items-center gap-1 rounded bg-orange-500 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                                    <PiSparkle weight="fill" /> Best Seller
                                </span>
                            )}
                            {course.isLimitedSeats && (
                                <span className="inline-flex items-center animate-pulse  gap-2 rounded bg-red-500 px-1.5 py-0.5 text-[12px] font-bold uppercase tracking-wider text-white shadow ">
                                    <MdOutlineMoreTime weight="fill" />
                                    <div className='flex flex-col items-end justify-end'> <p>Limited Seats</p> </div>
                                </span>
                            )}
                            {course.isNextBatch && (
                                <span className="inline-flex items-center animate-pulse  gap-2 rounded bg-green-500 px-1.5 py-0.5 text-[12px] font-bold uppercase tracking-wider text-white shadow ">
                                    <MdOutlineMoreTime weight="fill" />
                                    <div className='flex flex-col items-end justify-end'> <p>Next Batch:</p> <p>{course.batchStart}</p></div>
                                </span>
                            )}
                            {/* Add other stickers here if needed (e.g., "Bestseller", "New") */}
                        </div>
                        <h3 className="absolute bottom-0 left-0 z-10 p-3 text-md font-semibold text-white leading-tight line-clamp-2 transition-colors group-hover:text-[#00906D]/90">
                            {course.title}
                        </h3>
                    </div>

                    <div className="p-4 flex flex-col flex-grow justify-between ">
                        <div className='h-[200px] md:h-[170px]'>
                            <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 mb-2">
                                {course.durationText && (<span className="inline-flex items-center gap-1"><PiCalendarBlank /> {course.durationText}</span>)}
                                {/* {course.metadata?.students !== undefined && ( <span className="inline-flex items-center gap-1"><PiUsers /> {course.metadata.students} Students</span> )} */}
                                {course.metadata?.lessons !== undefined && (<span className="inline-flex items-center gap-1"><PiBookOpenText /> {course.metadata.lessons} Lessons</span>)}
                            </div>

                            {course.instructor?.name && (
                                <p className="text-xs text-gray-500 mb-2">
                                    Taught By: {course.instructor.name} {course.instructor.credentials ? `(${course.instructor.credentials})` : ''}
                                </p>
                            )}

                            {course.crafted?.name && (
                                <p className="text-xs text-gray-500 mb-2">
                                    Crafted By: {course.crafted.name}
                                </p>
                            )}

                            {course.callouts && course.callouts.length > 0 && (
                                <ul className="flex flex-wrap gap-1">
                                    {course.callouts.map((callout, index) => (
                                        <li key={index} className="flex items-center gap-1.5 text-xs text-gray-600">
                                            <PiCheckCircleFill className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                            <span>{callout}</span>
                                        </li>
                                    ))}
                                    {/* {course.callouts.length > 3 && <li className="text-xs text-gray-400 pl-5">...and more</li>} */}
                                </ul>
                            )}
                        </div>
                        {
                            userCountryCode
                                ?
                                <div className="mt-auto">
                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-3">
                                        <RatingStars rating={course.rating} />
                                        {renderPrice(findPriceByCurrency(course.price, userCountryCode === "IN" ? 'INR' : 'USD'))}
                                    </div>
                                </div>
                                :
                                <></>
                        }
                        <div className='flex flex-wrap items-center gap-2 mt-2'>
                            {course.type && course.type?.map((data, id) => {
                                return (
                                    <span className=" w-fit rounded bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm" key={id}>
                                        {data}
                                    </span>
                                )
                            })}
                        </div>
                    </div>

                </a>

                {isClickable ? (
                    <Link href={course.href} legacyBehavior>
                        <a className="block rounded-b-lg w-full bottom-0 text-center px-4 py-2.5 bg-gradient-to-br from-[#00906D]/90  to-[#00906D] text-white text-sm font-semibold transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-1">
                            View Details <PiInfo className="inline ml-1" />
                        </a>
                    </Link>
                ) : (
                    <button
                        onClick={handleOpenWaitlist}
                        className="block rounded-b-lg w-full text-center px-4 py-2.5 bg-gradient-to-br from-[#00906D]/50 to-[#00906D]/80 text-white text-sm font-semibold transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-1 cursor-pointer"
                        aria-label={`Join waitlist for ${course.title}`}
                    >
                        Register Early <PiInfo className="inline ml-1" />
                    </button>
                )}
            </div>
        </CardWrapper>
    );
};

export default ListingSmallCourseCard;
