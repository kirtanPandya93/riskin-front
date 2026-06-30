"use client";

import React, { useState, useEffect, useRef } from 'react';
import { courseData } from '@/components/custom/home/CourseData';
import ListingSmallCourseCard from '@/components/custom/base/card/courses/ListingSmallCourseCard';
import WaitlistModal from '@/components/custom/base/modal/home/waitlistModal';
import { 
  PiX, PiFunnel, PiCaretDown, PiSparkle, 
  PiMagnifyingGlass, PiSortAscending, PiTag,
  PiBookOpenText, PiCertificate, PiUsers, PiGraduationCap
} from 'react-icons/pi';
import { MdFilterList } from 'react-icons/md';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CoursesListingPage = () => {
  const [filteredCourses, setFilteredCourses] = useState(courseData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedBadges, setSelectedBadges] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const filterRef = useRef(null);
  const coursesGridRef = useRef(null);

  // Extract unique categories, types, and badges
  const allCategories = [...new Set(courseData.flatMap(course => course.categories || []))];
  const allTypes = [...new Set(courseData.flatMap(course => course.type || []))];
  const allBadges = [
    { key: 'isBestSeller', label: 'Best Seller', icon: '🔥' },
    { key: 'isPremium', label: 'Premium', icon: '👑' },
    { key: 'isLimitedSeats', label: 'Limited Seats', icon: '⏰' },
    { key: 'isEarlyAccess', label: 'Early Access', icon: '✨' },
    { key: 'isNextBatch', label: 'Next Batch', icon: '📅' },
    { key: 'isLimitedTime', label: 'Coming Soon', icon: '🎯' }
  ];

  // GSAP Animations
  useGSAP(() => {
    // Animate header
    gsap.from(headerRef.current?.querySelectorAll('.header-content > *'), {
      opacity: 0, 
      y: 30, 
      duration: 0.8, 
      stagger: 0.15,
      ease: "power3.out"
    });

    // Animate filter section
    gsap.from(filterRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: 0.3,
      ease: "power2.out"
    });

    // Animate course cards on scroll
    ScrollTrigger.batch(coursesGridRef.current?.querySelectorAll('.course-card'), {
      onEnter: batch => gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        overwrite: true,
        ease: "power2.out"
      }),
      onLeave: batch => gsap.to(batch, {
        opacity: 0,
        y: 100
      }),
      onEnterBack: batch => gsap.to(batch, {
        opacity: 1,
        y: 0
      }),
      onLeaveBack: batch => gsap.to(batch, {
        opacity: 0,
        y: -100
      }),
      start: "top 90%",
      end: "bottom 10%"
    });

    // Set initial state for cards
    gsap.set(coursesGridRef.current?.querySelectorAll('.course-card'), {
      opacity: 0,
      y: 50
    });
  }, { scope: pageRef });

  // Filter and sort logic
  useEffect(() => {
    let filtered = [...courseData];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.categories?.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(course =>
        course.categories?.some(cat => selectedCategories.includes(cat))
      );
    }

    // Type filter
    if (selectedTypes.length > 0) {
      filtered = filtered.filter(course =>
        course.type?.some(type => selectedTypes.includes(type))
      );
    }

    // Badge filter
    if (selectedBadges.length > 0) {
      filtered = filtered.filter(course =>
        selectedBadges.some(badge => course[badge])
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => {
          const priceA = a.price?.[0]?.current || 0;
          const priceB = b.price?.[0]?.current || 0;
          return (typeof priceA === 'number' ? priceA : Infinity) - 
                 (typeof priceB === 'number' ? priceB : Infinity);
        });
        break;
      case 'price-high':
        filtered.sort((a, b) => {
          const priceA = a.price?.[0]?.current || 0;
          const priceB = b.price?.[0]?.current || 0;
          return (typeof priceB === 'number' ? priceB : -Infinity) - 
                 (typeof priceA === 'number' ? priceA : -Infinity);
        });
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // 'featured' - keep original order
        break;
    }

    setFilteredCourses(filtered);
  }, [searchTerm, selectedCategories, selectedTypes, selectedBadges, sortBy]);

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleTypeToggle = (type) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleBadgeToggle = (badge) => {
    setSelectedBadges(prev =>
      prev.includes(badge)
        ? prev.filter(b => b !== badge)
        : [...prev, badge]
    );
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategories([]);
    setSelectedTypes([]);
    setSelectedBadges([]);
    setSortBy('featured');
  };

  const activeFilterCount = selectedCategories.length + selectedTypes.length + selectedBadges.length;

  return (
    <div ref={pageRef} className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section ref={headerRef} className="relative bg-gradient-to-br from-[#00906D] to-[#00906D]/90 text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/pattern.svg')] bg-repeat"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="header-content text-center max-w-4xl mx-auto">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-wider">
              <PiGraduationCap className="inline mr-2" />
              All Courses
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transform Your Career with <span className="text-yellow-300">Expert-Led</span> Courses
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Master Finance & Risk Management with industry experts from Goldman Sachs, HSBC, and top institutions
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <PiMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search courses, instructors, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/30 transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Courses Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Filters Sidebar */}
            <aside ref={filterRef} className="hidden lg:block lg:w-80 sticky top-24 h-fit">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <PiFunnel className="text-[#00906D]" />
                    Filters
                  </h3>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearAllFilters}
                      className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                    >
                      Clear All ({activeFilterCount})
                    </button>
                  )}
                </div>

                {/* Categories Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <PiBookOpenText className="text-[#00906D]" />
                    Categories
                  </h4>
                  <div className="space-y-2">
                    {allCategories.map((category) => (
                      <label key={category} className="flex items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryToggle(category)}
                          className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D] border-gray-300"
                        />
                        <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Type Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <PiTag className="text-[#00906D]" />
                    Course Type
                  </h4>
                  <div className="space-y-2">
                    {allTypes.map((type) => (
                      <label key={type} className="flex items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(type)}
                          onChange={() => handleTypeToggle(type)}
                          className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D] border-gray-300"
                        />
                        <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Special Badges Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <PiSparkle className="text-[#00906D]" />
                    Special Offers
                  </h4>
                  <div className="space-y-2">
                    {allBadges.map((badge) => (
                      <label key={badge.key} className="flex items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedBadges.includes(badge.key)}
                          onChange={() => handleBadgeToggle(badge.key)}
                          className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D] border-gray-300"
                        />
                        <span className="ml-3 text-sm text-gray-600 group-hover:text-gray-900 transition-colors flex items-center gap-1">
                          <span>{badge.icon}</span>
                          {badge.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1">
              {/* Mobile Filter Button & Sort */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  {/* Mobile Filter Toggle */}
                  <button
                    onClick={() => setIsMobileFilterOpen(true)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                  >
                    <MdFilterList className="w-5 h-5 text-[#00906D]" />
                    <span className="font-medium">Filters</span>
                    {activeFilterCount > 0 && (
                      <span className="bg-[#00906D] text-white text-xs px-2 py-0.5 rounded-full">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>

                  {/* Results Count */}
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">{filteredCourses.length}</span> courses found
                  </div>
                </div>

                {/* Sort Dropdown */}
                <div className="relative w-full sm:w-auto">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center justify-between gap-2 w-full sm:w-auto px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <PiSortAscending className="w-5 h-5 text-[#00906D]" />
                      <span className="font-medium">Sort by:</span>
                      <span className="text-gray-600">
                        {sortBy === 'featured' && 'Featured'}
                        {sortBy === 'price-low' && 'Price: Low to High'}
                        {sortBy === 'price-high' && 'Price: High to Low'}
                        {sortBy === 'rating' && 'Highest Rated'}
                      </span>
                    </div>
                    <PiCaretDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-full sm:w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                      <button
                        onClick={() => { setSortBy('featured'); setIsDropdownOpen(false); }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${sortBy === 'featured' ? 'bg-[#00906D]/10 text-[#00906D] font-medium' : 'text-gray-700'}`}
                      >
                        Featured
                      </button>
                      <button
                        onClick={() => { setSortBy('price-low'); setIsDropdownOpen(false); }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${sortBy === 'price-low' ? 'bg-[#00906D]/10 text-[#00906D] font-medium' : 'text-gray-700'}`}
                      >
                        Price: Low to High
                      </button>
                      <button
                        onClick={() => { setSortBy('price-high'); setIsDropdownOpen(false); }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${sortBy === 'price-high' ? 'bg-[#00906D]/10 text-[#00906D] font-medium' : 'text-gray-700'}`}
                      >
                        Price: High to Low
                      </button>
                      <button
                        onClick={() => { setSortBy('rating'); setIsDropdownOpen(false); }}
                        className={`w-full text-left px-4 py-2 hover:bg-gray-50 rounded-b-lg transition-colors ${sortBy === 'rating' ? 'bg-[#00906D]/10 text-[#00906D] font-medium' : 'text-gray-700'}`}
                      >
                        Highest Rated
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Active Filters Pills */}
              {(selectedCategories.length > 0 || selectedTypes.length > 0 || selectedBadges.length > 0) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedCategories.map(cat => (
                    <span
                      key={cat}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-[#00906D]/10 text-[#00906D] rounded-full text-sm font-medium"
                    >
                      {cat}
                      <button
                        onClick={() => handleCategoryToggle(cat)}
                        className="ml-1 hover:text-[#00906D]/70"
                      >
                        <PiX className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedTypes.map(type => (
                    <span
                      key={type}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {type}
                      <button
                        onClick={() => handleTypeToggle(type)}
                        className="ml-1 hover:text-blue-600"
                      >
                        <PiX className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedBadges.map(badge => {
                    const badgeInfo = allBadges.find(b => b.key === badge);
                    return (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium"
                      >
                        {badgeInfo?.icon} {badgeInfo?.label}
                        <button
                          onClick={() => handleBadgeToggle(badge)}
                          className="ml-1 hover:text-yellow-600"
                        >
                          <PiX className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}

              {/* Courses Grid */}
              <div ref={coursesGridRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course) => (
                    <div key={course.id} className="course-card">
                      <ListingSmallCourseCard 
                        course={course} 
                        handleOpenWaitlist={() => setIsWaitlistModalOpen(true)} 
                      />
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center">
                    <PiBookOpenText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses found</h3>
                    <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
                    <button
                      onClick={clearAllFilters}
                      className="px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <PiX className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="w-full mb-6 px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors"
                >
                  Clear All Filters ({activeFilterCount})
                </button>
              )}

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <PiBookOpenText className="text-[#00906D]" />
                  Categories
                </h4>
                <div className="space-y-3">
                  {allCategories.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => handleCategoryToggle(category)}
                        className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D] border-gray-300"
                      />
                      <span className="ml-3 text-sm text-gray-600">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Types */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <PiTag className="text-[#00906D]" />
                  Course Type
                </h4>
                <div className="space-y-3">
                  {allTypes.map((type) => (
                    <label key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={() => handleTypeToggle(type)}
                        className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D] border-gray-300"
                      />
                      <span className="ml-3 text-sm text-gray-600">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Badges */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <PiSparkle className="text-[#00906D]" />
                  Special Offers
                </h4>
                <div className="space-y-3">
                  {allBadges.map((badge) => (
                    <label key={badge.key} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedBadges.includes(badge.key)}
                        onChange={() => handleBadgeToggle(badge.key)}
                        className="w-4 h-4 text-[#00906D] rounded focus:ring-[#00906D] border-gray-300"
                      />
                      <span className="ml-3 text-sm text-gray-600 flex items-center gap-1">
                        <span>{badge.icon}</span>
                        {badge.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 bg-[#00906D] text-white rounded-lg font-semibold hover:bg-[#00906D]/90 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Waitlist Modal */}
      {isWaitlistModalOpen && (
        <WaitlistModal onClose={() => setIsWaitlistModalOpen(false)} />
      )}
    </div>
  );
};

export default CoursesListingPage;