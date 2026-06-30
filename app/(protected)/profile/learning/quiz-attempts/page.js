// app/(protected)/profile/learning/quiz-attempts/page.js
"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  FaFileAlt, FaCheckCircle, FaTimesCircle, FaClock, 
  FaChartBar, FaEye, FaRedo, FaFilter, FaTrophy,
  FaCalendar, FaSort, FaDownload, FaChartLine,
  FaBrain, FaAward, FaHistory, FaSearch
} from 'react-icons/fa';
import { MdQuiz, MdInsights, MdTrendingUp } from 'react-icons/md';
import { useGetQuizAttemptsQuery } from '@/app/lib/redux/features/profile/profileApiSlice';

const QuizAttemptsPage = () => {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDetailsModal, setShowDetailsModal] = useState(null);
  const [page, setPage] = useState(1);

  const { data: quizResponse, isLoading } = useGetQuizAttemptsQuery({
    page,
    limit: 10,
    courseId: selectedCourse === 'all' ? undefined : selectedCourse,
    status: selectedFilter === 'all' || selectedFilter === 'retakeable' || selectedFilter === 'certified' ? undefined : selectedFilter,
    timeRange: selectedTimeRange === 'all' ? undefined : selectedTimeRange,
    sortBy
  });

  const quizAttempts = quizResponse?.data?.attempts || [];
  const pagination = quizResponse?.data?.pagination || {};
  const statistics = quizResponse?.data?.statistics || {};

  // Extract unique courses from attempts
  const courses = ['all', ...new Set(quizAttempts.map(q => q.courseId))];
  
  const filterOptions = [
    { value: 'all', label: 'All Attempts', count: pagination.total || 0 },
    { value: 'passed', label: 'Passed', count: quizAttempts.filter(q => q.status === 'passed').length },
    { value: 'failed', label: 'Failed', count: quizAttempts.filter(q => q.status === 'failed').length },
    { value: 'retakeable', label: 'Can Retake', count: quizAttempts.filter(q => q.canRetake).length },
    { value: 'certified', label: 'Certified', count: quizAttempts.filter(q => q.certificate?.available).length }
  ];

  const timeRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'Last 3 Months' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'score-high', label: 'Highest Score' },
    { value: 'score-low', label: 'Lowest Score' },
    { value: 'course', label: 'By Course' },
    { value: 'difficulty', label: 'By Difficulty' }
  ];

  const filteredAttempts = quizAttempts.filter(attempt => {
    if (searchQuery && !attempt.quizTitle.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (selectedFilter === 'retakeable' && !attempt.canRetake) return false;
    if (selectedFilter === 'certified' && !attempt.certificate?.available) return false;
    return true;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return { grade: 'A+', color: 'text-green-600' };
    if (score >= 80) return { grade: 'A', color: 'text-green-600' };
    if (score >= 70) return { grade: 'B', color: 'text-blue-600' };
    if (score >= 60) return { grade: 'C', color: 'text-yellow-600' };
    if (score >= 50) return { grade: 'D', color: 'text-orange-600' };
    return { grade: 'F', color: 'text-red-600' };
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      }) + ' Today';
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else if (diffInHours < 168) {
      return date.toLocaleDateString('en-US', { weekday: 'long' });
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 lg:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
          <div className="h-32 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Quiz Performance</h1>
        <p className="text-gray-600 mt-2">Track your quiz attempts and analyze your progress</p>
      </div>

      {/* Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <MdQuiz className="text-blue-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{statistics.totalAttempts || 0}</p>
              <p className="text-sm text-gray-600">Total Attempts</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <FaCheckCircle className="text-green-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{statistics.passedAttempts || 0}</p>
              <p className="text-sm text-gray-600">Passed</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <FaChartBar className="text-yellow-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{statistics.averageScore?.toFixed(1) || 0}%</p>
              <p className="text-sm text-gray-600">Avg Score</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <FaTrophy className="text-purple-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{statistics.passRate?.toFixed(0) || 0}%</p>
              <p className="text-sm text-gray-600">Pass Rate</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <FaClock className="text-orange-600" size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{Math.floor(statistics.totalTimeSpent || 0)}m</p>
              <p className="text-sm text-gray-600">Time Spent</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      {statistics.performanceTrend && statistics.performanceTrend.length > 0 && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MdTrendingUp size={24} />
                <h3 className="text-lg font-semibold">Performance Trend</h3>
              </div>
              <p className="text-3xl font-bold">+10%</p>
              <p className="text-blue-100">Improvement this month</p>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FaBrain size={24} />
                <h3 className="text-lg font-semibold">Strong Areas</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {['Risk Categories', 'PD Modeling', 'Capital Ratios'].map(area => (
                  <span key={area} className="px-2 py-1 bg-white/20 rounded text-sm">
                    {area}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MdInsights size={24} />
                <h3 className="text-lg font-semibold">Focus Areas</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {['Quantitative Methods', 'Implementation Tiers'].map(area => (
                  <span key={area} className="px-2 py-1 bg-white/20 rounded text-sm">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="lg:col-span-1">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search quizzes..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>
          
          {/* Course Filter */}
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            <option value="all">All Courses</option>
            {courses.slice(1).map(courseId => {
              const course = quizAttempts.find(q => q.courseId === courseId);
              return (
                <option key={courseId} value={courseId}>
                  {course?.courseTitle || courseId}
                </option>
              );
            })}
          </select>
          
          {/* Time Range */}
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            {timeRangeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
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

      {/* Quiz Attempts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAttempts.map(attempt => {
          const grade = getScoreGrade(attempt.score);
          const scorePercentage = (attempt.score / 100) * 100;
          
          return (
            <div key={attempt.id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
              {/* Header with Course Info */}
              <div className="p-4 bg-gray-50 border-b">
                <div className="flex items-center gap-3">
                  <img 
                    src={attempt.courseThumbnail} 
                    alt={attempt.courseTitle}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">{attempt.courseTitle}</p>
                    <h3 className="font-semibold text-gray-800">{attempt.quizTitle}</h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(attempt.difficulty)}`}>
                    {attempt.difficulty}
                  </span>
                </div>
              </div>
              
              {/* Score Section */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${grade.color}`}>
                        {grade.grade}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Grade</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        {attempt.status === 'passed' ? (
                          <FaCheckCircle className="text-green-600" size={20} />
                        ) : (
                          <FaTimesCircle className="text-red-600" size={20} />
                        )}
                        <span className={`text-2xl font-bold ${
                          attempt.status === 'passed' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {attempt.score}%
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {attempt.correctAnswers}/{attempt.totalQuestions} correct
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{formatDate(attempt.attemptDate)}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Attempt {attempt.attemptNumber}/{attempt.maxAttempts}
                    </p>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Score Progress</span>
                    <span>Pass: {attempt.passingScore}%</span>
                  </div>
                  <div className="relative w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all ${
                        attempt.status === 'passed' ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${scorePercentage}%` }}
                    />
                    <div 
                      className="absolute top-0 h-3 w-0.5 bg-gray-600"
                      style={{ left: `${attempt.passingScore}%` }}
                    />
                  </div>
                </div>
                
                {/* Quiz Stats */}
                <div className="grid grid-cols-3 gap-4 text-center mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Time</p>
                    <p className="font-semibold">{attempt.timeSpent}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Questions</p>
                    <p className="font-semibold">{attempt.totalQuestions}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Percentile</p>
                    <p className="font-semibold">{attempt.percentile}th</p>
                  </div>
                </div>
                
                {/* Feedback */}
                {attempt.feedback && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Feedback:</strong> {attempt.feedback}
                    </p>
                  </div>
                )}
                
                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowDetailsModal(attempt)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <FaEye />
                    <span>View Details</span>
                  </button>
                  
                  {attempt.canRetake && (
                    <button
                      onClick={() => router.push(`/quiz/${attempt.id}/retake`)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <FaRedo />
                      <span>Retake ({attempt.attemptsLeft})</span>
                    </button>
                  )}
                  
                  {attempt.certificate?.available && (
                    <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      <FaAward />
                      <span>Certificate</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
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
            {[...Array(Math.min(5, pagination.pages))].map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`w-10 h-10 rounded-lg ${
                    page === pageNum
                      ? 'bg-green-600 text-white'
                      : 'border hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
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
      {filteredAttempts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border">
          <MdQuiz className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No quiz attempts found</h3>
          <p className="text-gray-600 mb-6">
            {selectedFilter !== 'all' || selectedCourse !== 'all' || searchQuery
              ? 'Try adjusting your filters'
              : 'Complete quizzes in your courses to see them here'
            }
          </p>
          <button
            onClick={() => router.push('/profile/learning/enrolled-courses')}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Go to My Courses
          </button>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b sticky top-0 bg-white">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-800">Quiz Details</h3>
                <button
                  onClick={() => setShowDetailsModal(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <FaTimesCircle className="text-gray-500" size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {/* Quiz Info */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-2">{showDetailsModal.quizTitle}</h4>
                <p className="text-sm text-gray-600">{showDetailsModal.courseTitle}</p>
                <div className="flex items-center gap-4 mt-3 text-sm">
                  <span className={`px-3 py-1 rounded-full ${getDifficultyColor(showDetailsModal.difficulty)}`}>
                    {showDetailsModal.difficulty}
                  </span>
                  <span>{formatDate(showDetailsModal.attemptDate)}</span>
                  <span>Attempt {showDetailsModal.attemptNumber}/{showDetailsModal.maxAttempts}</span>
                </div>
              </div>
              
              {/* Score Breakdown */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-gray-800 mb-3">Score Breakdown</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Correct Answers:</span>
                      <span className="font-medium text-green-600">{showDetailsModal.correctAnswers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Incorrect Answers:</span>
                      <span className="font-medium text-red-600">{showDetailsModal.incorrectAnswers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Skipped Questions:</span>
                      <span className="font-medium text-yellow-600">{showDetailsModal.skippedQuestions}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-gray-600 font-medium">Final Score:</span>
                      <span className={`font-bold text-lg ${
                        showDetailsModal.status === 'passed' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {showDetailsModal.score}%
                      </span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-semibold text-gray-800 mb-3">Time Analysis</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time Spent:</span>
                      <span className="font-medium">{showDetailsModal.timeSpent}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time Limit:</span>
                      <span className="font-medium">{showDetailsModal.timeLimit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Time/Question:</span>
                      <span className="font-medium">
                        {Math.floor(
                          parseInt(showDetailsModal.timeSpent) / showDetailsModal.totalQuestions
                        )}s
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Topic Analysis */}
              <div className="mb-6">
                <h5 className="font-semibold text-gray-800 mb-3">Topic Analysis</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Strong Areas</p>
                    <div className="flex flex-wrap gap-2">
                      {showDetailsModal.strongAreas.map(area => (
                        <span key={area} className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Areas to Improve</p>
                    <div className="flex flex-wrap gap-2">
                      {showDetailsModal.weakAreas.map(area => (
                        <span key={area} className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    router.push(`/quiz/${showDetailsModal.id}/review`);
                    setShowDetailsModal(null);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Review Answers
                </button>
                {showDetailsModal.canRetake && (
                  <button
                    onClick={() => {
                      router.push(`/quiz/${showDetailsModal.id}/retake`);
                      setShowDetailsModal(null);
                    }}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Retake Quiz
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizAttemptsPage;