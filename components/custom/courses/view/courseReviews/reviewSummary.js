// components/ReviewSummary.jsx
import React from 'react';
import { PiStarFill, PiStar } from 'react-icons/pi';

// Reusable RatingStars component
const RatingStars = ({ rating = 0, size = 'w-5 h-5' }) => { // Slightly larger default stars
    const fullStars = Math.floor(rating);
    const emptyStars = Math.max(0, 5 - fullStars);
    return (
        <div className="flex items-center text-amber-400">
            {[...Array(fullStars)].map((_, i) => <PiStarFill key={`fs-${i}`} className={size} />)}
            {[...Array(emptyStars)].map((_, i) => <PiStar key={`es-${i}`} className={`${size} text-gray-300`} />)}
        </div>
    );
};


const ReviewSummary = ({ summary }) => {
    if (!summary || !summary.distribution || summary.totalRatings === 0) {
        return <div className="p-6 text-center text-gray-500">No ratings available yet.</div>; // Handle no data
    }

    const { average = 0, totalRatings = 0, distribution = [0, 0, 0, 0, 0] } = summary;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center p-6 border border-gray-200 rounded-lg bg-white mb-8 shadow-sm">
            {/* Average Rating */}
            <div className="flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-6">
                <div className="text-5xl font-bold text-gray-800 mb-1">{average.toFixed(1)}</div>
                <RatingStars rating={average} />
                <div className="text-sm text-gray-500 mt-1">{totalRatings} Ratings</div>
            </div>

            {/* Rating Distribution Bars */}
            <div className="md:col-span-2 space-y-1.5">
                {distribution.map((count, index) => {
                    const starValue = 5 - index; // Iterate from 5 stars down to 1
                    const percentage = totalRatings > 0 ? Math.round((count / totalRatings) * 100) : 0;
                    return (
                        <div key={starValue} className="flex items-center gap-3 text-sm">
                             {/* Star Label */}
                            <span className="w-8 text-right font-medium text-gray-600">{starValue} ★</span>
                             {/* Progress Bar */}
                            <div className="flex-grow h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-amber-400" // Bar color
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                             {/* Count */}
                            <span className="w-8 text-right text-gray-500">{count}</span>
                        </div>
                    );
                }).reverse()} {/* Reverse to show 5 stars at the top */}
            </div>
        </div>
    );
};

export default ReviewSummary;