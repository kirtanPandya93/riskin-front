'use client';

import React, { useState, useEffect } from 'react';
import { 
    PiUsers, 
    PiMoney, 
    PiTrendUp, 
    PiClock, 
    PiStar, 
    PiPlay,
    PiDownload,
    PiCalendar,
    PiChartBar,
    PiTarget
} from 'react-icons/pi';

const CourseAnalytics = ({ courseId, data }) => {
    const [timeRange, setTimeRange] = useState('30days');
    const [analytics, setAnalytics] = useState(data || {});

    // Mock data if no data provided
    useEffect(() => {
        if (!data) {
            setAnalytics({
                overview: {
                    totalEnrollments: 247,
                    totalRevenue: 98400,
                    completionRate: 68.5,
                    averageRating: 4.3,
                    totalWatchTime: '1,240 hours',
                    certificatesIssued: 169
                },
                enrollmentTrend: [
                    { date: '2024-01', enrollments: 45 },
                    { date: '2024-02', enrollments: 67 },
                    { date: '2024-03', enrollments: 89 },
                    { date: '2024-04', enrollments: 156 },
                    { date: '2024-05', enrollments: 203 },
                    { date: '2024-06', enrollments: 247 }
                ],
                topPerformingLessons: [
                    { title: 'Introduction to React Hooks', views: 234, avgRating: 4.8 },
                    { title: 'State Management with Redux', views: 189, avgRating: 4.6 },
                    { title: 'Building Custom Components', views: 167, avgRating: 4.5 }
                ],
                studentEngagement: {
                    averageSessionDuration: '45 minutes',
                    returnRate: 76.3,
                    discussionPosts: 156,
                    questionsAsked: 89
                }
            });
        }
    }, [data]);

    const StatCard = ({ icon: Icon, title, value, change, changeType, color = 'blue' }) => (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${color}-100`}>
                    <Icon className={`text-${color}-600`} size={24} />
                </div>
                {change && (
                    <span className={`text-sm font-medium ${
                        changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                        {changeType === 'positive' ? '+' : ''}{change}%
                    </span>
                )}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
            <p className="text-sm text-gray-600">{title}</p>
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">Course Analytics</h2>
                    <p className="text-sm text-gray-600 mt-1">Comprehensive performance insights</p>
                </div>
                <div className="flex gap-3">
                    <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                    >
                        <option value="7days">Last 7 days</option>
                        <option value="30days">Last 30 days</option>
                        <option value="90days">Last 90 days</option>
                        <option value="1year">Last year</option>
                    </select>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]">
                        <PiDownload size={18} />
                        Export Report
                    </button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                <StatCard
                    icon={PiUsers}
                    title="Total Enrollments"
                    value={analytics.overview?.totalEnrollments || 0}
                    change={12.5}
                    changeType="positive"
                    color="blue"
                />
                <StatCard
                    icon={PiMoney}
                    title="Revenue Generated"
                    value={`₹${(analytics.overview?.totalRevenue || 0).toLocaleString()}`}
                    change={8.3}
                    changeType="positive"
                    color="green"
                />
                <StatCard
                    icon={PiTarget}
                    title="Completion Rate"
                    value={`${analytics.overview?.completionRate || 0}%`}
                    change={-2.1}
                    changeType="negative"
                    color="purple"
                />
                <StatCard
                    icon={PiStar}
                    title="Average Rating"
                    value={analytics.overview?.averageRating || 0}
                    change={5.2}
                    changeType="positive"
                    color="yellow"
                />
                <StatCard
                    icon={PiClock}
                    title="Watch Time"
                    value={analytics.overview?.totalWatchTime || '0 hours'}
                    change={15.7}
                    changeType="positive"
                    color="indigo"
                />
                <StatCard
                    icon={PiPlay}
                    title="Certificates Issued"
                    value={analytics.overview?.certificatesIssued || 0}
                    change={22.4}
                    changeType="positive"
                    color="teal"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Enrollment Trend Chart */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Enrollment Trend</h3>
                        <PiTrendUp className="text-green-500" size={20} />
                    </div>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {analytics.enrollmentTrend?.map((item, index) => (
                            <div key={index} className="flex-1 flex flex-col items-center gap-2">
                                <div 
                                    className="bg-[#00906D] rounded-t w-full transition-all hover:bg-[#007a5c]"
                                    style={{ height: `${(item.enrollments / 250) * 100}%` }}
                                    title={`${item.enrollments} enrollments`}
                                />
                                <span className="text-xs text-gray-600 transform rotate-45">
                                    {item.date}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Performing Lessons */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Lessons</h3>
                    <div className="space-y-4">
                        {analytics.topPerformingLessons?.map((lesson, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900 text-sm">{lesson.title}</h4>
                                    <div className="flex items-center gap-4 mt-1">
                                        <span className="text-xs text-gray-500">
                                            {lesson.views} views
                                        </span>
                                        <div className="flex items-center gap-1">
                                            <PiStar className="text-yellow-400" size={12} />
                                            <span className="text-xs text-gray-600">
                                                {lesson.avgRating}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm font-medium text-[#00906D]">
                                        #{index + 1}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Student Engagement Metrics */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Engagement</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-[#00906D] mb-2">
                            {analytics.studentEngagement?.averageSessionDuration || '0 min'}
                        </div>
                        <div className="text-sm text-gray-600">Average Session Duration</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-2">
                            {analytics.studentEngagement?.returnRate || 0}%
                        </div>
                        <div className="text-sm text-gray-600">Return Rate</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-2">
                            {analytics.studentEngagement?.discussionPosts || 0}
                        </div>
                        <div className="text-sm text-gray-600">Discussion Posts</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-green-600 mb-2">
                            {analytics.studentEngagement?.questionsAsked || 0}
                        </div>
                        <div className="text-sm text-gray-600">Questions Asked</div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border-l-4 border-green-400 bg-green-50">
                        <PiUsers className="text-green-600" size={20} />
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">15 new enrollments today</p>
                            <p className="text-xs text-gray-600">2 hours ago</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-blue-400 bg-blue-50">
                        <PiStar className="text-blue-600" size={20} />
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">New 5-star review received</p>
                            <p className="text-xs text-gray-600">4 hours ago</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-yellow-400 bg-yellow-50">
                        <PiPlay className="text-yellow-600" size={20} />
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">8 certificates issued</p>
                            <p className="text-xs text-gray-600">6 hours ago</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseAnalytics;