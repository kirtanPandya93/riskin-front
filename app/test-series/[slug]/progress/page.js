// app/test-series/[slug]/progress/page.js
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    PiArrowLeft,
    PiBookOpenText,
    PiClock,
    PiListNumbers,
    PiCalendarBlank,
    PiCheckCircle,
    PiXCircle,
    PiInfo,
    PiUsers,
    PiStar,
    PiTrophy,
    PiChartBar,
    PiTimer,
    PiTarget,
    PiCurrencyInr,
    PiSpinnerGap,
    PiWarning,
    PiPlay,
    PiFlame,
    PiLightning,
    PiTrendUp,
    PiTrendDown,
    PiPercent,
    PiMedal,
    PiClockCountdown,
    PiArrowRight
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import {
    useGetTestSeriesProgressQuery,
    useGetComparativeAnalysisQuery,
    useGetStudyRecommendationsQuery,
    useGetProgressTimelineQuery
} from '@/app/lib/redux/features/progress/progressApiSlice';

const TestSeriesProgressPage = () => {
    const params = useParams();
    const router = useRouter();
    const { slug: testSeriesId } = params;  // Using slug parameter for consistency
    const user = getFromLocalStorage('authToken');

    const [activeTab, setActiveTab] = useState('overview');

    // Redux API hooks
    const { 
        data: progressData, 
        isLoading: isLoadingProgress, 
        error: progressError 
    } = useGetTestSeriesProgressQuery(testSeriesId, {
        skip: !user || !testSeriesId
    });

    const { 
        data: comparativeData, 
        isLoading: isLoadingComparative 
    } = useGetComparativeAnalysisQuery(testSeriesId, {
        skip: !user || !testSeriesId
    });

    const { 
        data: recommendationsData, 
        isLoading: isLoadingRecommendations 
    } = useGetStudyRecommendationsQuery(testSeriesId, {
        skip: !user || !testSeriesId
    });

    const { 
        data: timelineData, 
        isLoading: isLoadingTimeline 
    } = useGetProgressTimelineQuery(testSeriesId, {
        skip: !user || !testSeriesId || activeTab !== 'timeline'
    });

    // Check authentication
    useEffect(() => {
        if (!user) {
            toast.error('Please login to view progress');
            router.push(`/login?redirect=/test-series/${testSeriesId}/progress`);
        }
    }, [user, router, testSeriesId]);

    // Handle errors
    useEffect(() => {
        if (progressError) {
            if (progressError.status === 403) {
                toast.error('You are not enrolled in this test series');
                router.push(`/test-series/${testSeriesId}`);
            } else if (progressError.status === 404) {
                toast.error('Test series not found');
                router.push('/test-series');
            }
        }
    }, [progressError, router, testSeriesId]);

    // Calculate days remaining
    const calculateDaysRemaining = () => {
        if (!progressData?.testSeriesInfo?.expiryDate) return null;
        const expiry = new Date(progressData.testSeriesInfo.expiryDate);
        const today = new Date();
        const days = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
        return days > 0 ? days : 0;
    };

    // Format time
    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }
        return `${minutes}m`;
    };

    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'completed':
                return 'text-green-600 bg-green-50';
            case 'in-progress':
                return 'text-yellow-600 bg-yellow-50';
            case 'not-attempted':
                return 'text-gray-600 bg-gray-50';
            default:
                return 'text-gray-600 bg-gray-50';
        }
    };

    // Get difficulty color
    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'easy':
                return 'text-green-600';
            case 'medium':
                return 'text-yellow-600';
            case 'hard':
                return 'text-red-600';
            default:
                return 'text-gray-600';
        }
    };

    const isLoading = isLoadingProgress;

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading progress data...</p>
                </div>
            </div>
        );
    }

    if (!progressData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiWarning className="text-red-500 mx-auto mb-4" size={48} />
                    <p className="text-gray-600 mb-4">Unable to load progress data</p>
                    <Link href={`/test-series`} className="text-[#00906D] hover:underline">
                        Back to Test Series
                    </Link>
                </div>
            </div>
        );
    }

    const daysRemaining = calculateDaysRemaining();

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href={`/test-series`}
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                    >
                        <PiArrowLeft size={20} />
                        <span>Back to Test Series</span>
                    </Link>
                    
                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {progressData.testSeriesInfo?.title}
                            </h1>
                            <p className="text-gray-600">
                                Track your progress and performance analytics
                            </p>
                        </div>
                        
                        {daysRemaining !== null && (
                            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                                <PiClockCountdown className="text-[#00906D] mx-auto mb-2" size={24} />
                                <p className="text-sm text-gray-600">Validity</p>
                                <p className="font-bold text-lg">
                                    {daysRemaining > 0 ? `${daysRemaining} days` : 'Expired'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Progress Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Completion Card */}
                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <PiChartBar className="text-[#00906D]" size={24} />
                            <span className="text-2xl font-bold text-[#00906D]">
                                {progressData.overallProgress?.completionPercentage || 0}%
                            </span>
                        </div>
                        <h3 className="font-medium text-gray-900 mb-1">Overall Progress</h3>
                        <p className="text-sm text-gray-600">
                            {progressData.overallProgress?.completedTests || 0} of {progressData.overallProgress?.totalTests || 0} tests
                        </p>
                        <div className="mt-3 bg-gray-200 rounded-full h-2">
                            <div 
                                className="bg-[#00906D] h-2 rounded-full"
                                style={{ width: `${progressData.overallProgress?.completionPercentage || 0}%` }}
                            />
                        </div>
                    </div>

                    {/* Average Score Card */}
                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <PiTarget className="text-blue-600" size={24} />
                            <span className="text-2xl font-bold text-blue-600">
                                {Math.round(progressData.overallProgress?.averageScore || 0)}%
                            </span>
                        </div>
                        <h3 className="font-medium text-gray-900 mb-1">Average Score</h3>
                        <p className="text-sm text-gray-600">
                            Across {progressData.overallProgress?.totalAttempts || 0} attempts
                        </p>
                    </div>

                    {/* Time Spent Card */}
                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <PiClock className="text-purple-600" size={24} />
                            <span className="text-2xl font-bold text-purple-600">
                                {formatTime(progressData.overallProgress?.totalTimeSpent || 0)}
                            </span>
                        </div>
                        <h3 className="font-medium text-gray-900 mb-1">Time Invested</h3>
                        <p className="text-sm text-gray-600">
                            Total study time
                        </p>
                    </div>

                    {/* Streak Card */}
                    <div className="bg-white rounded-lg p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <PiFlame className="text-orange-600" size={24} />
                            <span className="text-2xl font-bold text-orange-600">
                                {progressData.streaks?.currentStreak || 0}
                            </span>
                        </div>
                        <h3 className="font-medium text-gray-900 mb-1">Current Streak</h3>
                        <p className="text-sm text-gray-600">
                            Best: {progressData.streaks?.longestStreak || 0} days
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="border-b">
                        <div className="flex space-x-8 px-6">
                            {['overview', 'tests', 'performance', 'recommendations', 'timeline'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`py-4 px-1 border-b-2 transition-colors ${
                                        activeTab === tab
                                            ? 'border-[#00906D] text-[#00906D]'
                                            : 'border-transparent text-gray-600 hover:text-gray-900'
                                    }`}
                                >
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-6">
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div>
                                {/* Category Performance */}
                                <h3 className="text-lg font-semibold mb-4">Category Performance</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                                    {progressData.categoryPerformance && Object.entries(progressData.categoryPerformance).map(([category, data]) => (
                                        <div key={category} className="border rounded-lg p-4">
                                            <h4 className="font-medium text-gray-900 mb-2">{category}</h4>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm text-gray-600">Average Score</span>
                                                <span className="font-semibold text-[#00906D]">
                                                    {Math.round(data.averageScore)}%
                                                </span>
                                            </div>
                                            <div className="bg-gray-200 rounded-full h-2">
                                                <div 
                                                    className="bg-[#00906D] h-2 rounded-full"
                                                    style={{ width: `${data.averageScore}%` }}
                                                />
                                            </div>
                                            <p className="text-xs text-gray-500 mt-2">
                                                {data.completedTests}/{data.totalTests} tests completed
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {/* Milestones */}
                                {progressData.milestones && progressData.milestones.length > 0 && (
                                    <>
                                        <h3 className="text-lg font-semibold mb-4">Achievements</h3>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                            {progressData.milestones.map((milestone, index) => (
                                                <div key={index} className="text-center p-4 border rounded-lg">
                                                    <PiMedal className="text-yellow-500 mx-auto mb-2" size={32} />
                                                    <p className="text-sm font-medium">
                                                        {milestone.type.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                    </p>
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {new Date(milestone.achievedAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}

                                {/* Comparative Analysis */}
                                {comparativeData && !isLoadingComparative && (
                                    <>
                                        <h3 className="text-lg font-semibold mb-4">How You Compare</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div className="border rounded-lg p-4">
                                                <p className="text-sm text-gray-600 mb-2">Your Average</p>
                                                <p className="text-2xl font-bold text-[#00906D]">
                                                    {Math.round(comparativeData.userPerformance?.averageScore || 0)}%
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    vs Class Avg: {Math.round(comparativeData.overallComparison?.averageScore || 0)}%
                                                </p>
                                            </div>
                                            <div className="border rounded-lg p-4">
                                                <p className="text-sm text-gray-600 mb-2">Best Score</p>
                                                <p className="text-2xl font-bold text-blue-600">
                                                    {comparativeData.userPerformance?.bestScore || 0}%
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Personal best
                                                </p>
                                            </div>
                                            <div className="border rounded-lg p-4">
                                                <p className="text-sm text-gray-600 mb-2">Total Students</p>
                                                <p className="text-2xl font-bold text-purple-600">
                                                    {comparativeData.overallComparison?.totalStudents || 0}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    In this series
                                                </p>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        {/* Tests Tab */}
                        {activeTab === 'tests' && (
                            <div>
                                <h3 className="text-base md:text-lg font-semibold mb-4">Test Progress</h3>
                                <div className="space-y-4">
                                    {progressData.testProgress?.map((test) => (
                                        <div key={test.testId} className="border rounded-lg p-3 md:p-4 hover:shadow-md transition-shadow">
                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
                                                <div className="flex-1">
                                                    <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                                                        <h4 className="font-medium text-sm md:text-base text-gray-900">{test.title}</h4>
                                                        <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${getStatusColor(test.status)}`}>
                                                            {test.status.replace('-', ' ')}
                                                        </span>
                                                        <span className={`text-xs capitalize ${getDifficultyColor(test.difficulty)}`}>
                                                            {test.difficulty}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-gray-600">
                                                        <span className="flex items-center gap-1">
                                                            <PiListNumbers size={14} />
                                                            {test.totalQuestions} Q&apos;s
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <PiClock size={14} />
                                                            {test.duration} min
                                                        </span>
                                                        {test.attempts > 0 && (
                                                            <>
                                                                <span className="flex items-center gap-1">
                                                                    <PiPlay size={14} />
                                                                    {test.attempts} attempts
                                                                </span>
                                                                <span className="flex items-center gap-1">
                                                                    <PiTrophy size={14} />
                                                                    Best: {test.bestScore}%
                                                                </span>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="w-full md:w-auto">
                                                    {test.status === 'completed' ? (
                                                        <Link
                                                            href={`/test-series/${testSeriesId}/test/${test.testId}/review`}
                                                            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm md:text-base"
                                                        >
                                                            Review
                                                            <PiArrowRight size={16} />
                                                        </Link>
                                                    ) : (
                                                        <Link
                                                            href={`/test-series/${testSeriesId}/test/${test.testId}`}
                                                            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-3 md:px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] text-sm md:text-base"
                                                        >
                                                            Start Test
                                                            <PiArrowRight size={16} />
                                                        </Link>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Performance Tab */}
                        {activeTab === 'performance' && (
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Performance Analysis</h3>
                                
                                {/* Strengths and Weaknesses */}
                                {!isLoadingRecommendations && recommendationsData && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                        <div>
                                            <h4 className="font-medium text-green-600 mb-3 flex items-center gap-2">
                                                <PiTrendUp size={20} />
                                                Strong Areas
                                            </h4>
                                            <div className="space-y-2">
                                                {recommendationsData?.strongTopics?.map((topic, index) => (
                                                    <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3">
                                                        <div className="flex justify-between items-center">
                                                            <span className="font-medium text-gray-900">{topic.topic}</span>
                                                            <span className="text-green-600 font-semibold">
                                                                {Math.round(topic.accuracy)}%
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-gray-600 mt-1">
                                                            {topic.totalQuestions} questions attempted
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <h4 className="font-medium text-red-600 mb-3 flex items-center gap-2">
                                                <PiTrendDown size={20} />
                                                Areas to Improve
                                            </h4>
                                            <div className="space-y-2">
                                                {recommendationsData?.weakTopics?.map((topic, index) => (
                                                    <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-3">
                                                        <div className="flex justify-between items-center">
                                                            <span className="font-medium text-gray-900">{topic.topic}</span>
                                                            <span className="text-red-600 font-semibold">
                                                                {Math.round(topic.accuracy)}%
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-gray-600 mt-1">
                                                            {topic.improvement}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Performance Trend */}
                                {comparativeData?.performanceTrend && (
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                        <h4 className="font-medium text-blue-900 mb-2">Performance Trend</h4>
                                        <p className="text-blue-700">
                                            Your performance is <span className="font-semibold">{comparativeData.performanceTrend}</span>
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Recommendations Tab */}
                        {activeTab === 'recommendations' && (
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Personalized Recommendations</h3>
                                
                                {isLoadingRecommendations ? (
                                    <div className="text-center py-8">
                                        <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto" size={32} />
                                        <p className="text-gray-600 mt-2">Loading recommendations...</p>
                                    </div>
                                ) : recommendationsData ? (
                                    <>
                                        {/* Next Recommended Test */}
                                        {progressData.recommendations?.nextLesson && (
                                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                                                <h4 className="font-medium text-blue-900 mb-2">Recommended Next Test</h4>
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-blue-700 font-medium">
                                                            {progressData.recommendations.nextLesson.lessonTitle}
                                                        </p>
                                                        <p className="text-sm text-blue-600 mt-1">
                                                            {progressData.recommendations.nextLesson.reason}
                                                        </p>
                                                    </div>
                                                    <Link
                                                        href={`/test-series/${testSeriesId}/test/${progressData.recommendations.nextLesson.lessonId}`}
                                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                                    >
                                                        Start Test
                                                    </Link>
                                                </div>
                                            </div>
                                        )}

                                        {/* Suggested Tests */}
                                        {recommendationsData?.suggestedTests && recommendationsData.suggestedTests.length > 0 && (
                                            <>
                                                <h4 className="font-medium text-gray-900 mb-3">Suggested Tests</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                                    {recommendationsData.suggestedTests.map((test) => (
                                                        <div key={test.testId} className="border rounded-lg p-4">
                                                            <h5 className="font-medium text-gray-900 mb-2">{test.title}</h5>
                                                            <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                                                                <span className={getDifficultyColor(test.difficulty)}>
                                                                    {test.difficulty}
                                                                </span>
                                                                <span>{test.duration} min</span>
                                                            </div>
                                                            <p className="text-sm text-gray-600 mb-3">{test.reason}</p>
                                                            <Link
                                                                href={`/test-series/${testSeriesId}/test/${test.testId}`}
                                                                className="inline-flex items-center gap-2 text-[#00906D] hover:underline"
                                                            >
                                                                Take Test
                                                                <PiArrowRight size={16} />
                                                            </Link>
                                                        </div>
                                                    ))}
                                                </div>
                                            </>
                                        )}

                                        {/* Study Plan */}
                                        {recommendationsData?.studyPlan && recommendationsData.studyPlan.length > 0 && (
                                            <>
                                                <h4 className="font-medium text-gray-900 mb-3">Recommended Study Plan</h4>
                                                <div className="space-y-3">
                                                    {recommendationsData.studyPlan.map((plan, index) => (
                                                        <div key={index} className="border rounded-lg p-4">
                                                            <div className="flex items-center justify-between mb-2">
                                                                <span className="text-sm text-gray-600">Day {plan.day}</span>
                                                                <span className={`px-2 py-1 rounded text-xs ${
                                                                    plan.priority === 'high' 
                                                                        ? 'bg-red-100 text-red-700' 
                                                                        : 'bg-yellow-100 text-yellow-700'
                                                                }`}>
                                                                    {plan.priority} priority
                                                                </span>
                                                            </div>
                                                            <h5 className="font-medium text-gray-900 mb-1">{plan.topic}</h5>
                                                            <p className="text-sm text-gray-600 mb-2">{plan.focusArea}</p>
                                                            <p className="text-xs text-gray-500">
                                                                Estimated time: {plan.estimatedHours} hours
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </>
                                ) : null}
                            </div>
                        )}

                        {/* Timeline Tab */}
                        {activeTab === 'timeline' && (
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Activity Timeline</h3>
                                
                                {isLoadingTimeline ? (
                                    <div className="text-center py-8">
                                        <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto" size={32} />
                                        <p className="text-gray-600 mt-2">Loading timeline...</p>
                                    </div>
                                ) : timelineData ? (
                                    <>
                                        {/* Summary */}
                                        {timelineData.summary && (
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                                <div className="border rounded-lg p-4 text-center">
                                                    <p className="text-sm text-gray-600">Total Activities</p>
                                                    <p className="text-2xl font-bold text-[#00906D]">
                                                        {timelineData.summary.totalEvents}
                                                    </p>
                                                </div>
                                                <div className="border rounded-lg p-4 text-center">
                                                    <p className="text-sm text-gray-600">Active Days</p>
                                                    <p className="text-2xl font-bold text-blue-600">
                                                        {timelineData.summary.totalDays}
                                                    </p>
                                                </div>
                                                <div className="border rounded-lg p-4 text-center">
                                                    <p className="text-sm text-gray-600">Last Activity</p>
                                                    <p className="text-lg font-medium text-gray-900">
                                                        {new Date(timelineData.summary.lastActivity).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Timeline Events */}
                                        <div className="space-y-4">
                                            {timelineData.timeline?.map((event, index) => (
                                                <div key={index} className="flex gap-4 items-start">
                                                    <div className="flex-shrink-0">
                                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                                            event.type === 'milestone' 
                                                                ? 'bg-yellow-100'
                                                                : event.type === 'enrollment'
                                                                ? 'bg-green-100'
                                                                : event.type === 'test_attempt'
                                                                ? 'bg-blue-100'
                                                                : 'bg-gray-100'
                                                        }`}>
                                                            {event.type === 'milestone' ? (
                                                                <PiMedal className="text-yellow-600" size={20} />
                                                            ) : event.type === 'enrollment' ? (
                                                                <PiCheckCircle className="text-green-600" size={20} />
                                                            ) : event.type === 'test_attempt' ? (
                                                                <PiPlay className="text-blue-600" size={20} />
                                                            ) : (
                                                                <PiInfo className="text-gray-600" size={20} />
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex-1 border-l-2 border-gray-200 pl-4 pb-4">
                                                        <p className="text-xs text-gray-500 mb-1">
                                                            {new Date(event.date).toLocaleString()}
                                                        </p>
                                                        <div>
                                                            <p className="font-medium text-gray-900">
                                                                {event.title || event.testTitle || 'Activity'}
                                                            </p>
                                                            {event.details && (
                                                                <p className="text-sm text-gray-600 mt-1">
                                                                    {event.details}
                                                                </p>
                                                            )}
                                                            {event.type === 'test_attempt' && event.score !== undefined && (
                                                                <div className="flex items-center gap-3 mt-1">
                                                                    <span className="text-sm text-gray-600">
                                                                        Score: <span className="font-semibold">{event.score}%</span>
                                                                    </span>
                                                                    {event.improvement !== null && event.improvement > 0 && (
                                                                        <span className="text-sm text-green-600">
                                                                            ↑ {event.improvement}%
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <p className="text-gray-600">No timeline data available</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestSeriesProgressPage;