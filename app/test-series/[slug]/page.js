// app/test-series/[slug]/page.js
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    PiArrowLeft,
    PiBookOpenText,
    PiClock,
    PiListNumbers,
    PiCalendarBlank,
    PiLockSimple,
    PiLockSimpleOpen,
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
    PiPlay
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import {
    useGetTestSeriesDetailsBySlugQuery,
    useGetMyTestSeriesProgressQuery,
    useEnrollInTestSeriesMutation
} from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import { useSelector } from 'react-redux';
import { useEnrollInFreeTestSeriesMutation } from '@/app/lib/redux/features/orders/orderApiSlice';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import LexicalDisplay from '@/components/custom/base/fields/LexicalDisplay';
import { TestSeriesLeaderboard } from '@/components/custom/student/test-series/TestSeriesLeaderboard';
import MyAttemptsTab from '@/components/custom/student/test-series/MyAttemptsTab';
import { useForm, FormProvider } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';

const TestSeriesDetailPage = () => {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug;
    const user = getFromLocalStorage('authToken');

    const [showEnrollConfirm, setShowEnrollConfirm] = useState(false);
    const [showCounselorModal, setShowCounselorModal] = useState(false);
    const [isSubmittingRequest, setIsSubmittingRequest] = useState(false);

    // Form for counselor request
    const counselorForm = useForm({
        defaultValues: {
            email: '',
            mobileNumber: ''
        }
    });

    // Initialize email from localStorage when modal opens
    useEffect(() => {
        if (showCounselorModal) {
            const storedEmail = localStorage.getItem('email');
            if (storedEmail) {
                counselorForm.setValue('email', storedEmail);
            }
        }
    }, [showCounselorModal]);

    const { data: seriesData, isLoading, error, refetch } = useGetTestSeriesDetailsBySlugQuery(slug, {
        refetchOnMountOrArgChange: true,
        refetchOnFocus: true
    });
    const { data: progressData, isLoading: isLoadingProgress } = useGetMyTestSeriesProgressQuery(
        seriesData?._id || seriesData?.testSeries?._id,
        {
            skip: !seriesData?.isEnrolled || !seriesData?._id,
            refetchOnMountOrArgChange: true,
            refetchOnFocus: true
        }
    );
    const [enrollInFreeSeries] = useEnrollInFreeTestSeriesMutation();
    const [enrollInSeries, { isLoading: isEnrolling }] = useEnrollInTestSeriesMutation();

    // Set default active tab based on enrollment status
    const [activeTab, setActiveTab] = useState(seriesData?.isEnrolled ? 'tests' : 'overview');

    // Update active tab when enrollment status changes
    useEffect(() => {
        if (seriesData?.isEnrolled && activeTab === 'overview') {
            setActiveTab('tests');
        }
    }, [seriesData?.isEnrolled]);

    // Refetch data when user authentication changes (e.g., after login)
    useEffect(() => {
        if (refetch && user) {
            refetch();
        }
    }, [user, refetch]);

    const testSeries = seriesData?.testSeries || seriesData;
    const myProgress = progressData?.progress;

    const handleEnroll = async () => {
        if (!user) {
            toast.error('Please login to enroll');
            router.push(`/login?redirect=/test-series/${slug}`);
            return;
        }

        try {
            const seriesId = seriesData?._id || seriesData?.testSeries?._id;

            // For free test series - direct enrollment
            if (testSeries?.pricing?.isFree) {
                await enrollInFreeSeries(seriesId).unwrap();
                toast.success('Successfully enrolled in test series!');
                setShowEnrollConfirm(false);
                // Refresh the page to show enrolled state
                window.location.reload();
            } else {
                // For paid test series - show counselor contact modal
                setShowEnrollConfirm(false);
                setShowCounselorModal(true);
            }
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to enroll');
        }
    };

    const handleCounselorRequest = counselorForm.handleSubmit(async (formData) => {
        try {
            setIsSubmittingRequest(true);

            const testSeriesId = seriesData?._id || seriesData?.testSeries?._id;
            // user is the token string itself, not an object with .token property
            const token = user;

            // Extract 10-digit mobile number (remove country code)
            const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
            const mobileNumber = digitsOnly.slice(-10); // Get last 10 digits

            // Call API to submit counselor request
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/student/test-series/${testSeriesId}/request-counselor`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        mobileNumber: mobileNumber,
                        email: formData.email.trim().toLowerCase()
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to submit request');
            }

            // Show appropriate success message
            if (data.alreadyExists) {
                toast.success('You have already submitted a request for this test series. Our counselor will contact you soon.', {
                    duration: 5000
                });
            } else {
                toast.success('Request submitted successfully! Our counselor will contact you soon.', {
                    duration: 5000
                });
            }

            setShowCounselorModal(false);
            counselorForm.reset();
        } catch (error) {
            console.error('Counselor request error:', error);
            toast.error(error.message || 'Failed to submit request. Please try again.');
        } finally {
            setIsSubmittingRequest(false);
        }
    });

    // Get test status
    const getTestStatus = (testItem) => {
        if (!seriesData?.isEnrolled) return 'locked';

        // Check if test is locked
        if (testItem.isLocked) {
            if (testItem.unlockDate && new Date(testItem.unlockDate) > new Date()) {
                return 'scheduled';
            }
            return 'locked';
        }

        // Check if test has attempts
        const testId = testItem.test?._id;
        const testProgress = seriesData?.userProgress?.tests?.find(t => t.testId === testId);
        if (testProgress) {
            if (testProgress.status === 'completed') return 'completed';
            if (testProgress.status === 'in_progress') return 'in_progress';
        }

        // Check due date
        if (testItem.dueDate && new Date(testItem.dueDate) < new Date()) {
            return 'expired';
        }

        return 'available';
    };

    // Get status color and icon
    const getStatusDisplay = (status) => {
        switch (status) {
            case 'completed':
                return {
                    color: 'bg-green-100 text-green-700',
                    icon: <PiCheckCircle size={20} />,
                    text: 'Completed'
                };
            case 'in_progress':
                return {
                    color: 'bg-yellow-100 text-yellow-700',
                    icon: <PiTimer size={20} />,
                    text: 'In Progress'
                };
            case 'available':
                return {
                    color: 'bg-blue-100 text-blue-700',
                    icon: <PiPlay size={20} />,
                    text: 'Start Test'
                };
            case 'scheduled':
                return {
                    color: 'bg-orange-100 text-orange-700',
                    icon: <PiCalendarBlank size={20} />,
                    text: 'Scheduled'
                };
            case 'expired':
                return {
                    color: 'bg-red-100 text-red-700',
                    icon: <PiXCircle size={20} />,
                    text: 'Expired'
                };
            case 'locked':
            default:
                return {
                    color: 'bg-gray-100 text-gray-700',
                    icon: <PiLockSimple size={20} />,
                    text: 'Locked'
                };
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading test series...</p>
                </div>
            </div>
        );
    }

    if (error || !testSeries) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Test series not found</p>
                    <Link
                        href="/test-series"
                        className="text-[#00906D] hover:underline"
                    >
                        Back to Test Series
                    </Link>
                </div>
            </div>
        );
    }

    const tabs = seriesData?.isEnrolled ? [
        { id: 'tests', label: `Tests (${testSeries.tests?.length || 0})` },
        { id: 'overview', label: 'Overview' },
        { id: 'myattempts', label: 'My Attempts' },
        { id: 'leaderboard', label: 'Leaderboard' }
    ] : [
        { id: 'overview', label: 'Overview' },
        { id: 'tests', label: `Tests (${testSeries.tests?.length || 0})` },
        { id: 'leaderboard', label: 'Leaderboard' }
    ];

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
                                <span>Back to Test Series</span>
                            </Link>

                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                                <div className="flex-1">
                                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                        {testSeries.title}
                                    </h1>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                        <span className="flex items-center gap-1">
                                            <PiBookOpenText size={18} />
                                            {testSeries.category}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <PiListNumbers size={18} />
                                            {testSeries.stats?.totalTests || 0} Tests
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <PiClock size={18} />
                                            {Math.round((testSeries.stats?.totalDuration || 0) / 60)}h Duration
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <PiUsers size={18} />
                                            {testSeries.stats?.totalEnrollments || 0} Enrolled
                                        </span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-3">
                                    {seriesData?.isEnrolled ? (
                                        <Link
                                            href={`/test-series/${slug}/progress`}
                                            className="px-6 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] text-center"
                                        >
                                            View Progress
                                        </Link>
                                    ) : (
                                        <>
                                            {testSeries.pricing?.isFree ? (
                                                <button
                                                    onClick={handleEnroll}
                                                    disabled={isEnrolling}
                                                    className="px-6 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                                >
                                                    {isEnrolling ? (
                                                        <>
                                                            <PiSpinnerGap className="animate-spin" size={20} />
                                                            Enrolling...
                                                        </>
                                                    ) : (
                                                        'Enroll Now (Free)'
                                                    )}
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        if (!user) {
                                                            toast.error('Please login to enroll');
                                                            router.push(`/login?redirect=/test-series/${slug}`);
                                                            return;
                                                        }
                                                        setShowCounselorModal(true);
                                                    }}
                                                    className="px-6 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                                >
                                                    Enroll Now - ₹{testSeries.pricing?.discountedPrice || testSeries.pricing?.price}
                                                </button>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white border-b">
                        <div className="container mx-auto px-4">
                            <div className="flex space-x-8 overflow-x-auto">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${activeTab === tab.id
                                            ? 'border-[#00906D] text-[#00906D]'
                                            : 'border-transparent text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="container mx-auto px-4 py-8">
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div className="lg:col-span-2 space-y-6">
                                    {/* Enrollment Availability Alert */}
                                    {!seriesData?.isEnrolled && testSeries?.enrollmentAvailability && (
                                        <div className={`rounded-lg p-4 ${
                                            testSeries.enrollmentAvailability.isFull ? 'bg-red-50 border border-red-200' :
                                            !testSeries.enrollmentAvailability.isOpen ? 'bg-yellow-50 border border-yellow-200' :
                                            'bg-blue-50 border border-blue-200'
                                        }`}>
                                            <div className="flex items-start gap-3">
                                                <PiInfo className={`mt-1 ${
                                                    testSeries.enrollmentAvailability.isFull ? 'text-red-600' :
                                                    !testSeries.enrollmentAvailability.isOpen ? 'text-yellow-600' :
                                                    'text-blue-600'
                                                }`} size={24} />
                                                <div className="flex-1">
                                                    <p className={`font-semibold mb-1 ${
                                                        testSeries.enrollmentAvailability.isFull ? 'text-red-900' :
                                                        !testSeries.enrollmentAvailability.isOpen ? 'text-yellow-900' :
                                                        'text-blue-900'
                                                    }`}>
                                                        {testSeries.enrollmentAvailability.isFull ? 'Enrollment Full' :
                                                         !testSeries.enrollmentAvailability.isOpen ? 'Enrollment Not Open' :
                                                         'Enrollment Open'}
                                                    </p>
                                                    {testSeries.enrollmentAvailability.isFull ? (
                                                        <p className="text-sm text-red-700">This test series has reached its enrollment limit.</p>
                                                    ) : !testSeries.enrollmentAvailability.isOpen ? (
                                                        <p className="text-sm text-yellow-700">
                                                            {testSeries.enrollmentAvailability.openDate &&
                                                                `Opens on ${new Date(testSeries.enrollmentAvailability.openDate).toLocaleDateString()}`}
                                                        </p>
                                                    ) : (
                                                        <div className="text-sm text-blue-700">
                                                            {testSeries.enrollmentAvailability.spotsRemaining > 0 && (
                                                                <p className="font-medium">{testSeries.enrollmentAvailability.spotsRemaining} spots remaining</p>
                                                            )}
                                                            {testSeries.enrollmentAvailability.closeDate && (
                                                                <p>Enrollment closes on {new Date(testSeries.enrollmentAvailability.closeDate).toLocaleDateString()}</p>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Key Highlights */}
                                    {seriesData?.keyHighlights && (
                                        <div className="bg-white rounded-lg shadow-sm p-6">
                                            <h2 className="text-xl font-semibold mb-4">Key Highlights</h2>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div className="flex items-start gap-3">
                                                    <PiListNumbers className="text-[#00906D] mt-1" size={24} />
                                                    <div>
                                                        <p className="font-medium">{seriesData.keyHighlights.totalTests}</p>
                                                        <p className="text-sm text-gray-600">Tests</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <PiTarget className="text-[#00906D] mt-1" size={24} />
                                                    <div>
                                                        <p className="font-medium">{seriesData.keyHighlights.totalQuestions}</p>
                                                        <p className="text-sm text-gray-600">Questions</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <PiClock className="text-[#00906D] mt-1" size={24} />
                                                    <div>
                                                        <p className="font-medium">{seriesData.keyHighlights.totalDuration}</p>
                                                        <p className="text-sm text-gray-600">Duration</p>
                                                    </div>
                                                </div>
                                                {seriesData.keyHighlights.certificateIncluded && (
                                                    <div className="flex items-start gap-3">
                                                        <PiTrophy className="text-[#00906D] mt-1" size={24} />
                                                        <div>
                                                            <p className="font-medium">Certificate</p>
                                                            <p className="text-sm text-gray-600">Included</p>
                                                        </div>
                                                    </div>
                                                )}
                                                {seriesData.keyHighlights.detailedAnalytics && (
                                                    <div className="flex items-start gap-3">
                                                        <PiChartBar className="text-[#00906D] mt-1" size={24} />
                                                        <div>
                                                            <p className="font-medium">Analytics</p>
                                                            <p className="text-sm text-gray-600">Detailed</p>
                                                        </div>
                                                    </div>
                                                )}
                                                {seriesData.keyHighlights.leaderboardEnabled && (
                                                    <div className="flex items-start gap-3">
                                                        <PiStar className="text-[#00906D] mt-1" size={24} />
                                                        <div>
                                                            <p className="font-medium">Leaderboard</p>
                                                            <p className="text-sm text-gray-600">Enabled</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Description */}
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <h2 className="text-xl font-semibold mb-4">About this Test Series</h2>
                                        {testSeries.detailedDescription ? (
                                            <LexicalDisplay contentJsonString={testSeries.detailedDescription} />
                                        ) : testSeries.description ? (
                                            <LexicalDisplay contentJsonString={testSeries.description} />
                                        ) : (
                                            <p className="text-gray-500 italic">No description available.</p>
                                        )}
                                    </div>

                                    {/* Test Breakdown */}
                                    {(testSeries.stats?.difficultyBreakdown || testSeries.stats?.testTypeBreakdown) && (
                                        <div className="bg-white rounded-lg shadow-sm p-6">
                                            <h2 className="text-xl font-semibold mb-4">Test Distribution</h2>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {/* Difficulty Breakdown */}
                                                {testSeries.stats?.difficultyBreakdown && (
                                                    <div>
                                                        <h3 className="font-medium mb-3 text-gray-700">By Difficulty</h3>
                                                        <div className="space-y-2">
                                                            {Object.entries(testSeries.stats.difficultyBreakdown).map(([level, count]) => (
                                                                count > 0 && (
                                                                    <div key={level} className="flex items-center justify-between">
                                                                        <span className="text-sm text-gray-600">{level}</span>
                                                                        <span className="text-sm font-medium">{count} {count === 1 ? 'test' : 'tests'}</span>
                                                                    </div>
                                                                )
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Test Type Breakdown */}
                                                {testSeries.stats?.testTypeBreakdown && (
                                                    <div>
                                                        <h3 className="font-medium mb-3 text-gray-700">By Type</h3>
                                                        <div className="space-y-2">
                                                            {Object.entries(testSeries.stats.testTypeBreakdown).map(([type, count]) => (
                                                                <div key={type} className="flex items-center justify-between">
                                                                    <span className="text-sm text-gray-600">{type}</span>
                                                                    <span className="text-sm font-medium">{count} {count === 1 ? 'test' : 'tests'}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Recent Attempts (if enrolled) */}
                                    {seriesData?.isEnrolled && seriesData?.userAttempts && seriesData.userAttempts.length > 0 && (
                                        <div className="bg-white rounded-lg shadow-sm p-6">
                                            <h2 className="text-xl font-semibold mb-4">Recent Attempts</h2>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-sm">
                                                    <thead className="border-b">
                                                        <tr>
                                                            <th className="text-left py-2 px-2">Test</th>
                                                            <th className="text-right py-2 px-2">Score</th>
                                                            <th className="text-right py-2 px-2">Percentage</th>
                                                            <th className="text-right py-2 px-2">Time</th>
                                                            <th className="text-right py-2 px-2">Date</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {seriesData.userAttempts.map((attempt, idx) => (
                                                            <tr key={idx} className="border-b last:border-0">
                                                                <td className="py-2 px-2 text-gray-900">{attempt.testId?.title || 'Test'}</td>
                                                                <td className="py-2 px-2 text-right font-medium">
                                                                    {attempt.score?.marksObtained || 0}/{attempt.score?.totalMarks || 0}
                                                                </td>
                                                                <td className="py-2 px-2 text-right">
                                                                    <span className={`font-medium ${
                                                                        (attempt.percentage || 0) >= 80 ? 'text-green-600' :
                                                                        (attempt.percentage || 0) >= 60 ? 'text-blue-600' :
                                                                        'text-orange-600'
                                                                    }`}>
                                                                        {attempt.percentage || 0}%
                                                                    </span>
                                                                </td>
                                                                <td className="py-2 px-2 text-right text-gray-600">
                                                                    {Math.floor((attempt.timeTaken || 0) / 60)}m
                                                                </td>
                                                                <td className="py-2 px-2 text-right text-gray-600">
                                                                    {attempt.completedAt ? new Date(attempt.completedAt).toLocaleDateString() : '-'}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Sidebar */}
                                <div className="space-y-6">
                                    {/* Price Card */}
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <h3 className="text-lg font-semibold mb-4">Test Series Details</h3>
                                        <div className="space-y-3">
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Access Type</span>
                                                <span className="font-medium">
                                                    {testSeries.access?.type === 'lifetime' ? 'Lifetime' :
                                                        `${testSeries.access?.durationValue} ${testSeries.access?.durationUnit}`}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Language</span>
                                                <span className="font-medium">{testSeries.metadata?.language || 'English'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Difficulty</span>
                                                <span className="font-medium capitalize">{testSeries.difficulty || 'Mixed'}</span>
                                            </div>
                                            {testSeries.settings?.certificateEnabled && (
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Certificate</span>
                                                    <span className="font-medium text-green-600">Available</span>
                                                </div>
                                            )}
                                        </div>

                                        {!seriesData?.isEnrolled && (
                                            <div className="mt-6 pt-6 border-t">
                                                {testSeries.pricing?.isFree ? (
                                                    <div className="text-center">
                                                        <p className="text-2xl font-bold text-green-600 mb-2">FREE</p>
                                                        <button
                                                            onClick={handleEnroll}
                                                            disabled={isEnrolling}
                                                            className="w-full px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50"
                                                        >
                                                            {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="text-center">
                                                        {testSeries.pricing?.discountedPrice && testSeries.pricing.discountedPrice < testSeries.pricing.price ? (
                                                            <>
                                                                <p className="text-2xl font-bold text-gray-900">
                                                                    ₹{testSeries.pricing.discountedPrice}
                                                                </p>
                                                                <p className="text-gray-500 line-through">
                                                                    ₹{testSeries.pricing.price}
                                                                </p>
                                                                <p className="text-green-600 text-sm mb-4">
                                                                    Save {Math.round(((testSeries.pricing.price - testSeries.pricing.discountedPrice) / testSeries.pricing.price) * 100)}%
                                                                </p>
                                                            </>
                                                        ) : (
                                                            <p className="text-2xl font-bold text-gray-900 mb-4">
                                                                ₹{testSeries.pricing?.price}
                                                            </p>
                                                        )}
                                                        <button
                                                            onClick={() => {
                                                                if (!user) {
                                                                    toast.error('Please login to enroll');
                                                                    router.push(`/login?redirect=/test-series/${slug}`);
                                                                    return;
                                                                }
                                                                setShowCounselorModal(true);
                                                            }}
                                                            className="w-full px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                                        >
                                                            Enroll Now
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Progress Card (if enrolled) */}
                                    {seriesData?.isEnrolled && (
                                        <div className="bg-white rounded-lg shadow-sm p-6">
                                            <h3 className="text-lg font-semibold mb-4">Your Progress</h3>
                                            {seriesData.userProgress ? (
                                                <div className="space-y-4">
                                                    <div>
                                                        <div className="flex justify-between text-sm mb-1">
                                                            <span>Overall Progress</span>
                                                            <span>{seriesData.userProgress.overallProgress || 0}%</span>
                                                        </div>
                                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                                            <div
                                                                className="bg-[#00906D] h-2 rounded-full transition-all"
                                                                style={{ width: `${seriesData.userProgress.overallProgress || 0}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                            <p className="text-2xl font-bold text-gray-900">{seriesData.userProgress.testsCompleted || 0}</p>
                                                            <p className="text-xs text-gray-600">Completed</p>
                                                        </div>
                                                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                            <p className="text-2xl font-bold text-gray-900">{seriesData.userProgress.testsInProgress || 0}</p>
                                                            <p className="text-xs text-gray-600">In Progress</p>
                                                        </div>
                                                    </div>
                                                    <div className="pt-3 border-t space-y-2">
                                                        <div className="flex justify-between text-sm">
                                                            <span className="text-gray-600">Average Score</span>
                                                            <span className="font-semibold">{seriesData.userProgress.averageScore || 0}%</span>
                                                        </div>
                                                        {seriesData.userProgress.highestScore > 0 && (
                                                            <div className="flex justify-between text-sm">
                                                                <span className="text-gray-600">Best Score</span>
                                                                <span className="font-semibold text-green-600">{seriesData.userProgress.highestScore}%</span>
                                                            </div>
                                                        )}
                                                        {seriesData.userProgress.lowestScore > 0 && (
                                                            <div className="flex justify-between text-sm">
                                                                <span className="text-gray-600">Lowest Score</span>
                                                                <span className="font-semibold text-orange-600">{seriesData.userProgress.lowestScore}%</span>
                                                            </div>
                                                        )}
                                                        {seriesData.userProgress.totalTimeTaken > 0 && (
                                                            <div className="flex justify-between text-sm">
                                                                <span className="text-gray-600">Time Spent</span>
                                                                <span className="font-semibold">{Math.floor(seriesData.userProgress.totalTimeTaken / 60)}h {seriesData.userProgress.totalTimeTaken % 60}m</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-center py-6">
                                                    <p className="text-gray-500 text-sm">No progress yet. Start a test to begin tracking your progress.</p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Tests Tab */}
                        {activeTab === 'tests' && (
                            <div className="space-y-4">
                                {testSeries.tests?.map((testItem, index) => {
                                    const test = testItem.test;
                                    const status = getTestStatus(testItem);
                                    const statusDisplay = getStatusDisplay(status);
                                    const testProgress = seriesData?.userProgress?.tests?.find(t => t.testId === test?._id);

                                    return (
                                        <div key={testItem._id || index} className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                                                        <h3 className="text-base md:text-lg font-semibold">
                                                            {index + 1}. {test?.title || 'Test'}
                                                        </h3>
                                                        <span className={`px-3 py-1 rounded-full text-xs sm:text-sm flex items-center gap-1 w-fit ${statusDisplay.color}`}>
                                                            {statusDisplay.icon}
                                                            <span className="whitespace-nowrap">{statusDisplay.text}</span>
                                                        </span>
                                                    </div>

                                                    {test?.description && (
                                                        <p className="text-sm md:text-base text-gray-600 mb-3">{test.description}</p>
                                                    )}

                                                    <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs sm:text-sm text-gray-600">
                                                        <span className="flex items-center gap-1">
                                                            <PiListNumbers size={16} />
                                                            {test?.totalQuestions || 0} Questions
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <PiClock size={16} />
                                                            {test?.duration || 0} min
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <PiTarget size={16} />
                                                            {test?.totalMarks || 0} Marks
                                                        </span>
                                                        {test?.difficulty && (
                                                            <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">
                                                                {test.difficulty}
                                                            </span>
                                                        )}
                                                        {testItem.unlockDate && (
                                                            <span className="flex items-center gap-1">
                                                                <PiCalendarBlank size={16} />
                                                                <span className="whitespace-nowrap">Unlocks: {new Date(testItem.unlockDate).toLocaleDateString()}</span>
                                                            </span>
                                                        )}
                                                        {testItem.dueDate && (
                                                            <span className="flex items-center gap-1 text-orange-600">
                                                                <PiWarning size={16} />
                                                                <span className="whitespace-nowrap">Due: {new Date(testItem.dueDate).toLocaleDateString()}</span>
                                                            </span>
                                                        )}
                                                    </div>

                                                    {testProgress && (
                                                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                                                            <div className="grid grid-cols-3 gap-2 md:gap-4 text-xs sm:text-sm">
                                                                <div>
                                                                    <p className="text-gray-600">Score</p>
                                                                    <p className="font-semibold">{testProgress.score}%</p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-gray-600">Attempts</p>
                                                                    <p className="font-semibold">{testProgress.attempts}</p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-gray-600">Time</p>
                                                                    <p className="font-semibold">{testProgress.timeTaken} min</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="w-full md:w-auto md:ml-4 md:min-w-[140px]">
                                                    {status === 'available' && (
                                                        <Link
                                                            href={`/test-series/${slug}/test/${test?._id}`}
                                                            className="w-full px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] inline-flex items-center justify-center gap-2 text-sm md:text-base"
                                                        >
                                                            <PiPlay size={18} />
                                                            Start Test
                                                        </Link>
                                                    )}
                                                    {status === 'completed' && (
                                                        <div className="space-y-2">
                                                            <Link
                                                                href={`/test-series/${slug}/test/${test?._id}/result`}
                                                                className="block w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-center text-sm md:text-base"
                                                            >
                                                                View Result
                                                            </Link>
                                                            {testProgress?.canRetake && (
                                                                <Link
                                                                    href={`/test-series/${slug}/test/${test?._id}`}
                                                                    className="block w-full px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] text-center text-sm md:text-base"
                                                                >
                                                                    Retake Test
                                                                </Link>
                                                            )}
                                                        </div>
                                                    )}
                                                    {status === 'in_progress' && (
                                                        <Link
                                                            href={`/test-series/${slug}/test/${test?._id}`}
                                                            className="w-full px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 inline-flex items-center justify-center gap-2 text-sm md:text-base"
                                                        >
                                                            <PiTimer size={18} />
                                                            Resume Test
                                                        </Link>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}

                                {(!testSeries.tests || testSeries.tests.length === 0) && (
                                    <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                                        <p className="text-gray-500">No tests available in this series yet.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Leaderboard Tab */}
                        {activeTab === 'leaderboard' && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold mb-4">Leaderboard</h2>
                                {testSeries.settings?.features?.leaderboard ? (
                                    <TestSeriesLeaderboard slug={slug} />
                                ) : (
                                    <p className="text-gray-500 text-center py-8">
                                        Leaderboard is not available for this test series.
                                    </p>
                                )}
                            </div>
                        )}

                        {/* My Attempts Tab */}
                        {activeTab === 'myattempts' && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold mb-4">My Attempts</h2>
                                <MyAttemptsTab testSeriesId={slug} slug={slug} />
                            </div>
                        )}
                    </div>

                    {/* Enrollment Confirmation Modal */}
                    {showEnrollConfirm && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                                <h3 className="text-xl font-semibold mb-4">
                                    {testSeries.pricing?.isFree ? 'Confirm Enrollment' : 'Proceed to Checkout'}
                                </h3>
                                <div className="mb-6">
                                    <p className="text-gray-600 mb-4">
                                        You are about to {testSeries.pricing?.isFree ? 'enroll in' : 'purchase'} <strong>{testSeries.title}</strong>
                                    </p>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <div className="flex justify-between mb-2">
                                            <span>Price</span>
                                            <span className="font-medium">
                                                {testSeries.pricing?.isFree
                                                    ? 'FREE'
                                                    : `₹${testSeries.pricing?.discountedPrice || testSeries.pricing?.price}`
                                                }
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Access</span>
                                            <span className="font-medium">
                                                {testSeries.access?.type === 'lifetime' ? 'Lifetime' :
                                                    `${testSeries.access?.durationValue} ${testSeries.access?.durationUnit}`}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setShowEnrollConfirm(false)}
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleEnroll}
                                        disabled={isEnrolling}
                                        className="flex-1 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isEnrolling ? (
                                            <>
                                                <PiSpinnerGap className="animate-spin" size={20} />
                                                Processing...
                                            </>
                                        ) : (
                                            testSeries.pricing?.isFree ? 'Confirm Enrollment' : 'Proceed to Checkout'
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Counselor Contact Modal for Paid Test Series */}
                    {showCounselorModal && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                                    Request Counselor Callback
                                </h3>

                                <FormProvider {...counselorForm}>
                                    <form onSubmit={handleCounselorRequest}>
                                        <div className="mb-6">
                                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                                                <div className="flex items-start gap-3">
                                                    <PiInfo className="text-blue-600 mt-0.5 flex-shrink-0" size={20} />
                                                    <p className="text-sm text-blue-900">
                                                        Since this is a paid test series, our counselor will contact you to discuss the course details and enrollment process.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                {/* Email Field */}
                                                <FormField
                                                    type="email"
                                                    name="email"
                                                    label="Email Address"
                                                    placeholder="Enter your email address"
                                                    rules={{
                                                        required: 'Email is required',
                                                        pattern: {
                                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                            message: 'Please enter a valid email address'
                                                        }
                                                    }}
                                                />

                                                {/* Mobile Number Field */}
                                                <FormField
                                                    type="phone"
                                                    name="mobileNumber"
                                                    label="Mobile Number"
                                                    placeholder="Enter your mobile number"
                                                    defaultCountry="in"
                                                    rules={{
                                                        required: 'Mobile number is required',
                                                        validate: (value) => {
                                                            // Remove all non-digit characters including country code
                                                            const digitsOnly = value.replace(/\D/g, '');
                                                            // For Indian numbers, it will be 91XXXXXXXXXX (12 digits)
                                                            // Extract last 10 digits
                                                            const phoneNumber = digitsOnly.slice(-10);
                                                            return phoneNumber.length === 10 || 'Mobile number must be 10 digits';
                                                        }
                                                    }}
                                                />

                                                {/* Test Series Info */}
                                                <div className="bg-gray-50 p-4 rounded-lg">
                                                    <p className="text-sm text-gray-600 mb-2">Test Series:</p>
                                                    <p className="font-medium text-gray-900">{testSeries.title}</p>
                                                    <div className="flex justify-between mt-2 pt-2 border-t border-gray-200">
                                                        <span className="text-sm text-gray-600">Price:</span>
                                                        <span className="font-semibold text-[#00906D]">
                                                            ₹{testSeries.pricing?.discountedPrice || testSeries.pricing?.price}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowCounselorModal(false);
                                                    counselorForm.reset();
                                                }}
                                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                                disabled={isSubmittingRequest}
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={isSubmittingRequest}
                                                className="flex-1 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
                                            >
                                                {isSubmittingRequest ? (
                                                    <>
                                                        <PiSpinnerGap className="animate-spin" size={20} />
                                                        Submitting...
                                                    </>
                                                ) : (
                                                    'Submit Request'
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </FormProvider>
                            </div>
                        </div>
                    )}
                </div>
    );
};

export default TestSeriesDetailPage;