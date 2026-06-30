// components/LaunchCard.jsx
"use client"; // Keep if using client-side logic later

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowRight } from 'react-icons/pi';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const LaunchCard = ({ item, imagePosition = 'right',imageClassName, contentClassname }) => {
    // Return null if no item data
    if (!item) return null;
    
    const isImageRight = imagePosition === 'right';

    // Define contrasting button styles for the dark background
    const buttonClasses = "inline-flex items-center gap-2 px-5 py-2 rounded-md bg-white text-[#00906D] text-sm font-medium transition-all hover:bg-gray-100 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#00906D] z-10 relative";

    // Check if we have content to display
    const hasContent = item.title || item.subtitle || item.description || item.buttonText;
    const hasImage = item.imageUrl;

    // If no content and no image, don't render
    if (!hasContent && !hasImage) return null;

    // Card content component (extracted for reusability)
    const CardContent = () => (
        <div className={`launch-card w-full flex flex-col ${isImageRight ? 'md:flex-row' : 'md:flex-row-reverse'} items-stretch bg-gradient-to-r from-[#00906D] via-teal-700 to-teal-800 rounded-lg shadow-lg text-white transition-shadow duration-300 hover:shadow-2xl cursor-pointer group relative`}>
            
            {/* Text Content Area - Only render if there's content */}
            {hasContent && (
                <div className={`flex-1 p-6 lg:p-10 flex flex-col ${isImageRight ? 'order-1' : 'order-2 md:order-1'} ${contentClassname || ''}`}>
                    {/* Use white/light text colors */}
                    {item.title && (
                        <h3 className="text-3xl lg:text-2xl font-semibold mb-1 group-hover:text-teal-100 transition-colors">
                            {item.title}
                        </h3>
                    )}
                    {item.subtitle && (
                        // Use a lighter accent color for subtitle on dark background
                        <p className="text-[10px] font-bold text-teal-200 uppercase tracking-wider mb-3">
                            {item.subtitle}
                        </p>
                    )}
                    {/* Use lighter gray for description */}
                    {item.description && (
                        <p className="text-sm text-gray-100 mb-6 flex-grow">
                            {item.description}
                        </p>
                    )}
                    {/* Use lighter gray for description */}
                    {item.subDescription && (
                        <p className="text-md text-gray-100 mb-6 flex-grow font-bold">
                            {item.subDescription}
                        </p>
                    )}
                    {/* Button - Only show if buttonText exists */}
                    {item.buttonText && (
                        <div className="mt-auto"> {/* Pushes button to bottom */}
                            <span className={buttonClasses}>
                                {item.buttonText}
                                <PiArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </div>
                    )}
                </div>
            )}

            {/* Image Area - Only render if image exists */}
            {hasImage && (
                <div className={`relative w-full min-h-[16rem] md:min-h-[20rem] md:flex-1 ${isImageRight ? 'order-2' : 'order-1 md:order-2'} ${imageClassName || ''}`}>
                    <Image
                        src={getImageWithCacheBuster(item.imageUrl)}
                        alt={item.title || 'Launch image'}
                        fill
                        style={{ objectFit: 'contain' }}
                        className="p-4"
                        priority={true}
                        unoptimized={true}
                    />
                    {/* Optional: Subtle inner shadow/overlay on image edge */}
                    <div className={`absolute inset-0 pointer-events-none ${isImageRight ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-teal-800/30 via-transparent to-transparent`}></div>
                </div>
            )}
        </div>
    );

    // If there's a button link, wrap entire card in Link
    if (item.buttonLink) {
        return (
            <Link href={item.buttonLink} legacyBehavior>
                <a className="block">
                    <CardContent />
                </a>
            </Link>
        );
    }

    // Otherwise just return the card without link wrapper
    return <CardContent />;
};

export default LaunchCard;
