'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    PiArrowLeft,
    PiBookOpenText,
    PiCheckCircle,
    PiClock,
    PiTrophy,
    PiChartBar,
    PiCalendarBlank,
    PiTarget,
    PiLightning,
    PiMedal,
    PiCertificate,
    PiSpinnerGap,
    PiFire,
    PiTrendUp,
    PiWarning,
    PiDownloadSimple,
    PiVideo,
    PiTestTube,
    PiCircle,
    PiStar
} from 'react-icons/pi';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { toast } from 'react-hot-toast';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import {
    useGetCourseProgressQuery,
    useGetLearningAnalyticsQuery,
    useCheckCertificateEligibilityQuery,
    useGenerateCertificateMutation,
    useGetCourseBySlugQuery
} from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import { useCheckEnrollmentStatusQuery } from '@/app/lib/redux/features/student/studentCoursesApiSlice';

const CourseProgressPage = () => {
    const params = useParams();
    const router = useRouter();
    const courseSlug = params.id; // URL param is 'id' but it's actually a slug
    const user = getFromLocalStorage('authToken');
    
    const [activeTab, setActiveTab] = useState('overview');
    const [showCertificateModal, setShowCertificateModal] = useState(false);
    
    // Fetch course details first to get ID
    const { data: courseData } = useGetCourseBySlugQuery(courseSlug);
    const courseId = courseData?._id;
    
    // Check enrollment status
    const { data: enrollmentData, isLoading: isCheckingEnrollment } = useCheckEnrollmentStatusQuery(courseId, {
        skip: !user || !courseId
    });
    
    // Fetch progress data
    const { data: progressData, isLoading: isLoadingProgress, error: progressError } = useGetCourseProgressQuery(courseId, {
        skip: !enrollmentData?.isEnrolled
    });
    
    // Fetch learning analytics
    const { data: analyticsData } = useGetLearningAnalyticsQuery(courseId, {
        skip: !enrollmentData?.isEnrolled
    });
    
    // Check certificate eligibility
    const { data: certificateEligibility } = useCheckCertificateEligibilityQuery(courseId, {
        skip: !enrollmentData?.isEnrolled || !courseData?.settings?.certificateEnabled
    });
    
    // Generate certificate mutation
    const [generateCertificate, { isLoading: isGeneratingCertificate }] = useGenerateCertificateMutation();
    
    // Redirect if not enrolled
    React.useEffect(() => {
        if (!isCheckingEnrollment && !enrollmentData?.isEnrolled && user) {
            toast.error('You are not enrolled in this course');
            router.push(`/courses/details/${courseSlug}`);
        } else if (!user) {
            toast.error('Please login to view progress');
            router.push(`/login?redirect=/courses/details/${courseSlug}/progress`);
        }
    }, [enrollmentData, isCheckingEnrollment, user, courseSlug, router]);
    
    const formatDuration = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }
        return `${minutes}m ${secs}s`;
    };
    
    const getProgressColor = (percentage) => {
        if (percentage >= 80) return '#10b981'; // green
        if (percentage >= 50) return '#f59e0b'; // yellow
        return '#00906D'; // default green
    };
    
    const handleGenerateCertificate = async () => {
        try {
            const result = await generateCertificate(courseId).unwrap();
            toast.success('Certificate generated successfully!');
            setShowCertificateModal(true);
            
            // Open certificate URL in new tab
            if (result.certificateUrl) {
                window.open(result.certificateUrl, '_blank');
            }
        } catch (error) {
            toast.error('Failed to generate certificate');
        }
    };
    
    const getDaysStreak = () => {
        if (!analyticsData?.learningStreak) return 0;
        return analyticsData.learningStreak.currentStreak || 0;
    };
    
    const getEstimatedCompletion = () => {
        if (!progressData?.overall?.estimatedCompletion) return 'Not available';
        const date = new Date(progressData.overall.estimatedCompletion);
        const today = new Date();
        const daysLeft = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
        
        if (daysLeft <= 0) return 'Any time now!';
        if (daysLeft === 1) return 'Tomorrow';
        if (daysLeft <= 7) return `${daysLeft} days`;
        if (daysLeft <= 30) return `${Math.ceil(daysLeft / 7)} weeks`;
        return `${Math.ceil(daysLeft / 30)} months`;
    };
    
    // Loading state
    if (isCheckingEnrollment || isLoadingProgress) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading progress data...</p>
                </div>
            </div>
        );
    }
    
    // Error state
    if (progressError) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiWarning className="text-red-500 mx-auto mb-4" size={48} />
                    <p className="text-red-600 mb-4">Failed to load progress data</p>
                    <Link
                        href={`/courses/details/${courseSlug}`}
                        className="text-[#00906D] hover:underline"
                    >
                        Back to Course
                    </Link>
                </div>
            </div>
        );
    }
    
    const progress = progressData?.overall || {};
    const modules = progressData?.modules || [];
    
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header - Mobile Optimized */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="w-full sm:w-auto">
                            <Link
                                href={`/courses/details/${courseSlug}`}
                                className="flex items-center gap-1 sm:gap-2 text-gray-600 hover:text-gray-900 mb-2 sm:mb-4 text-sm sm:text-base"
                            >
                                <PiArrowLeft size={16} className="sm:w-5 sm:h-5" />
                                <span>Back to Course</span>
                            </Link>
                            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                                {courseData?.title || 'Course Progress'}
                            </h1>
                        </div>
                        
                        <Link
                            href={`/courses/details/${courseSlug}/content`}
                            className="w-full sm:w-auto px-3 sm:px-4 py-2 bg-[#00906D] text-white text-sm sm:text-base rounded-lg hover:bg-[#00a67e] transition-colors text-center"
                        >
                            Continue Learning
                        </Link>
                    </div>
                </div>
            </div>
            
            {/* Progress Overview - Mobile Responsive */}
            <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6 lg:py-8">
                {/* Stats Cards - Mobile Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
                    {/* Overall Progress - Mobile Optimized */}
                    <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 lg:p-6">
                        <div className="flex items-center justify-between mb-2 sm:mb-4">
                            <div>
                                <p className="text-xs sm:text-sm text-gray-600 mb-0.5 sm:mb-1">Overall Progress</p>
                                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                                    {progress.percentComplete || 0}%
                                </p>
                            </div>
                            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16">
                                <CircularProgressbar
                                    value={progress.percentComplete || 0}
                                    styles={buildStyles({
                                        pathColor: getProgressColor(progress.percentComplete),
                                        textColor: '#111827',
                                        trailColor: '#e5e7eb',
                                    })}
                                />
                            </div>
                        </div>
                        <div className="text-xs text-gray-500">
                            {progress.completedLessons || 0} of {progress.totalLessons || 0} lessons
                        </div>
                    </div>
                    
                    {/* Time Spent - Mobile Optimized */}
                    <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 lg:p-6">
                        <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                            <PiClock className="text-[#00906D]" size={20} />
                            <p className="text-xs sm:text-sm text-gray-600">Time Spent</p>
                        </div>
                        <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                            {formatDuration(progress.totalWatchTime || 0)}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                            Last accessed: {progress.lastAccessedAt ? new Date(progress.lastAccessedAt).toLocaleDateString() : 'Never'}
                        </p>
                    </div>
                    
                    {/* Learning Streak */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <PiFire className="text-orange-500" size={24} />
                            <p className="text-sm text-gray-600">Learning Streak</p>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">
                            {getDaysStreak()} days
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                            Keep it up!
                        </p>
                    </div>
                    
                    {/* Estimated Completion */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <PiTarget className="text-blue-500" size={24} />
                            <p className="text-sm text-gray-600">Est. Completion</p>
                        </div>
                        <p className="text-lg font-bold text-gray-900">
                            {getEstimatedCompletion()}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                            At current pace
                        </p>
                    </div>
                </div>
                
                {/* Tabs - Mobile Scrollable */}
                <div className="bg-white rounded-lg shadow-sm mb-4 sm:mb-6">
                    <div className="border-b">
                        <div className="flex overflow-x-auto scrollbar-hide">
                            <button
                                onClick={() => setActiveTab('overview')}
                                className={`px-3 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-medium transition-colors whitespace-nowrap ${
                                    activeTab === 'overview'
                                        ? 'text-[#00906D] border-b-2 border-[#00906D]'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => setActiveTab('modules')}
                                className={`px-3 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-medium transition-colors whitespace-nowrap ${
                                    activeTab === 'modules'
                                        ? 'text-[#00906D] border-b-2 border-[#00906D]'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Modules
                            </button>
                            <button
                                onClick={() => setActiveTab('achievements')}
                                className={`px-6 py-4 font-medium transition-colors ${
                                    activeTab === 'achievements'
                                        ? 'text-[#00906D] border-b-2 border-[#00906D]'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Achievements
                            </button>
                        </div>
                    </div>
                    
                    <div className="p-6">
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                {/* Progress Chart */}
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-4">Learning Progress</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-gray-600">Course Completion</span>
                                                <span className="font-medium">{progress.percentComplete || 0}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-3">
                                                <div
                                                    className="bg-[#00906D] h-3 rounded-full transition-all"
                                                    style={{ width: `${progress.percentComplete || 0}%` }}
                                                />
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-gray-600">Modules Completed</span>
                                                <span className="font-medium">
                                                    {progress.completedModules || 0} / {progress.totalModules || 0}
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-3">
                                                <div
                                                    className="bg-blue-500 h-3 rounded-full transition-all"
                                                    style={{ 
                                                        width: `${((progress.completedModules || 0) / (progress.totalModules || 1)) * 100}%` 
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Current Position */}
                                {progressData?.currentPosition && (
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-4">Continue Where You Left Off</h3>
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium text-gray-900">
                                                        Module {progressData.currentPosition.moduleId}
                                                    </p>
                                                    <p className="text-sm text-gray-600">
                                                        Lesson {progressData.currentPosition.lessonId}
                                                    </p>
                                                </div>
                                                <Link
                                                    href={`/courses/details/${courseSlug}/content`}
                                                    className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00a67e] transition-colors text-sm"
                                                >
                                                    Resume
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                        
                        {/* Modules Tab */}
                        {activeTab === 'modules' && (
                            <div className="space-y-4">
                                {modules.length > 0 ? modules.map((module, index) => (
                                    <div key={module.moduleId} className="border rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center gap-3">
                                                {module.isCompleted ? (
                                                    <PiCheckCircle className="text-green-500" size={24} />
                                                ) : (
                                                    <PiCircle className="text-gray-400" size={24} />
                                                )}
                                                <div>
                                                    <h4 className="font-medium text-gray-900">
                                                        Module {index + 1}: {module.title || `Module ${module.moduleId}`}
                                                    </h4>
                                                    <p className="text-sm text-gray-600">
                                                        {module.completedLessons} of {module.totalLessons} lessons completed
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-semibold text-gray-900">
                                                    {Math.round((module.completedLessons / module.totalLessons) * 100)}%
                                                </div>
                                                {module.testScore !== undefined && (
                                                    <div className="text-sm text-gray-600">
                                                        Test: {module.testScore}%
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full transition-all ${
                                                    module.isCompleted ? 'bg-green-500' : 'bg-[#00906D]'
                                                }`}
                                                style={{ 
                                                    width: `${(module.completedLessons / module.totalLessons) * 100}%` 
                                                }}
                                            />
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-gray-500 text-center py-8">No module progress data available</p>
                                )}
                            </div>
                        )}
                        
                        {/* Achievements Tab */}
                        {activeTab === 'achievements' && (
                            <div className="space-y-6">
                                {/* Certificate Section */}
                                {courseData?.settings?.certificateEnabled && (
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-4">Certificate</h3>
                                        <div className="bg-gradient-to-r from-[#00906D]/10 to-[#00a67e]/10 rounded-lg p-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <PiCertificate className="text-[#00906D]" size={48} />
                                                    <div>
                                                        <h4 className="font-semibold text-gray-900">
                                                            Course Completion Certificate
                                                        </h4>
                                                        {certificateEligibility?.isEligible ? (
                                                            <p className="text-sm text-green-600">
                                                                You are eligible for a certificate!
                                                            </p>
                                                        ) : (
                                                            <p className="text-sm text-gray-600">
                                                                Complete {100 - (progress.percentComplete || 0)}% more to earn your certificate
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                {certificateEligibility?.isEligible && (
                                                    <button
                                                        onClick={handleGenerateCertificate}
                                                        disabled={isGeneratingCertificate}
                                                        className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00a67e] transition-colors disabled:opacity-50"
                                                    >
                                                        {isGeneratingCertificate ? (
                                                            <span className="flex items-center gap-2">
                                                                <PiSpinnerGap className="animate-spin" size={20} />
                                                                Generating...
                                                            </span>
                                                        ) : (
                                                            <span className="flex items-center gap-2">
                                                                <PiDownloadSimple size={20} />
                                                                Get Certificate
                                                            </span>
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                            
                                            {/* Certificate Requirements */}
                                            {!certificateEligibility?.isEligible && certificateEligibility?.requirements && (
                                                <div className="mt-4 space-y-2">
                                                    <p className="text-sm font-medium text-gray-700">Requirements:</p>
                                                    {Object.entries(certificateEligibility.requirements).map(([key, req]) => (
                                                        <div key={key} className="flex items-center gap-2 text-sm">
                                                            {req.met ? (
                                                                <PiCheckCircle className="text-green-500" size={16} />
                                                            ) : (
                                                                <PiCircle className="text-gray-400" size={16} />
                                                            )}
                                                            <span className={req.met ? 'text-green-600' : 'text-gray-600'}>
                                                                {key === 'minimumProgress' && `Complete ${req.required}% of the course (${req.achieved}% done)`}
                                                                {key === 'allTestsPassed' && `Pass all module tests`}
                                                                {key === 'minimumTestScore' && `Achieve ${req.required}% average test score (current: ${req.achieved}%)`}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                                
                                {/* Milestones */}
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-4">Milestones</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className={`border rounded-lg p-4 ${progress.percentComplete >= 25 ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
                                            <div className="flex items-center gap-3">
                                                <PiMedal className={progress.percentComplete >= 25 ? 'text-green-500' : 'text-gray-400'} size={32} />
                                                <div>
                                                    <p className="font-medium text-gray-900">Quick Starter</p>
                                                    <p className="text-sm text-gray-600">Complete 25%</p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className={`border rounded-lg p-4 ${progress.percentComplete >= 50 ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                                            <div className="flex items-center gap-3">
                                                <PiTrophy className={progress.percentComplete >= 50 ? 'text-blue-500' : 'text-gray-400'} size={32} />
                                                <div>
                                                    <p className="font-medium text-gray-900">Half Way There</p>
                                                    <p className="text-sm text-gray-600">Complete 50%</p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className={`border rounded-lg p-4 ${progress.percentComplete >= 100 ? 'border-[#00906D] bg-[#00906D]/10' : 'border-gray-200'}`}>
                                            <div className="flex items-center gap-3">
                                                <PiStar className={progress.percentComplete >= 100 ? 'text-[#00906D]' : 'text-gray-400'} size={32} />
                                                <div>
                                                    <p className="font-medium text-gray-900">Course Master</p>
                                                    <p className="text-sm text-gray-600">Complete 100%</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseProgressPage;