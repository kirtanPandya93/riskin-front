// app/(protected)/profile/learning/test-series/page.js
"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FaClipboardList, FaPlay, FaClock, FaCheckCircle, FaSearch, FaChartLine, FaCalendar
} from 'react-icons/fa';
import { PiListNumbers, PiPercent } from 'react-icons/pi';
import { useGetEnrolledTestSeriesQuery } from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import Link from 'next/link';

const TestSeriesPage = () => {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(1);

  const { data: enrollmentData, isLoading } = useGetEnrolledTestSeriesQuery({
    page,
    limit: 9,
    search: searchQuery,
  });

  const enrollments = enrollmentData?.enrollments?.filter(e => e.enrollmentType === 'test-series') || [];
  const pagination = enrollmentData?.pagination || {};

  // Filter enrollments based on selected filter
  const filteredEnrollments = enrollments.filter(enrollment => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'active') return enrollment.status === 'active';
    if (selectedFilter === 'expired') return new Date(enrollment.expiryDate) < new Date();
    return true;
  });

  const filterOptions = [
    { value: 'all', label: 'All Test Series', count: enrollments.length },
    { value: 'active', label: 'Active', count: enrollments.filter(e => e.status === 'active').length },
    { value: 'expired', label: 'Expired', count: enrollments.filter(e => new Date(e.expiryDate) < new Date()).length },
  ];

  const sortOptions = [
    { value: 'recent', label: 'Recently Accessed' },
    { value: 'progress', label: 'Progress' },
    { value: 'enrolled', label: 'Enrollment Date' },
  ];

  const getStatusColor = (enrollment) => {
    const isExpired = new Date(enrollment.expiryDate) < new Date();
    if (isExpired) return 'text-red-600 bg-red-100';
    if (enrollment.status === 'active') return 'text-green-600 bg-green-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getStatusLabel = (enrollment) => {
    const isExpired = new Date(enrollment.expiryDate) < new Date();
    if (isExpired) return 'Expired';
    if (enrollment.status === 'active') return 'Active';
    return enrollment.status;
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
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">My Test Series</h1>
        <p className="text-gray-600 mt-2">Track your test series progress and performance</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FaClipboardList className="text-blue-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{enrollments.length}</p>
              <p className="text-sm text-gray-600">Total Enrolled</p>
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
                {enrollments.filter(e => e.status === 'active').length}
              </p>
              <p className="text-sm text-gray-600">Active</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <PiListNumbers className="text-purple-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {enrollments.reduce((acc, e) => acc + (e.testSeriesStats?.testsCompleted || 0), 0)}
              </p>
              <p className="text-sm text-gray-600">Tests Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <PiPercent className="text-yellow-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {enrollments.length > 0
                  ? Math.round(
                      enrollments.reduce((acc, e) => acc + (e.testSeriesStats?.averageScore || 0), 0) /
                        enrollments.length
                    )
                  : 0}
                %
              </p>
              <p className="text-sm text-gray-600">Avg Score</p>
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
                placeholder="Search test series..."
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
                  ? 'bg-[#00906D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
              <span className="ml-2 text-sm">({filter.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Test Series Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEnrollments.map(enrollment => {
          const testSeries = enrollment.testSeries;
          const stats = enrollment.testSeriesStats || {};
          const isExpired = new Date(enrollment.expiryDate) < new Date();

          return (
            <div key={enrollment._id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#00906D] to-[#007a5c] p-4">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-white line-clamp-2 flex-1">
                    {testSeries?.title}
                  </h3>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(enrollment)}`}>
                    {getStatusLabel(enrollment)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{stats.totalTests || 0}</p>
                    <p className="text-xs text-gray-600">Total Tests</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{stats.testsCompleted || 0}</p>
                    <p className="text-xs text-gray-600">Completed</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">{stats.completionPercentage || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#00906D] h-2 rounded-full transition-all"
                      style={{ width: `${stats.completionPercentage || 0}%` }}
                    />
                  </div>
                </div>

                {/* Average Score */}
                <div className="bg-blue-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Average Score</span>
                    <span className="text-lg font-bold text-blue-600">{stats.averageScore || 0}%</span>
                  </div>
                </div>

                {/* Expiry Date */}
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <FaClock size={14} />
                  <span>
                    {isExpired ? 'Expired on' : 'Valid till'}: {new Date(enrollment.expiryDate).toLocaleDateString()}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {!isExpired ? (
                    <Link
                      href={`/test-series/${testSeries?._id}`}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] transition-colors font-medium"
                    >
                      <FaPlay size={12} />
                      <span>Continue</span>
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="flex-1 px-4 py-2 bg-gray-200 text-gray-500 rounded-lg cursor-not-allowed font-medium"
                    >
                      Expired
                    </button>
                  )}
                </div>

                {/* Last Accessed */}
                {enrollment.lastAccessed && (
                  <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
                    <FaCalendar size={10} />
                    Last accessed {new Date(enrollment.lastAccessed).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredEnrollments.length === 0 && (
        <div className="text-center py-12">
          <FaClipboardList className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No test series found</h3>
          <p className="text-gray-600 mb-4">
            {searchQuery
              ? 'Try adjusting your search terms'
              : selectedFilter === 'all'
              ? "You haven't enrolled in any test series yet"
              : `No ${selectedFilter} test series found`}
          </p>
          {selectedFilter === 'all' && !searchQuery && (
            <Link
              href="/test-series"
              className="inline-flex items-center gap-2 px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] transition-colors"
            >
              Browse Test Series
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default TestSeriesPage;
