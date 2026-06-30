// components/CourseReviewsTab.jsx
"use client";

import React, { useState, useMemo } from 'react';
import ReviewSummary from './courseReviews/reviewSummary';
import ReviewList from './courseReviews/reviewList';
import PaginationControls from '../../base/pagination/paginationControls';

const REVIEWS_PER_PAGE = 5; // Number of reviews to show per page

const CourseReviewsTab = ({ summaryData, reviewsData = [] }) => {
    const [currentPage, setCurrentPage] = useState(1);

    // Memoize paginated reviews
    const { paginatedReviews, totalPages } = useMemo(() => {
        const total = Math.ceil(reviewsData.length / REVIEWS_PER_PAGE);
        const startIndex = (currentPage - 1) * REVIEWS_PER_PAGE;
        const endIndex = startIndex + REVIEWS_PER_PAGE;
        return {
            paginatedReviews: reviewsData.slice(startIndex, endIndex),
            totalPages: total
        };
    }, [reviewsData, currentPage]);

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
        // Optional: Scroll to top of reviews list
        // Find a way to target the reviews list container if needed
    };

    return (
        <div>
            {/* Overall Summary */}
            <ReviewSummary summary={summaryData} />

            {/* Reviews List Header */}
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                Reviews ({summaryData?.totalRatings || 0})
            </h2>

            {/* List of Reviews */}
            <ReviewList reviews={paginatedReviews} />

            {/* Pagination */}
            <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />
        </div>
    );
};

export default CourseReviewsTab;