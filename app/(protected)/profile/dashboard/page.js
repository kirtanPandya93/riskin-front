// app/(protected)/profile/dashboard/page.js
"use client"
import React from 'react';
import { 
  FaBook, FaCheckCircle, FaFileAlt, FaClock, FaAward, 
  FaChartBar, FaTrophy, FaFire, FaUsers, FaDollarSign,
  FaStar, FaArrowUp, FaArrowDown,
  FaChevronRight
} from 'react-icons/fa';
import { MdTrendingUp } from 'react-icons/md';
import { useGetProfileQuery, useGetLearningStatsQuery, useGetInstructorStatsQuery } from '@/app/lib/redux/features/profile/profileApiSlice';
import { useGetEnrolledTestSeriesQuery } from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import { EnrolledTestSeriesCard } from '@/components/custom/student/test-series/EnrollmentTestSeriesCard';
import Link from 'next/link';

const DashboardPage = () => {
  const { data: profileData, isLoading: profileLoading } = useGetProfileQuery();
  const { data: learningStatsData, isLoading: statsLoading } = useGetLearningStatsQuery();
  const { data: instructorStatsData } = useGetInstructorStatsQuery(undefined, {
    skip: profileData?.data?.basic?.role !== 'instructor'
  });
  const { data: enrollmentData, isLoading: enrollmentLoading } = useGetEnrolledTestSeriesQuery({ page: 1, limit: 3 });

  const isInstructor = profileData?.data?.basic?.role === 'instructor';
  const loading = profileLoading || statsLoading;
  const learningStats = learningStatsData?.data;
  const instructorStats = instructorStatsData?.data;
  const enrollments = enrollmentData?.enrollments?.filter(e => e.enrollmentType === 'test-series') || [];

  if (loading) {
    return (
      <div className="p-4 lg:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const studentStatCards = [
    { 
      label: 'Enrolled Courses', 
      value: learningStats?.totalCoursesEnrolled || 0, 
      icon: FaBook, 
      color: 'blue',
      trend: '+2 this month'
    },
    { 
      label: 'Completed', 
      value: learningStats?.totalCoursesCompleted || 0, 
      icon: FaCheckCircle, 
      color: 'green',
      trend: '+1 this week'
    },
    { 
      label: 'Tests Taken', 
      value: learningStats?.totalTestsAttempted || 0, 
      icon: FaFileAlt, 
      color: 'purple',
      trend: '+5 this month'
    },
    { 
      label: 'Study Hours', 
      value: learningStats?.totalStudyHours || 0, 
      icon: FaClock, 
      color: 'orange',
      trend: '+12 this week'
    },
    { 
      label: 'Current Streak', 
      value: `${learningStats?.currentStreak || 0} days`, 
      icon: FaFire, 
      color: 'red',
      trend: learningStats?.currentStreak >= 7 ? 'Keep it up!' : 'Build consistency'
    },
    { 
      label: 'Longest Streak', 
      value: `${learningStats?.longestStreak || 0} days`, 
      icon: FaChartBar, 
      color: 'indigo',
      trend: 'Personal best'
    },
  ];

  const instructorStatCards = [
    { 
      label: 'Total Students', 
      value: instructorStats?.studentsCount || 0, 
      icon: FaUsers, 
      color: 'blue',
      trend: '+125 this month',
      change: 12
    },
    { 
      label: 'Courses Created', 
      value: instructorStats?.coursesCreated || 0, 
      icon: FaBook, 
      color: 'green',
      trend: '2 under review'
    },
    { 
      label: 'Average Rating', 
      value: instructorStats?.rating?.average?.toFixed(1) || '0.0', 
      icon: FaStar, 
      color: 'yellow',
      trend: `${instructorStats?.rating?.count || 0} reviews`
    },
    { 
      label: 'Test Series', 
      value: instructorStats?.testSeriesCreated || 0, 
      icon: FaFileAlt, 
      color: 'purple',
      trend: '1 draft'
    },
    { 
      label: 'Monthly Revenue', 
      value: `₹${(instructorStats?.monthlyRevenue || 0).toLocaleString()}`, 
      icon: FaDollarSign, 
      color: 'green',
      trend: '+18% vs last month',
      change: 18
    },
    { 
      label: 'Total Revenue', 
      value: `₹${(instructorStats?.totalRevenue || 0).toLocaleString()}`, 
      icon: MdTrendingUp, 
      color: 'indigo',
      trend: 'Lifetime earnings'
    },
  ];

  const statCards = isInstructor ? instructorStatCards : studentStatCards;

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
          Welcome back, {profileData?.data?.basic?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-600 mt-2">
          {isInstructor 
            ? "Here's how your courses and students are performing"
            : "Track your learning progress and achievements"
          }
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600',
            red: 'bg-red-100 text-red-600',
            indigo: 'bg-indigo-100 text-indigo-600',
            yellow: 'bg-yellow-100 text-yellow-600'
          };
          
          return (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl lg:text-3xl font-bold mt-2 text-gray-900">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    {stat.change && (
                      <span className={`flex items-center gap-1 text-sm font-medium ${
                        stat.change > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change > 0 ? <FaArrowUp size={12} /> : <FaArrowDown size={12} />}
                        {Math.abs(stat.change)}%
                      </span>
                    )}
                    <span className="text-xs text-gray-500">{stat.trend}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${colorClasses[stat.color]}`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* My Test Series Section - Only for Students */}
      {!isInstructor && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">My Test Series</h2>
            {enrollments.length > 0 && (
              <Link
                href="/test-series/enrolled"
                className="text-sm font-medium text-[#00906D] hover:text-[#007a5c] flex items-center gap-1"
              >
                View All
                <FaChevronRight size={12} />
              </Link>
            )}
          </div>

          {enrollmentLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00906D]"></div>
            </div>
          ) : enrollments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
              <FaFileAlt className="mx-auto text-gray-400 mb-3" size={48} />
              <p className="text-gray-600 mb-4">You haven&apos;t enrolled in any test series yet</p>
              <Link
                href="/test-series"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] text-sm font-medium"
              >
                Browse Test Series
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {enrollments.map((enrollment) => (
                <EnrolledTestSeriesCard
                  key={enrollment._id}
                  enrollment={enrollment}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Recent Achievements / Top Course */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Achievements for Students */}
        {!isInstructor && learningStats?.achievements && learningStats.achievements.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FaTrophy className="text-yellow-500" />
              Recent Achievements
            </h2>
            <div className="space-y-3">
              {learningStats.achievements.slice(0, 3).map((achievement) => (
                <div 
                  key={achievement.id} 
                  className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    {achievement.icon === 'fire' ? (
                      <FaFire className="text-yellow-600" size={20} />
                    ) : (
                      <FaTrophy className="text-yellow-600" size={20} />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{achievement.title}</p>
                    <p className="text-sm text-gray-600">{achievement.details}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(achievement.achievedAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top Course for Instructors */}
        {isInstructor && instructorStats?.topCourse && (
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-lg font-semibold mb-4">Top Performing Course</h2>
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-gray-800">{instructorStats.topCourse.title}</h3>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-2">
                  <FaUsers className="text-green-600" />
                  <span className="text-sm text-gray-600">
                    {instructorStats.topCourse.students} students
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <FaStar 
                      key={i} 
                      className={i <= 4.5 ? 'text-yellow-500' : 'text-gray-300'} 
                      size={16} 
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">4.8</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            {isInstructor ? (
              <>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-between group">
                  <span className="font-medium text-gray-700">Create New Course</span>
                  <FaChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-between group">
                  <span className="font-medium text-gray-700">View Student Feedback</span>
                  <FaChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-between group">
                  <span className="font-medium text-gray-700">Revenue Analytics</span>
                  <FaChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </button>
              </>
            ) : (
              <>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-between group">
                  <span className="font-medium text-gray-700">Continue Learning</span>
                  <FaChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-between group">
                  <span className="font-medium text-gray-700">Browse Courses</span>
                  <FaChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-between group">
                  <span className="font-medium text-gray-700">Take Practice Test</span>
                  <FaChevronRight className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Learning Progress Chart (placeholder) */}
      {!isInstructor && (
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold mb-4">Learning Progress</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Progress chart will be displayed here</p>
          </div>
        </div>
      )}

      {/* Revenue Chart for Instructors (placeholder) */}
      {isInstructor && (
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold mb-4">Revenue Trends</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Revenue chart will be displayed here</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;