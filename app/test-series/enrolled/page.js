// app/test-series/enrolled/page.js
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    PiArrowLeft,
    PiBookOpenText,
    PiClock,
    PiListNumbers,
    PiChartBar,
    PiCheckCircle,
    PiSpinnerGap,
    PiPercent,
    PiTrendUp
} from 'react-icons/pi';
import {
    useGetEnrolledTestSeriesQuery,
    useGetStudentOverallProgressQuery
} from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import { EnrolledTestSeriesCard } from '@/components/custom/student/test-series/EnrollmentTestSeriesCard';

const EnrolledTestSeriesPage = () => {
    const [page, setPage] = useState(1);
    const { data: enrollmentData, isLoading } = useGetEnrolledTestSeriesQuery({ page, limit: 10 });
    const { data: progressData } = useGetStudentOverallProgressQuery();

    const enrollments = enrollmentData?.enrollments?.filter(e => e.enrollmentType === 'test-series') || [];
    const overallProgress = progressData?.progress;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-6">
                    <Link
                        href="/test-series"
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                    >
                        <PiArrowLeft size={20} />
                        <span>All Test Series</span>
                    </Link>

                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">My Test Series</h1>
                            <p className="text-gray-600 mt-1">Track your progress across all enrolled test series</p>
                        </div>

                        {overallProgress && (
                            <div className="text-right">
                                <p className="text-sm text-gray-600">Overall Progress</p>
                                <p className="text-2xl font-bold text-[#00906D]">{overallProgress.testSeriesProgress}%</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Overall Stats */}
            <div className="container mx-auto px-4 py-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Enrolled</p>
                                <p className="text-2xl font-bold text-gray-900">{enrollmentData?.overallStats?.activeEnrollments}</p>
                            </div>
                            <PiBookOpenText className="text-gray-400" size={32} />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Tests Completed</p>
                                <p className="text-2xl font-bold text-green-600">
                                    {enrollmentData?.overallStats?.testSeriesStats?.testsCompleted || 0}
                                </p>
                            </div>
                            <PiCheckCircle className="text-green-400" size={32} />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Average Score</p>
                                <p className="text-2xl font-bold text-blue-600">
                                    {enrollmentData?.overallStats?.averageScorePercent || 0}%
                                </p>
                            </div>
                            <PiPercent className="text-blue-400" size={32} />
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Time Spent</p>
                                <p className="text-2xl font-bold text-purple-600">
                                    {Math.round((enrollmentData?.overallStats?.totalTimeSpent || 0) / 60)}h
                                </p>
                            </div>
                            <PiClock className="text-purple-400" size={32} />
                        </div>
                    </div>
                </div>

                {/* Enrolled Test Series List */}
                {isLoading ? (
                    <div className="flex justify-center py-12">
                        <PiSpinnerGap className="animate-spin text-[#00906D]" size={48} />
                    </div>
                ) : enrollments.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                        <PiBookOpenText className="mx-auto text-gray-400 mb-4" size={64} />
                        <p className="text-gray-500 mb-4">You haven&apos;t enrolled in any test series yet</p>
                        <Link
                            href="/test-series"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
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

                {/* Pagination */}
                {enrollmentData?.pagination && enrollmentData.pagination.totalPages > 1 && (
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
                                Page {page} of {enrollmentData.pagination.totalPages}
                            </span>
                            <button
                                onClick={() => setPage(page + 1)}
                                disabled={page === enrollmentData.pagination.totalPages}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


export default EnrolledTestSeriesPage;