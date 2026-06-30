// app/test-series/[slug]/test/[testId]/result/page.js
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import {
    PiArrowLeft,
    PiCheckCircle,
    PiXCircle,
    PiClock,
    PiListNumbers,
    PiChartBar,
    PiMedal,
    PiTrophy,
    PiDownloadSimple,
    PiEye,
    PiSpinnerGap,
    PiTarget,
    PiTrendUp,
    PiPercent,
    PiShareNetwork,
    PiPrinter,
    PiEnvelope,
    PiCertificate,
    PiBookmark,
    PiWarning,
    PiRanking,
    PiUsers
} from 'react-icons/pi';
import {
    useGetTestResultQuery,
    useGetTestAnalyticsQuery,
    useGetTestComparisonQuery,
    useDownloadTestReportMutation,
    useGetTestCertificateQuery
} from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { toast } from 'react-hot-toast';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

// Import the three new components
import TestResultAnalytics from '@/components/custom/student/test-series/TestResultAnalytics';
import TestResultComparison from '@/components/custom/student/test-series/TestResultComparison';

const TestResultPage = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();
    const { slug, testId } = params;
    const attemptId = searchParams.get('attemptId');

    const [activeTab, setActiveTab] = useState('overview');
    const [showShareModal, setShowShareModal] = useState(false);
    const [showCertificate, setShowCertificate] = useState(false);

    // API Queries
    const { data: resultData, isLoading: isLoadingResult } = useGetTestResultQuery(
        { testId, attemptId },
        { skip: !attemptId }
    );

    const { data: analyticsData, isLoading: isLoadingAnalytics } = useGetTestAnalyticsQuery(
        { testId, attemptId },
        { skip: !attemptId || activeTab !== 'analysis' }
    );

    const { data: comparisonData, isLoading: isLoadingComparison } = useGetTestComparisonQuery(
        { testId, attemptId },
        { skip: !attemptId || activeTab !== 'comparison' }
    );

    const { data: certificateData } = useGetTestCertificateQuery(
        { testId, attemptId },
        { skip: !attemptId || !resultData?.result?.certificateEligible }
    );

    const [downloadReport, { isLoading: isDownloading }] = useDownloadTestReportMutation();

    // Handle report download
    const handleDownloadReport = async () => {
        try {
            const blob = await downloadReport({ testId, attemptId }).unwrap();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `test-report-${attemptId}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            toast.success('Report downloaded successfully!');
        } catch (error) {
            toast.error('Failed to download report');
        }
    };

    // Handle print
    const handlePrint = () => {
        window.print();
    };

    // Handle share
    const handleShare = (platform) => {
        const shareText = `I scored ${result?.percentage}% in ${result?.testTitle}! 🎉`;
        const shareUrl = window.location.href;

        switch (platform) {
            case 'whatsapp':
                window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`);
                break;
            case 'twitter':
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`);
                break;
            case 'linkedin':
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`);
                break;
            case 'email':
                window.location.href = `mailto:?subject=Test Result&body=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
                break;
        }
        setShowShareModal(false);
    };

    if (!attemptId) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">No attempt ID provided</p>
                    <Link href={`/test-series/${slug}`} className="text-[#00906D] hover:underline">
                        Back to Test Series
                    </Link>
                </div>
            </div>
        );
    }

    if (isLoadingResult) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading results...</p>
                </div>
            </div>
        );
    }

    const result = resultData?.result;
    const analytics = analyticsData?.analytics;
    const comparison = comparisonData?.comparison;

    // Calculate percentile color
    const getPercentileColor = (percentile) => {
        if (percentile >= 90) return 'text-green-600';
        if (percentile >= 75) return 'text-blue-600';
        if (percentile >= 50) return 'text-yellow-600';
        return 'text-red-600';
    };

    // Get grade based on percentage
    const getGrade = (percentage) => {
        if (percentage >= 90) return { grade: 'A+', color: 'text-green-600' };
        if (percentage >= 80) return { grade: 'A', color: 'text-green-600' };
        if (percentage >= 70) return { grade: 'B+', color: 'text-blue-600' };
        if (percentage >= 60) return { grade: 'B', color: 'text-blue-600' };
        if (percentage >= 50) return { grade: 'C', color: 'text-yellow-600' };
        if (percentage >= 40) return { grade: 'D', color: 'text-orange-600' };
        return { grade: 'F', color: 'text-red-600' };
    };

    const grade = getGrade(result?.percentage || 0);

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'analysis', label: 'Detailed Analysis' },
        { id: 'comparison', label: 'Performance Comparison' }
    ];

    return (
        <div className="min-h-screen bg-gray-50 print:bg-white">
                    {/* Header */}
                    <div className="bg-white shadow-sm print:shadow-none">
                        <div className="container mx-auto px-3 md:px-4 py-4 md:py-6">
                            <Link
                                href={`/test-series/${slug}`}
                                className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3 md:mb-4 print:hidden text-sm md:text-base"
                            >
                                <PiArrowLeft size={18} />
                                <span>Back to Test Series</span>
                            </Link>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                                <div className="flex-1 min-w-0">
                                    <h1 className="text-xl md:text-2xl font-bold text-gray-900">Test Results</h1>
                                    <p className="text-sm md:text-base text-gray-600 mt-1 truncate">{result?.testTitle}</p>
                                    <p className="text-xs md:text-sm text-gray-500 mt-1">
                                        Submitted: {new Date(result?.submittedAt).toLocaleString()}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2 print:hidden">
                                    {result?.certificateEligible && (
                                        <button
                                            onClick={() => setShowCertificate(true)}
                                            className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
                                        >
                                            <PiCertificate size={16} />
                                            <span className="hidden sm:inline">Certificate</span>
                                        </button>
                                    )}
                                    <button
                                        onClick={() => setShowShareModal(true)}
                                        className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
                                    >
                                        <PiShareNetwork size={16} />
                                        <span className="hidden sm:inline">Share</span>
                                    </button>
                                    <button
                                        onClick={handlePrint}
                                        className="hidden md:flex px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 items-center gap-2 text-sm"
                                    >
                                        <PiPrinter size={16} />
                                        Print
                                    </button>
                                    <Link
                                        href={`/test-series/${slug}/test/${testId}/review?attemptId=${attemptId}`}
                                        className="px-3 md:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
                                    >
                                        <PiEye size={16} />
                                        <span className="hidden sm:inline">Review</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Result Summary Card */}
                    <div className="container mx-auto px-3 md:px-4 py-4 md:py-8">
                        <div className="bg-white rounded-lg shadow-sm p-4 md:p-8 mb-6 md:mb-8 print:break-inside-avoid">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
                                {/* Score Circle */}
                                <div className="text-center">
                                    <div className="w-32 h-32 md:w-40 md:h-40 mx-auto">
                                        <CircularProgressbar
                                            value={result?.percentage || 0}
                                            text={`${Math.round(result?.percentage || 0)}%`}
                                            styles={buildStyles({
                                                textSize: '20px',
                                                pathColor: result?.percentage >= result?.passingPercentage ? '#00906D' : '#EF4444',
                                                textColor: '#1F2937',
                                                trailColor: '#E5E7EB',
                                            })}
                                        />
                                    </div>
                                    <p className="mt-3 md:mt-4 text-base md:text-lg font-medium text-gray-900">Overall Score</p>
                                    <p className={`text-2xl md:text-3xl font-bold mt-2 ${grade.color}`}>
                                        Grade: {grade.grade}
                                    </p>
                                    {result?.percentile && (
                                        <p className={`text-base md:text-lg mt-2 ${getPercentileColor(result.percentile)}`}>
                                            {result.percentile}th Percentile
                                        </p>
                                    )}
                                </div>

                                {/* Quick Stats */}
                                <div className="md:col-span-3">
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
                                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                                            <PiTarget className="text-[#00906D] mx-auto mb-2" size={24} />
                                            <p className="text-xs md:text-sm text-gray-600">Total Score</p>
                                            <p className="text-lg md:text-2xl font-bold text-gray-900">
                                                {result?.score} / {result?.totalMarks}
                                            </p>
                                        </div>
                                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                                            <PiCheckCircle className="text-green-600 mx-auto mb-2" size={24} />
                                            <p className="text-xs md:text-sm text-gray-600">Correct</p>
                                            <p className="text-lg md:text-2xl font-bold text-green-600">
                                                {result?.correctAnswers}
                                            </p>
                                        </div>
                                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                                            <PiXCircle className="text-red-600 mx-auto mb-2" size={24} />
                                            <p className="text-xs md:text-sm text-gray-600">Incorrect</p>
                                            <p className="text-lg md:text-2xl font-bold text-red-600">
                                                {result?.incorrectAnswers}
                                            </p>
                                        </div>
                                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                                            <PiListNumbers className="text-gray-600 mx-auto mb-2" size={24} />
                                            <p className="text-xs md:text-sm text-gray-600">Unattempted</p>
                                            <p className="text-lg md:text-2xl font-bold text-gray-600">
                                                {result?.unattemptedQuestions}
                                            </p>
                                        </div>
                                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                                            <PiClock className="text-blue-600 mx-auto mb-2" size={24} />
                                            <p className="text-xs md:text-sm text-gray-600">Time Taken</p>
                                            <p className="text-lg md:text-2xl font-bold text-blue-600">
                                                {Math.floor((result?.timeTaken || 0) / 60)}m {(result?.timeTaken || 0) % 60}s
                                            </p>
                                        </div>
                                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                                            <PiPercent className="text-purple-600 mx-auto mb-2" size={24} />
                                            <p className="text-xs md:text-sm text-gray-600">Accuracy</p>
                                            <p className="text-lg md:text-2xl font-bold text-purple-600">
                                                {result?.accuracy}%
                                            </p>
                                        </div>
                                    </div>

                                    {/* Result Status */}
                                    <div className="mt-4 md:mt-6 text-center">
                                        {result?.isPassed ? (
                                            <div className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-green-100 text-green-700 rounded-lg">
                                                <PiTrophy size={20} />
                                                <span className="text-sm md:text-lg font-medium">Congratulations! You Passed</span>
                                            </div>
                                        ) : (
                                            <div className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-red-100 text-red-700 rounded-lg">
                                                <PiXCircle size={20} />
                                                <span className="text-sm md:text-lg font-medium">
                                                    You need {result?.passingPercentage}% to pass
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="bg-white rounded-lg shadow-sm print:hidden">
                            <div className="border-b">
                                <div className="flex space-x-4 md:space-x-8 px-3 md:px-6 overflow-x-auto">
                                    {tabs.map(tab => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`py-3 md:py-4 px-1 border-b-2 font-medium text-xs md:text-sm transition-colors whitespace-nowrap ${activeTab === tab.id
                                                    ? 'border-[#00906D] text-[#00906D]'
                                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                                }`}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-3 md:p-6">
                                {/* Overview Tab */}
                                {activeTab === 'overview' && (
                                    <div className="space-y-6 md:space-y-8">
                                        {/* Performance Highlights */}
                                        <div>
                                            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Performance Highlights</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                                                {/* Rank */}
                                                {result?.rank && result?.totalParticipants && (
                                                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-3 md:p-4 border border-yellow-200">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <PiRanking className="text-yellow-700" size={20} />
                                                            <p className="text-xs md:text-sm text-yellow-700 font-medium">Your Rank</p>
                                                        </div>
                                                        <p className="text-2xl md:text-3xl font-bold text-yellow-900">
                                                            #{result.rank}
                                                        </p>
                                                        <p className="text-xs md:text-sm text-yellow-600 mt-1 flex items-center gap-1">
                                                            <PiUsers size={12} />
                                                            out of {result.totalParticipants}
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Marked for Review */}
                                                {result?.markedForReview !== undefined && (
                                                    <div className="bg-yellow-50 rounded-lg p-3 md:p-4 border border-yellow-200">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <PiBookmark className="text-yellow-600" size={20} />
                                                            <p className="text-xs md:text-sm text-yellow-700 font-medium">Marked for Review</p>
                                                        </div>
                                                        <p className="text-2xl md:text-3xl font-bold text-yellow-900">
                                                            {result.markedForReview}
                                                        </p>
                                                        <p className="text-xs md:text-sm text-yellow-600 mt-1">
                                                            questions flagged
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Warning Count */}
                                                {result?.warningCount !== undefined && (
                                                    <div className={`rounded-lg p-3 md:p-4 border ${
                                                        result.warningCount > 0
                                                            ? 'bg-red-50 border-red-200'
                                                            : 'bg-green-50 border-green-200'
                                                    }`}>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <PiWarning className={result.warningCount > 0 ? 'text-red-600' : 'text-green-600'} size={20} />
                                                            <p className={`text-xs md:text-sm font-medium ${
                                                                result.warningCount > 0 ? 'text-red-700' : 'text-green-700'
                                                            }`}>
                                                                Proctoring Warnings
                                                            </p>
                                                        </div>
                                                        <p className={`text-2xl md:text-3xl font-bold ${
                                                            result.warningCount > 0 ? 'text-red-900' : 'text-green-900'
                                                        }`}>
                                                            {result.warningCount}
                                                        </p>
                                                        <p className={`text-xs md:text-sm mt-1 ${
                                                            result.warningCount > 0 ? 'text-red-600' : 'text-green-600'
                                                        }`}>
                                                            {result.warningCount > 0 ? 'violations detected' : 'clean test'}
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Test Timing */}
                                                <div className="bg-gray-50 rounded-lg p-3 md:p-4 border border-gray-200">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <PiClock className="text-gray-600" size={20} />
                                                        <p className="text-xs md:text-sm text-gray-700 font-medium">Test Duration</p>
                                                    </div>
                                                    <p className="text-lg md:text-xl font-bold text-gray-900">
                                                        {Math.floor((result?.timeTaken || 0) / 60)}m {(result?.timeTaken || 0) % 60}s
                                                    </p>
                                                    <p className="text-xs text-gray-600 mt-2">
                                                        Started: {result?.startedAt ? new Date(result.startedAt).toLocaleTimeString() : 'N/A'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Section-wise Performance */}
                                        <div>
                                            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Section-wise Performance</h3>
                                            <div className="space-y-3">
                                                {result?.sectionWiseAnalysis?.map((section, index) => {
                                                    // Calculate incorrect and unattempted from available data
                                                    const incorrect = section.attempted - section.correct;
                                                    const unattempted = section.totalQuestions - section.attempted;

                                                    return (
                                                        <div key={index} className="bg-gray-50 rounded-lg p-3 md:p-4">
                                                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 mb-2">
                                                                <h4 className="font-medium text-sm md:text-base text-gray-900">{section.sectionName}</h4>
                                                                <span className="text-xs md:text-sm text-gray-600">
                                                                    {section.marksObtained} / {section.totalMarks} marks
                                                                </span>
                                                            </div>
                                                            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                                                                <div
                                                                    className={`h-2 rounded-full transition-all ${
                                                                        section.percentage >= 50 ? 'bg-[#00906D]' : 'bg-red-500'
                                                                    }`}
                                                                    style={{ width: `${Math.max(0, section.percentage)}%` }}
                                                                />
                                                            </div>
                                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                                                <div className="flex flex-col">
                                                                    <span className="text-gray-500 text-xs">Total</span>
                                                                    <span className="text-gray-900 font-medium">{section.totalQuestions}</span>
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <span className="text-green-600 text-xs">Correct</span>
                                                                    <span className="text-green-700 font-medium">{section.correct}</span>
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <span className="text-red-600 text-xs">Incorrect</span>
                                                                    <span className="text-red-700 font-medium">{incorrect}</span>
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <span className="text-gray-600 text-xs">Skipped</span>
                                                                    <span className="text-gray-700 font-medium">{unattempted}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Time Analysis */}
                                        <div>
                                            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Time Analysis</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                                                <div className="bg-blue-50 rounded-lg p-3 md:p-4">
                                                    <p className="text-xs md:text-sm text-blue-600 mb-1">Average Time per Question</p>
                                                    <p className="text-xl md:text-2xl font-bold text-blue-900">
                                                        {Math.round((result?.timeTaken || 0) / (result?.totalQuestions || 1))}s
                                                    </p>
                                                </div>
                                                <div className="bg-green-50 rounded-lg p-3 md:p-4">
                                                    <p className="text-xs md:text-sm text-green-600 mb-1">Time Utilized</p>
                                                    <p className="text-xl md:text-2xl font-bold text-green-900">
                                                        {Math.round(((result?.timeTaken || 0) / ((result?.totalDuration || 1))) * 100)}%
                                                    </p>
                                                </div>
                                                <div className="bg-purple-50 rounded-lg p-3 md:p-4">
                                                    <p className="text-xs md:text-sm text-purple-600 mb-1">Questions per Minute</p>
                                                    <p className="text-xl md:text-2xl font-bold text-purple-900">
                                                        {((result?.attemptedQuestions || 0) / ((result?.timeTaken || 1) / 60)).toFixed(1)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Marking Analysis */}
                                        {(result?.positiveMarks || result?.negativeMarks) && (
                                            <div>
                                                <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Marking Analysis</h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                                                    <div className="bg-green-50 rounded-lg p-3 md:p-4">
                                                        <p className="text-xs md:text-sm text-green-600 mb-1">Positive Marks</p>
                                                        <p className="text-xl md:text-2xl font-bold text-green-900">
                                                            +{result?.positiveMarks || 0}
                                                        </p>
                                                    </div>
                                                    <div className="bg-red-50 rounded-lg p-3 md:p-4">
                                                        <p className="text-xs md:text-sm text-red-600 mb-1">Negative Marks</p>
                                                        <p className="text-xl md:text-2xl font-bold text-red-900">
                                                            {result?.negativeMarks || 0}
                                                        </p>
                                                    </div>
                                                    <div className="bg-blue-50 rounded-lg p-3 md:p-4">
                                                        <p className="text-xs md:text-sm text-blue-600 mb-1">Net Score</p>
                                                        <p className="text-xl md:text-2xl font-bold text-blue-900">
                                                            {result?.score || 0}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Analysis Tab - Using TestResultAnalytics Component */}
                                {activeTab === 'analysis' && (
                                    isLoadingAnalytics ? (
                                        <div className="text-center py-8">
                                            <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto" size={32} />
                                            <p className="text-gray-600 mt-2">Loading detailed analysis...</p>
                                        </div>
                                    ) : (
                                        <TestResultAnalytics analytics={analytics} />
                                    )
                                )}

                                {/* Comparison Tab - Using TestResultComparison Component */}
                                {activeTab === 'comparison' && (
                                    isLoadingComparison ? (
                                        <div className="text-center py-8">
                                            <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto" size={32} />
                                            <p className="text-gray-600 mt-2">Loading comparison data...</p>
                                        </div>
                                    ) : (
                                        <TestResultComparison comparison={comparison} userResult={result} />
                                    )
                                )}
                            </div>
                        </div>

                        {/* Next Steps */}
                        <div className="mt-6 md:mt-8 bg-white rounded-lg shadow-sm p-4 md:p-6 print:hidden">
                            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">What&apos;s Next?</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                                <Link
                                    href={`/test-series/${slug}/test/${testId}/review?attemptId=${attemptId}`}
                                    className="p-3 md:p-4 border border-gray-200 rounded-lg hover:border-[#00906D] hover:shadow-sm transition-all"
                                >
                                    <PiEye className="text-[#00906D] mb-2" size={20} />
                                    <h4 className="font-medium text-sm md:text-base mb-1">Review Solutions</h4>
                                    <p className="text-xs md:text-sm text-gray-600">
                                        Go through detailed solutions and explanations
                                    </p>
                                </Link>

                                <Link
                                    href={`/test-series/${slug}`}
                                    className="p-3 md:p-4 border border-gray-200 rounded-lg hover:border-[#00906D] hover:shadow-sm transition-all"
                                >
                                    <PiListNumbers className="text-[#00906D] mb-2" size={20} />
                                    <h4 className="font-medium text-sm md:text-base mb-1">Take Next Test</h4>
                                    <p className="text-xs md:text-sm text-gray-600">
                                        Continue with the next test in the series
                                    </p>
                                </Link>

                                <Link
                                    href="/test-series"
                                    className="p-3 md:p-4 border border-gray-200 rounded-lg hover:border-[#00906D] hover:shadow-sm transition-all"
                                >
                                    <PiChartBar className="text-[#00906D] mb-2" size={20} />
                                    <h4 className="font-medium text-sm md:text-base mb-1">Explore More</h4>
                                    <p className="text-xs md:text-sm text-gray-600">
                                        Browse other test series to practice
                                    </p>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Share Modal */}
                    {showShareModal && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-4 md:p-6">
                                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">Share Your Result</h3>
                                <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">
                                    Share your achievement with friends and family!
                                </p>
                                <div className="grid grid-cols-2 gap-2 md:gap-3">
                                    <button
                                        onClick={() => handleShare('whatsapp')}
                                        className="p-2 md:p-3 bg-green-500 text-white text-sm md:text-base rounded-lg hover:bg-green-600 flex items-center justify-center gap-2"
                                    >
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={() => handleShare('twitter')}
                                        className="p-2 md:p-3 bg-blue-400 text-white text-sm md:text-base rounded-lg hover:bg-blue-500 flex items-center justify-center gap-2"
                                    >
                                        Twitter
                                    </button>
                                    <button
                                        onClick={() => handleShare('linkedin')}
                                        className="p-2 md:p-3 bg-blue-700 text-white text-sm md:text-base rounded-lg hover:bg-blue-800 flex items-center justify-center gap-2"
                                    >
                                        LinkedIn
                                    </button>
                                    <button
                                        onClick={() => handleShare('email')}
                                        className="p-2 md:p-3 bg-gray-600 text-white text-sm md:text-base rounded-lg hover:bg-gray-700 flex items-center justify-center gap-2"
                                    >
                                        <PiEnvelope size={18} />
                                        Email
                                    </button>
                                </div>
                                <button
                                    onClick={() => setShowShareModal(false)}
                                    className="w-full mt-3 md:mt-4 px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Certificate Modal */}
                    {showCertificate && certificateData && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-4 md:p-6">
                                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">Your Certificate</h3>
                                <div className="aspect-[1.4/1] bg-gray-100 rounded-lg flex items-center justify-center">
                                    {certificateData.certificateUrl ? (
                                        <img
                                            src={getImageWithCacheBuster(certificateData.certificateUrl)}
                                            alt="Certificate"
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <p className="text-sm md:text-base text-gray-500">Certificate preview not available</p>
                                    )}
                                </div>
                                <div className="flex flex-col sm:flex-row gap-2 md:gap-3 mt-4 md:mt-6">
                                    <button
                                        onClick={() => {
                                            if (certificateData.certificateUrl) {
                                                window.open(certificateData.certificateUrl, '_blank');
                                            }
                                        }}
                                        className="flex-1 px-4 py-2 text-sm md:text-base bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                    >
                                        Download Certificate
                                    </button>
                                    <button
                                        onClick={() => setShowCertificate(false)}
                                        className="flex-1 px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg hover:bg-gray-50"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
        </div>
    );
};

export default TestResultPage;