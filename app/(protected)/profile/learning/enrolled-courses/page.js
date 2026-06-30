// app/(protected)/profile/learning/enrolled-courses/page.js
"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  FaBook, FaPlay, FaClock, FaCheckCircle, FaFilter,
  FaSearch, FaChartLine, FaStar, FaCalendar
} from 'react-icons/fa';
import { MdVideoLibrary } from 'react-icons/md';
import { useGetEnrolledCoursesQuery } from '@/app/lib/redux/features/profile/profileApiSlice';

const EnrolledCoursesPage = () => {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(1);

  const { data: coursesResponse, isLoading } = useGetEnrolledCoursesQuery({
    page,
    limit: 9,
    status: selectedFilter === 'all' ? undefined : selectedFilter,
    search: searchQuery,
    sortBy
  });

  const courses = coursesResponse?.data?.courses || [];
  const pagination = coursesResponse?.data?.pagination || {};

  const filterOptions = [
    { value: 'all', label: 'All Courses', count: pagination.total || 0 },
    { value: 'active', label: 'In Progress', count: courses.filter(c => c.status === 'active').length },
    { value: 'completed', label: 'Completed', count: courses.filter(c => c.status === 'completed').length },
    { value: 'not-started', label: 'Not Started', count: courses.filter(c => c.status === 'not-started').length }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Recently Accessed' },
    { value: 'progress', label: 'Progress' },
    { value: 'enrolled', label: 'Enrollment Date' },
    { value: 'alphabetical', label: 'Alphabetical' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-green-600 bg-green-100';
      case 'not-started': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'In Progress';
      case 'completed': return 'Completed';
      case 'not-started': return 'Not Started';
      default: return status;
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">My Courses</h1>
        <p className="text-gray-600 mt-2">Continue your learning journey</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FaBook className="text-blue-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{pagination.total || 0}</p>
              <p className="text-sm text-gray-600">Total Courses</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <FaChartLine className="text-yellow-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {courses.filter(c => c.status === 'active').length}
              </p>
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <FaCheckCircle className="text-green-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {courses.filter(c => c.status === 'completed').length}
              </p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <FaClock className="text-purple-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">156</p>
              <p className="text-sm text-gray-600">Total Hours</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>
          
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            <option value="">Sort by</option>
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-4">
          {filterOptions.map(filter => (
            <button
              key={filter.value}
              onClick={() => setSelectedFilter(filter.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedFilter === filter.value
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
              <span className="ml-2 text-sm">({filter.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
            {/* Thumbnail */}
            <div className="relative h-48 bg-gray-200">
              <img 
                src={course.thumbnail} 
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                  {getStatusLabel(course.status)}
                </span>
              </div>
              {course.progress > 0 && (
                <div className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-75 p-2">
                  <div className="flex items-center justify-between text-white text-xs mb-1">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                {course.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                by {course.instructor}
              </p>
              
              {/* Course Info */}
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <div className="flex items-center gap-1">
                  <MdVideoLibrary />
                  <span>{course.totalLessons} lessons</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaClock />
                  <span>{course.duration}</span>
                </div>
              </div>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <FaStar 
                      key={star} 
                      className={star <= Math.round(course.rating) ? 'text-yellow-500' : 'text-gray-300'} 
                      size={16} 
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">{course.rating}</span>
              </div>
              
              {/* Next Lesson or Certificate */}
              {course.certificate?.available ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium text-green-800">
                    🎉 Course Completed! Download Certificate
                  </p>
                </div>
              ) : course.nextLesson && (
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-xs text-gray-600 mb-1">Next lesson:</p>
                  <p className="text-sm font-medium text-gray-800 line-clamp-1">
                    {course.nextLesson.title}
                  </p>
                </div>
              )}
              
              {/* Actions */}
              <div className="flex gap-2">
                {course.status === 'completed' ? (
                  <>
                    <button
                      onClick={() => router.push(`/courses/${course.id}`)}
                      className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      Review Course
                    </button>
                    {course.certificate?.available && (
                      <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                        Certificate
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => router.push(`/courses/${course.id}/learn`)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    <FaPlay size={12} />
                    <span>{course.status === 'not-started' ? 'Start Course' : 'Continue Learning'}</span>
                  </button>
                )}
              </div>
              
              {/* Last Accessed */}
              {course.lastAccessed && (
                <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
                  <FaCalendar size={10} />
                  Last accessed {new Date(course.lastAccessed).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <div className="flex items-center gap-2">
            {[...Array(pagination.pages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded-lg ${
                  page === i + 1
                    ? 'bg-green-600 text-white'
                    : 'border hover:bg-gray-50'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === pagination.pages}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
      
      {/* Empty State */}
      {courses.length === 0 && (
        <div className="text-center py-12">
          <FaBook className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No courses found</h3>
          <p className="text-gray-600">
            {searchQuery 
              ? 'Try adjusting your search terms' 
              : 'Start exploring courses to begin your learning journey'
            }
          </p>
          {selectedFilter === 'all' && !searchQuery && (
            <button
              onClick={() => router.push('/courses')}
              className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Browse Courses
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EnrolledCoursesPage;