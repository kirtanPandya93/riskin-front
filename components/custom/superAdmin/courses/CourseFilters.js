'use client';

import React, { useState } from 'react';
import {
    PiMagnifyingGlass,
    PiFilter,
    PiX,
    PiCaretDown
} from 'react-icons/pi';
import {
    COURSE_STATUS,
    COURSE_LEVELS,
    PRICE_TYPES,
    COURSE_CATEGORIES,
    SORT_OPTIONS
} from '@/app/lib/constants/courseConstants';

const CourseFilters = ({ filters, onSearch, onFilterChange, onResetFilters }) => {
    const [searchValue, setSearchValue] = useState(filters.search || '');
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    
    // Handle search input
    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchValue(value);
        onSearch(value);
    };
    
    // Count active filters
    const activeFilterCount = Object.values(filters).filter(value => value && value !== 'createdAt_desc').length;
    
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            {/* Main Filters Row */}
            <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Search */}
                    <div className="md:col-span-4">
                        <div className="relative">
                            <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search courses by title, instructor..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                value={searchValue}
                                onChange={handleSearchChange}
                            />
                            {searchValue && (
                                <button
                                    onClick={() => {
                                        setSearchValue('');
                                        onSearch('');
                                    }}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <PiX size={16} />
                                </button>
                            )}
                        </div>
                    </div>
                    
                    {/* Status Filter */}
                    <div className="md:col-span-2">
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent appearance-none bg-white"
                            value={filters.status || ''}
                            onChange={(e) => onFilterChange('status', e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value={COURSE_STATUS.PUBLISHED}>Published</option>
                            <option value={COURSE_STATUS.DRAFT}>Draft</option>
                            <option value={COURSE_STATUS.ARCHIVED}>Archived</option>
                        </select>
                    </div>
                    
                    {/* Level Filter */}
                    <div className="md:col-span-2">
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent appearance-none bg-white"
                            value={filters.level || ''}
                            onChange={(e) => onFilterChange('level', e.target.value)}
                        >
                            <option value="">All Levels</option>
                            <option value={COURSE_LEVELS.BEGINNER}>Beginner</option>
                            <option value={COURSE_LEVELS.INTERMEDIATE}>Intermediate</option>
                            <option value={COURSE_LEVELS.EXPERT}>Expert</option>
                            <option value={COURSE_LEVELS.ALL_LEVELS}>All Levels</option>
                        </select>
                    </div>
                    
                    {/* Price Type Filter */}
                    <div className="md:col-span-2">
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent appearance-none bg-white"
                            value={filters.priceType || ''}
                            onChange={(e) => onFilterChange('priceType', e.target.value)}
                        >
                            <option value="">All Types</option>
                            <option value={PRICE_TYPES.FREE}>Free</option>
                            <option value={PRICE_TYPES.PAID}>Paid</option>
                        </select>
                    </div>
                    
                    {/* Sort By */}
                    <div className="md:col-span-2">
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent appearance-none bg-white"
                            value={filters.sortBy || 'createdAt_desc'}
                            onChange={(e) => onFilterChange('sortBy', e.target.value)}
                        >
                            {SORT_OPTIONS.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                
                {/* Advanced Filters Toggle & Reset */}
                <div className="flex items-center justify-between mt-4">
                    <button
                        onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                        className="flex items-center gap-2 text-sm text-[#00906D] hover:text-[#007a5c]"
                    >
                        <PiFilter size={16} />
                        <span>Advanced Filters</span>
                        <PiCaretDown 
                            size={16} 
                            className={`transform transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`}
                        />
                        {activeFilterCount > 0 && (
                            <span className="px-2 py-0.5 bg-[#00906D] text-white text-xs rounded-full">
                                {activeFilterCount}
                            </span>
                        )}
                    </button>
                    
                    {activeFilterCount > 0 && (
                        <button
                            onClick={onResetFilters}
                            className="text-sm text-gray-600 hover:text-gray-800"
                        >
                            Clear all filters
                        </button>
                    )}
                </div>
            </div>
            
            {/* Advanced Filters */}
            {showAdvancedFilters && (
                <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Category Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category
                            </label>
                            <select
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent appearance-none bg-white"
                                value={filters.category || ''}
                                onChange={(e) => onFilterChange('category', e.target.value)}
                            >
                                <option value="">All Categories</option>
                                {COURSE_CATEGORIES.map(category => (
                                    <option key={category.value} value={category.value}>
                                        {category.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        
                        {/* Instructor Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Instructor
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by instructor name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                value={filters.instructor || ''}
                                onChange={(e) => onFilterChange('instructor', e.target.value)}
                            />
                        </div>
                        
                        {/* Tags Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tags
                            </label>
                            <input
                                type="text"
                                placeholder="Filter by tags (comma separated)"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                value={filters.tags || ''}
                                onChange={(e) => onFilterChange('tags', e.target.value)}
                            />
                        </div>
                    </div>
                    
                    {/* Active Filters Display */}
                    {activeFilterCount > 0 && (
                        <div className="mt-4">
                            <p className="text-sm text-gray-600 mb-2">Active filters:</p>
                            <div className="flex flex-wrap gap-2">
                                {filters.search && (
                                    <FilterTag
                                        label={`Search: ${filters.search}`}
                                        onRemove={() => {
                                            setSearchValue('');
                                            onSearch('');
                                        }}
                                    />
                                )}
                                {filters.status && (
                                    <FilterTag
                                        label={`Status: ${filters.status}`}
                                        onRemove={() => onFilterChange('status', '')}
                                    />
                                )}
                                {filters.level && (
                                    <FilterTag
                                        label={`Level: ${filters.level}`}
                                        onRemove={() => onFilterChange('level', '')}
                                    />
                                )}
                                {filters.priceType && (
                                    <FilterTag
                                        label={`Type: ${filters.priceType}`}
                                        onRemove={() => onFilterChange('priceType', '')}
                                    />
                                )}
                                {filters.category && (
                                    <FilterTag
                                        label={`Category: ${COURSE_CATEGORIES.find(c => c.value === filters.category)?.label}`}
                                        onRemove={() => onFilterChange('category', '')}
                                    />
                                )}
                                {filters.instructor && (
                                    <FilterTag
                                        label={`Instructor: ${filters.instructor}`}
                                        onRemove={() => onFilterChange('instructor', '')}
                                    />
                                )}
                                {filters.tags && (
                                    <FilterTag
                                        label={`Tags: ${filters.tags}`}
                                        onRemove={() => onFilterChange('tags', '')}
                                    />
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// Filter Tag Component
const FilterTag = ({ label, onRemove }) => (
    <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
        {label}
        <button
            onClick={onRemove}
            className="text-gray-500 hover:text-gray-700"
        >
            <PiX size={14} />
        </button>
    </span>
);

export default CourseFilters;