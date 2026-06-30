// app/test-series/page.js
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    PiMagnifyingGlass,
    PiBookOpenText,
    PiFunnel,
    PiX,
} from 'react-icons/pi';
import { useGetStudentTestSeriesQuery } from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import { TestSeriesCard } from '@/components/custom/student/test-series/TestSeriesCardComp';
import { getFromLocalStorage } from '@/utils/localStorageUtils';

const TestSeriesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        category: '',
        difficulty: '',
        priceType: ''
    });
    const [sortBy, setSortBy] = useState('createdAt');
    const [page, setPage] = useState(1);
    const [filterModalOpen, setFilterModalOpen] = useState(false);

    const { data, isLoading, error } = useGetStudentTestSeriesQuery({
        page,
        limit: 12,
        search: searchTerm,
        category: filters.category,
        difficulty: filters.difficulty,
        priceType: filters.priceType,
        sortBy
    });

    const categories = [
        { value: '', label: 'All Categories' },
        { value: 'frm-part-1', label: 'FRM Part I' },
        { value: 'frm-part-2', label: 'FRM Part II' },
        { value: 'scr', label: 'SCR' },
        { value: 'cfa', label: 'CFA' },
        { value: 'ca', label: 'CA' },
        { value: 'investment-banking', label: 'Investment Banking' }
    ];

    const difficulties = [
        { value: '', label: 'All Levels' },
        { value: 'Beginner', label: 'Beginner' },
        { value: 'Intermediate', label: 'Intermediate' },
        { value: 'Advanced', label: 'Advanced' },
        { value: 'Expert', label: 'Expert' }
    ];

    const priceTypes = [
        { value: '', label: 'All Types' },
        { value: 'free', label: 'Free' },
        { value: 'paid', label: 'Paid' }
    ];

    const sortOptions = [
        { value: 'createdAt', label: 'Newest First' },
        { value: 'popularity', label: 'Most Popular' },
        { value: 'price', label: 'Price: Low to High' },
        { value: '-price', label: 'Price: High to Low' }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
    };

    const handleFilterChange = (filterType, value) => {
        setFilters(prev => ({ ...prev, [filterType]: value }));
        setPage(1);
    };

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Failed to load test series</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-[50px]">
                    {/* Header */}
                    <div className="bg-white shadow-sm">
                        <div className="container mx-auto px-4 py-6">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">Test Series</h1>
                                    <p className="text-gray-600 mt-1">Practice with comprehensive test series</p>
                                </div>
                                {getFromLocalStorage('authToken') && (
                                    <Link
                                        href="/test-series/enrolled"
                                        className="mt-4 md:mt-0 inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                    >
                                        <PiBookOpenText size={20} />
                                        My Test Series
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Filters Section - Desktop Only */}
                    <div className="hidden md:block container mx-auto px-4 py-6">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            {/* Search Bar */}
                            <form onSubmit={handleSearch} className="mb-6">
                                <div className="relative">
                                    <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        placeholder="Search test series..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                    />
                                </div>
                            </form>

                            {/* Filter Options */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <select
                                    value={filters.category}
                                    onChange={(e) => handleFilterChange('category', e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                >
                                    {categories.map(cat => (
                                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                                    ))}
                                </select>

                                <select
                                    value={filters.difficulty}
                                    onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                >
                                    {difficulties.map(diff => (
                                        <option key={diff.value} value={diff.value}>{diff.label}</option>
                                    ))}
                                </select>

                                <select
                                    value={filters.priceType}
                                    onChange={(e) => handleFilterChange('priceType', e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                >
                                    {priceTypes.map(price => (
                                        <option key={price.value} value={price.value}>{price.label}</option>
                                    ))}
                                </select>

                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                >
                                    {sortOptions.map(sort => (
                                        <option key={sort.value} value={sort.value}>{sort.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Floating Filter Button - Mobile Only */}
                    <button
                        onClick={() => setFilterModalOpen(true)}
                        className="md:hidden fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#00906D] text-white rounded-full shadow-lg hover:bg-[#007a5c] flex items-center justify-center transition-all hover:scale-110"
                    >
                        <PiFunnel size={24} />
                    </button>

                    {/* Filter Modal - Mobile Only */}
                    {filterModalOpen && (
                        <>
                            {/* Backdrop */}
                            <div
                                className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-50"
                                onClick={() => setFilterModalOpen(false)}
                            />

                            {/* Modal Content */}
                            <div className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-xl max-h-[85vh] overflow-y-auto animate-slide-up">
                                <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-gray-900">Filter & Search</h2>
                                    <button
                                        onClick={() => setFilterModalOpen(false)}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    >
                                        <PiX size={24} />
                                    </button>
                                </div>

                                <div className="p-4 space-y-6">
                                    {/* Search Bar */}
                                    <form onSubmit={(e) => { handleSearch(e); setFilterModalOpen(false); }}>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Search
                                        </label>
                                        <div className="relative">
                                            <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="text"
                                                placeholder="Search test series..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            />
                                        </div>
                                    </form>

                                    {/* Category Filter */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Category
                                        </label>
                                        <select
                                            value={filters.category}
                                            onChange={(e) => handleFilterChange('category', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        >
                                            {categories.map(cat => (
                                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Difficulty Filter */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Difficulty Level
                                        </label>
                                        <select
                                            value={filters.difficulty}
                                            onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        >
                                            {difficulties.map(diff => (
                                                <option key={diff.value} value={diff.value}>{diff.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Price Type Filter */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Price Type
                                        </label>
                                        <select
                                            value={filters.priceType}
                                            onChange={(e) => handleFilterChange('priceType', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        >
                                            {priceTypes.map(price => (
                                                <option key={price.value} value={price.value}>{price.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Sort By */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Sort By
                                        </label>
                                        <select
                                            value={sortBy}
                                            onChange={(e) => setSortBy(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        >
                                            {sortOptions.map(sort => (
                                                <option key={sort.value} value={sort.value}>{sort.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Apply Button */}
                                    <button
                                        onClick={() => setFilterModalOpen(false)}
                                        className="w-full py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] font-medium transition-colors"
                                    >
                                        Apply Filters
                                    </button>

                                    {/* Clear All Button */}
                                    <button
                                        onClick={() => {
                                            setSearchTerm('');
                                            setFilters({ category: '', difficulty: '', priceType: '' });
                                            setSortBy('createdAt');
                                            setPage(1);
                                        }}
                                        className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                                    >
                                        Clear All Filters
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Test Series Grid */}
                    <div className="container mx-auto px-4 pb-12">
                        {isLoading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                                        <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
                                        <div className="h-6 bg-gray-200 rounded mb-2"></div>
                                        <div className="h-4 bg-gray-200 rounded mb-4"></div>
                                        <div className="space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {data?.testSeries?.map((series) => (
                                        <TestSeriesCard key={series._id} series={series} />
                                    ))}
                                </div>

                                {data?.testSeries?.length === 0 && (
                                    <div className="text-center py-12">
                                        <p className="text-gray-500 text-lg">No test series found matching your criteria</p>
                                    </div>
                                )}

                                {/* Pagination */}
                                {data?.pagination && data.pagination.totalPages > 1 && (
                                    <div className="mt-8 flex justify-center">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => setPage(page - 1)}
                                                disabled={page === 1}
                                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                Previous
                                            </button>
                                            <span className="px-4 py-2 text-gray-700">
                                                Page {page} of {data.pagination.totalPages}
                                            </span>
                                            <button
                                                onClick={() => setPage(page + 1)}
                                                disabled={page === data.pagination.totalPages}
                                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* CSS for Modal Animation */}
                    <style jsx>{`
                        @keyframes slide-up {
                            from {
                                transform: translateY(100%);
                                opacity: 0;
                            }
                            to {
                                transform: translateY(0);
                                opacity: 1;
                            }
                        }
                        .animate-slide-up {
                            animation: slide-up 0.3s ease-out;
                        }
                    `}</style>
                </div>
    );
};

export default TestSeriesPage;