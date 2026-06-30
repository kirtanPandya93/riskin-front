'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    PiMagnifyingGlass,
    PiSortAscending,
    PiCaretDown,
    PiFunnel,
    PiX,
    PiBookOpenText,
    PiTag,
    PiSparkle,
    PiUsers,
    PiClock,
    PiStar,
    PiCurrencyInr,
    PiSpinnerGap,
    PiGraduationCap,
    PiCertificate,
    PiPlay
} from 'react-icons/pi';
import { MdFilterList } from 'react-icons/md';
import { useGetPublicCoursesQuery } from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import { toast } from 'react-hot-toast';

const CourseBrowseContent = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    
    // Filter states
    const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
    const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || '');
    const [selectedLanguage, setSelectedLanguage] = useState(searchParams.get('language') || '');
    const [priceType, setPriceType] = useState(searchParams.get('priceType') || '');
    const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'popularity');
    const [sortOrder, setSortOrder] = useState(searchParams.get('sortOrder') || 'desc');
    const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);
    const [limit] = useState(12);
    
    // UI states
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
    
    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            setPage(1); // Reset to first page on search
        }, 500);
        
        return () => clearTimeout(timer);
    }, [searchTerm]);
    
    // Fetch courses from API
    const { data, isLoading, error, isFetching } = useGetPublicCoursesQuery({
        page,
        limit,
        search: debouncedSearchTerm,
        category: selectedCategory,
        level: selectedLevel,
        language: selectedLanguage,
        priceType,
        sortBy,
        sortOrder
    });
    
    const courses = data?.courses || [];
    const pagination = data?.pagination || {};
    const filters = data?.filters || {};
    
    // Available filter options from API response
    const categories = filters?.categories || [];
    const levels = filters?.levels || ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
    const languages = ['English', 'Hindi'];
    const priceTypes = [
        { value: '', label: 'All' },
        { value: 'free', label: 'Free' },
        { value: 'paid', label: 'Paid' }
    ];
    
    const sortOptions = [
        { value: 'popularity', label: 'Most Popular' },
        { value: 'newest', label: 'Newest First' },
        { value: 'price', label: 'Price: Low to High' },
        { value: 'rating', label: 'Highest Rated' },
        { value: 'title', label: 'Alphabetical' }
    ];
    
    // Handle filter changes
    const handleFilterChange = (filterType, value) => {
        setPage(1); // Reset to first page on filter change
        switch(filterType) {
            case 'category':
                setSelectedCategory(value === selectedCategory ? '' : value);
                break;
            case 'level':
                setSelectedLevel(value === selectedLevel ? '' : value);
                break;
            case 'language':
                setSelectedLanguage(value === selectedLanguage ? '' : value);
                break;
            case 'priceType':
                setPriceType(value === priceType ? '' : value);
                break;
        }
    };
    
    const handleSortChange = (value) => {
        setSortBy(value);
        setIsDropdownOpen(false);
        setPage(1);
    };
    
    const clearAllFilters = () => {
        setSearchTerm('');
        setSelectedCategory('');
        setSelectedLevel('');
        setSelectedLanguage('');
        setPriceType('');
        setSortBy('popularity');
        setSortOrder('desc');
        setPage(1);
    };
    
    const activeFilterCount = [selectedCategory, selectedLevel, selectedLanguage, priceType].filter(Boolean).length;
    
    // Format price display
    const formatPrice = (price) => {
        if (!price) return 'Free';
        if (typeof price === 'object') {
            return `₹${(price.INR || 0).toLocaleString('en-IN')}`;
        }
        return `₹${price.toLocaleString('en-IN')}`;
    };
    
    // Format duration
    const formatDuration = (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours > 0) {
            return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
        }
        return `${mins}m`;
    };
    
    const CourseCard = ({ course }) => {
        const isDiscounted = course.pricing?.discountedPrice?.INR < course.pricing?.price?.INR;
        const discountPercentage = isDiscounted 
            ? Math.round((1 - course.pricing.discountedPrice.INR / course.pricing.price.INR) * 100)
            : 0;
        
        // Use slug if available, otherwise use _id
        const courseIdentifier = course.slug || course._id;
        
        // Log for debugging
        console.log('Course:', { id: course._id, slug: course.slug, identifier: courseIdentifier });
        
        return (
            <Link href={`/courses/details/${courseIdentifier}`}>
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group">
                    {/* Course Thumbnail */}
                    <div className="relative aspect-video overflow-hidden bg-gray-100">
                        <img
                            src={course.thumbnail || 'https://via.placeholder.com/400x225'}
                            alt={course.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {course.previewVideo && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <PiPlay className="text-white" size={48} />
                            </div>
                        )}
                        {/* Badges */}
                        <div className="absolute top-2 left-2 flex flex-wrap gap-2">
                            {course.isNew && (
                                <span className="px-2 py-1 bg-green-500 text-white text-xs rounded">New</span>
                            )}
                            {course.isBestseller && (
                                <span className="px-2 py-1 bg-orange-500 text-white text-xs rounded">Bestseller</span>
                            )}
                            {course.isPremium && (
                                <span className="px-2 py-1 bg-purple-500 text-white text-xs rounded">Premium</span>
                            )}
                        </div>
                        {isDiscounted && (
                            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                                {discountPercentage}% OFF
                            </div>
                        )}
                    </div>
                    
                    {/* Course Info */}
                    <div className="p-4">
                        {/* Category & Level */}
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gray-500">{course.categories?.[0]}</span>
                            <span className="text-xs text-gray-400">•</span>
                            <span className="text-xs text-gray-500">{course.level}</span>
                        </div>
                        
                        {/* Title */}
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#00906D] transition-colors">
                            {course.title}
                        </h3>
                        
                        {/* Short Description */}
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                            {course.shortDescription}
                        </p>
                        
                        {/* Instructor */}
                        {course.instructors?.[0] && (
                            <div className="flex items-center gap-2 mb-3">
                                <img
                                    src={course.instructors[0].photo || '/team/team_placeholder.jpg'}
                                    alt={course.instructors[0].name}
                                    className="w-6 h-6 rounded-full object-cover"
                                />
                                <span className="text-sm text-gray-600">{course.instructors[0].name}</span>
                            </div>
                        )}
                        
                        {/* Stats */}
                        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                            {course.stats?.averageRating > 0 && (
                                <div className="flex items-center gap-1">
                                    <PiStar className="text-yellow-400 fill-current" size={16} />
                                    <span className="font-medium text-gray-900">{course.stats.averageRating}</span>
                                    <span className="text-xs">({course.stats.totalReviews})</span>
                                </div>
                            )}
                            <div className="flex items-center gap-1">
                                <PiClock size={16} />
                                <span>{formatDuration(course.stats?.totalDuration || 0)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <PiBookOpenText size={16} />
                                <span>{course.stats?.totalLessons || 0} lessons</span>
                            </div>
                        </div>
                        
                        {/* Features */}
                        {course.features && course.features.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-3">
                                {course.features.slice(0, 2).map((feature, index) => (
                                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        )}
                        
                        {/* Price */}
                        <div className="pt-3 border-t flex items-center justify-between">
                            <div>
                                {course.pricing?.isFree ? (
                                    <span className="text-lg font-bold text-green-600">Free</span>
                                ) : (
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-lg font-bold text-gray-900">
                                            {formatPrice(course.pricing?.discountedPrice || course.pricing?.price)}
                                        </span>
                                        {isDiscounted && (
                                            <span className="text-sm text-gray-500 line-through">
                                                {formatPrice(course.pricing?.price)}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                            {course.settings?.certificateEnabled && (
                                <PiCertificate className="text-[#00906D]" size={20} title="Certificate Included" />
                            )}
                        </div>
                    </div>
                </div>
            </Link>
        );
    };
    
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Failed to load courses</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-2xl font-bold text-gray-900">Browse Courses</h1>
                        <div className="text-sm text-gray-600">
                            {pagination.total || 0} courses available
                        </div>
                    </div>
                    
                    {/* Search Bar */}
                    <div className="relative max-w-2xl">
                        <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search courses, topics, or instructors..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                        />
                    </div>
                </div>
            </div>
            
            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex gap-8">
                    {/* Desktop Filters */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <PiFunnel className="text-[#00906D]" />
                                    Filters
                                </h2>
                                {activeFilterCount > 0 && (
                                    <button
                                        onClick={clearAllFilters}
                                        className="text-sm text-red-600 hover:text-red-700"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>
                            
                            {/* Category Filter */}
                            {categories.length > 0 && (
                                <div className="mb-6">
                                    <h3 className="text-sm font-medium text-gray-700 mb-3">Category</h3>
                                    <div className="space-y-2">
                                        {categories.map((category) => (
                                            <label key={category} className="flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategory === category}
                                                    onChange={() => handleFilterChange('category', category)}
                                                    className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D]"
                                                />
                                                <span className="ml-2 text-sm text-gray-600">{category}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {/* Level Filter */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Level</h3>
                                <div className="space-y-2">
                                    {levels.map((level) => (
                                        <label key={level} className="flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedLevel === level}
                                                onChange={() => handleFilterChange('level', level)}
                                                className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D]"
                                            />
                                            <span className="ml-2 text-sm text-gray-600">{level}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Language Filter */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Language</h3>
                                <div className="space-y-2">
                                    {languages.map((language) => (
                                        <label key={language} className="flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedLanguage === language}
                                                onChange={() => handleFilterChange('language', language)}
                                                className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D]"
                                            />
                                            <span className="ml-2 text-sm text-gray-600">{language}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Price Filter */}
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Price</h3>
                                <div className="space-y-2">
                                    {priceTypes.map((type) => (
                                        <label key={type.value} className="flex items-center cursor-pointer">
                                            <input
                                                type="radio"
                                                name="priceType"
                                                checked={priceType === type.value}
                                                onChange={() => handleFilterChange('priceType', type.value)}
                                                className="w-4 h-4 text-[#00906D] focus:ring-[#00906D]"
                                            />
                                            <span className="ml-2 text-sm text-gray-600">{type.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>
                    
                    {/* Course Grid */}
                    <div className="flex-1">
                        {/* Mobile Filter & Sort */}
                        <div className="flex items-center justify-between mb-6">
                            <button
                                onClick={() => setIsMobileFilterOpen(true)}
                                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border rounded-lg"
                            >
                                <MdFilterList size={20} />
                                <span>Filters</span>
                                {activeFilterCount > 0 && (
                                    <span className="bg-[#00906D] text-white text-xs px-2 py-0.5 rounded-full">
                                        {activeFilterCount}
                                    </span>
                                )}
                            </button>
                            
                            {/* Sort Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg"
                                >
                                    <PiSortAscending size={20} />
                                    <span>Sort by: {sortOptions.find(o => o.value === sortBy)?.label}</span>
                                    <PiCaretDown className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>
                                
                                {isDropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white border rounded-lg shadow-lg z-10">
                                        {sortOptions.map((option) => (
                                            <button
                                                key={option.value}
                                                onClick={() => handleSortChange(option.value)}
                                                className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                                                    sortBy === option.value ? 'bg-[#00906D]/10 text-[#00906D]' : ''
                                                }`}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        {/* Active Filters */}
                        {activeFilterCount > 0 && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {selectedCategory && (
                                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#00906D]/10 text-[#00906D] rounded-full text-sm">
                                        {selectedCategory}
                                        <button onClick={() => handleFilterChange('category', '')}>
                                            <PiX size={14} />
                                        </button>
                                    </span>
                                )}
                                {selectedLevel && (
                                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                        {selectedLevel}
                                        <button onClick={() => handleFilterChange('level', '')}>
                                            <PiX size={14} />
                                        </button>
                                    </span>
                                )}
                                {selectedLanguage && (
                                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                                        {selectedLanguage}
                                        <button onClick={() => handleFilterChange('language', '')}>
                                            <PiX size={14} />
                                        </button>
                                    </span>
                                )}
                                {priceType && (
                                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                                        {priceTypes.find(p => p.value === priceType)?.label}
                                        <button onClick={() => handleFilterChange('priceType', '')}>
                                            <PiX size={14} />
                                        </button>
                                    </span>
                                )}
                            </div>
                        )}
                        
                        {/* Loading State */}
                        {isLoading ? (
                            <div className="flex items-center justify-center py-20">
                                <div className="text-center">
                                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                                    <p className="text-gray-600">Loading courses...</p>
                                </div>
                            </div>
                        ) : courses.length > 0 ? (
                            <>
                                {/* Course Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {courses.map((course) => (
                                        <CourseCard key={course._id} course={course} />
                                    ))}
                                </div>
                                
                                {/* Pagination */}
                                {pagination.totalPages > 1 && (
                                    <div className="flex items-center justify-center gap-2 mt-8">
                                        <button
                                            onClick={() => setPage(page - 1)}
                                            disabled={!pagination.hasPrev}
                                            className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                        >
                                            Previous
                                        </button>
                                        
                                        <div className="flex items-center gap-1">
                                            {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
                                                const pageNum = i + 1;
                                                return (
                                                    <button
                                                        key={pageNum}
                                                        onClick={() => setPage(pageNum)}
                                                        className={`w-10 h-10 rounded-lg ${
                                                            page === pageNum
                                                                ? 'bg-[#00906D] text-white'
                                                                : 'hover:bg-gray-100'
                                                        }`}
                                                    >
                                                        {pageNum}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        
                                        <button
                                            onClick={() => setPage(page + 1)}
                                            disabled={!pagination.hasNext}
                                            className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-20">
                                <PiBookOpenText className="text-gray-300 mx-auto mb-4" size={64} />
                                <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses found</h3>
                                <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
                                <button
                                    onClick={clearAllFilters}
                                    className="px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
            {/* Mobile Filter Modal */}
            {isMobileFilterOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileFilterOpen(false)} />
                    <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b px-6 py-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold">Filters</h3>
                                <button onClick={() => setIsMobileFilterOpen(false)}>
                                    <PiX size={24} />
                                </button>
                            </div>
                        </div>
                        
                        <div className="p-6">
                            {/* Mobile filter content - same as desktop */}
                            {/* Category Filter */}
                            {categories.length > 0 && (
                                <div className="mb-6">
                                    <h3 className="text-sm font-medium text-gray-700 mb-3">Category</h3>
                                    <div className="space-y-2">
                                        {categories.map((category) => (
                                            <label key={category} className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategory === category}
                                                    onChange={() => handleFilterChange('category', category)}
                                                    className="w-4 h-4 text-[#00906D] rounded"
                                                />
                                                <span className="ml-2 text-sm">{category}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {/* Apply Button */}
                            <button
                                onClick={() => setIsMobileFilterOpen(false)}
                                className="w-full py-3 bg-[#00906D] text-white rounded-lg font-medium"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Loading component for Suspense fallback
const LoadingFallback = () => (
    <div className="flex justify-center items-center min-h-screen">
        <PiSpinnerGap className="animate-spin text-[#00906D]" size={48} />
    </div>
);

// Main page component with Suspense wrapper
const CourseBrowsePage = () => {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <CourseBrowseContent />
        </Suspense>
    );
};

export default CourseBrowsePage;