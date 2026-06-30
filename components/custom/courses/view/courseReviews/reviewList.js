// components/ReviewList.jsx
import React from 'react';
import Image from 'next/image';
import { PiStarFill, PiStar } from 'react-icons/pi';

// Reusable RatingStars component (can be shared)
const RatingStars = ({ rating = 0 }) => {
     const fullStars = Math.floor(rating);
     const emptyStars = Math.max(0, 5 - fullStars);
    return (
        <div className="flex items-center text-amber-400">
            {[...Array(fullStars)].map((_, i) => <PiStarFill key={`fs-${i}`} className="w-4 h-4" />)}
            {[...Array(emptyStars)].map((_, i) => <PiStar key={`es-${i}`} className="w-4 h-4 text-gray-300" />)}
        </div>
    );
}

const ReviewList = ({ reviews = [] }) => {
    if (!reviews || reviews.length === 0) {
        return <div className="text-center py-8 text-gray-500">No reviews for this page yet.</div>;
    }

    return (
        <div className="space-y-6">
            {reviews.map((review) => (
                <div key={review.id} className="flex items-start gap-4 p-4 border-b border-gray-100 last:border-b-0">
                     {/* Avatar */}
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12">
                        <Image
                            src={review.author.avatarUrl || '/avatars/placeholder-avatar.png'}
                            alt={review.author.name}
                            width={48}
                            height={48}
                            className="rounded-full object-cover aspect-square"
                        />
                    </div>
                     {/* Review Content */}
                    <div className="flex-grow">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
                            <h4 className="text-sm sm:text-md font-semibold text-gray-800">{review.author.name}</h4>
                            <RatingStars rating={review.rating} />
                        </div>
                        {review.title && (
                             <p className="text-sm font-medium text-gray-700 mb-1">{review.title}</p>
                        )}
                        <p className="text-sm text-gray-600">
                            {review.text}
                        </p>
                         {/* Optional: Review Date */}
                         {/* <p className="text-xs text-gray-400 mt-2">
                             Reviewed on {new Date(review.date).toLocaleDateString()}
                         </p> */}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ReviewList;