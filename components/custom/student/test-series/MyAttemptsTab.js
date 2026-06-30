// components/custom/student/test-series/MyAttemptsTab.js
import React, { useState } from 'react';
import Link from 'next/link';
import { 
    PiCheckCircle,
    PiXCircle,
    PiClock,
    PiChartBar,
    PiTrophy,
    PiTarget,
    PiSpinnerGap,
    PiCaretRight,
    PiCalendarBlank,
    PiPercent,
    PiTimer,
    PiArrowRight,
    PiMedal,
    PiListNumbers
} from 'react-icons/pi';
import { useGetMyTestSeriesAttemptsNewQuery } from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';

const MyAttemptsTab = ({ testSeriesId, slug }) => {
    const [page, setPage] = useState(1);
    const { data, isLoading, error } = useGetMyTestSeriesAttemptsNewQuery({
        testSeriesId:slug, 
        page, 
        limit: 10 
    });

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <PiSpinnerGap className="animate-spin text-[#00906D]" size={48} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 rounded-lg p-6 text-center">
                <p className="text-red-600">Failed to load attempts data</p>
            </div>
        );
    }

    const { attempts, seriesStats, testWiseSummary, pagination } = data || {};

    // Get performance level color
    const getPerformanceLevelColor = (level) => {
        switch (level) {
            case 'excellent': return 'text-green-600 bg-green-50';
            case 'good': return 'text-blue-600 bg-blue-50';
            case 'average': return 'text-yellow-600 bg-yellow-50';
            case 'poor': return 'text-red-600 bg-red-50';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

    // Get grade color
    const getGradeColor = (grade) => {
        if (grade.includes('A')) return 'text-green-600';
        if (grade.includes('B')) return 'text-blue-600';
        if (grade.includes('C')) return 'text-yellow-600';
        return 'text-red-600';
    };

    return (
        <div className="space-y-6">
            {/* Series Statistics Overview */}
            {seriesStats && (
                <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                    <h3 className="text-base md:text-lg font-semibold mb-4">Your Performance Overview</h3>

                    {/* Progress Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                            <PiCheckCircle className="text-green-600 mx-auto mb-2" size={28} />
                            <p className="text-xs md:text-sm text-gray-600">Tests Completed</p>
                            <p className="text-xl md:text-2xl font-bold text-gray-900">
                                {seriesStats.progress.completedTests}/{seriesStats.progress.totalTests}
                            </p>
                            <p className="text-xs md:text-sm text-gray-500 mt-1">
                                {seriesStats.progress.completionPercentage}%
                            </p>
                        </div>

                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                            <PiPercent className="text-blue-600 mx-auto mb-2" size={28} />
                            <p className="text-xs md:text-sm text-gray-600">Average Score</p>
                            <p className="text-xl md:text-2xl font-bold text-gray-900">
                                {seriesStats.performance.averagePercentage.toFixed(1)}%
                            </p>
                            <p className="text-xs md:text-sm text-gray-500 mt-1">
                                {seriesStats.performance.averageScore}/{seriesStats.progress.totalTests * 400}
                            </p>
                        </div>

                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                            <PiTrophy className="text-yellow-600 mx-auto mb-2" size={28} />
                            <p className="text-xs md:text-sm text-gray-600">Best Score</p>
                            <p className="text-xl md:text-2xl font-bold text-gray-900">
                                {seriesStats.performance.bestPercentage}%
                            </p>
                            <p className="text-xs md:text-sm text-gray-500 mt-1">
                                {seriesStats.performance.bestScore} marks
                            </p>
                        </div>

                        <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg">
                            <PiTimer className="text-purple-600 mx-auto mb-2" size={28} />
                            <p className="text-xs md:text-sm text-gray-600">Time Spent</p>
                            <p className="text-xl md:text-2xl font-bold text-gray-900">
                                {seriesStats.performance.totalTimeSpentFormatted.split(' ')[0]}
                            </p>
                            <p className="text-xs md:text-sm text-gray-500 mt-1">
                                Total study time
                            </p>
                        </div>
                    </div>

                    {/* Success Rate Bar */}
                    <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Success Rate</span>
                            <span className="font-medium">{seriesStats.progress.successRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                            <div 
                                className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
                                style={{ width: `${seriesStats.progress.successRate}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>{seriesStats.progress.passedTests} Passed</span>
                            <span>{seriesStats.progress.failedTests} Failed</span>
                        </div>
                    </div>

                    {/* Activity Pattern */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 text-xs md:text-sm">
                        <div className="bg-blue-50 rounded-lg p-2 md:p-3">
                            <p className="text-gray-600">Last Activity</p>
                            <p className="font-medium text-gray-900 text-xs md:text-sm">
                                {new Date(seriesStats.activityPattern.lastActivityDate).toLocaleDateString()}
                            </p>
                        </div>
                        <div className="bg-green-50 rounded-lg p-2 md:p-3">
                            <p className="text-gray-600">Most Active Day</p>
                            <p className="font-medium text-gray-900 text-xs md:text-sm">
                                {seriesStats.activityPattern.mostActiveDay}
                            </p>
                        </div>
                        <div className="bg-yellow-50 rounded-lg p-2 md:p-3">
                            <p className="text-gray-600">Preferred Time</p>
                            <p className="font-medium text-gray-900 capitalize text-xs md:text-sm">
                                {seriesStats.activityPattern.preferredTimeSlot}
                            </p>
                        </div>
                        <div className="bg-purple-50 rounded-lg p-2 md:p-3">
                            <p className="text-gray-600">Avg Attempts/Test</p>
                            <p className="font-medium text-gray-900 text-xs md:text-sm">
                                {seriesStats.activityPattern.averageAttemptsPerTest}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Test-wise Summary */}
            {testWiseSummary && testWiseSummary.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                    <h3 className="text-base md:text-lg font-semibold mb-4">Test-wise Progress</h3>
                    <div className="space-y-3">
                        {testWiseSummary.map((testSummary, index) => (
                            <div key={testSummary.test.id} className="border rounded-lg p-3 md:p-4 hover:bg-gray-50 transition-colors">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <span className="text-xs md:text-sm text-gray-500">#{index + 1}</span>
                                            <h4 className="font-medium text-sm md:text-base text-gray-900">{testSummary.test.title}</h4>
                                            <span className={`px-2 py-1 rounded text-xs ${
                                                testSummary.test.difficulty === 'Hard' ? 'bg-red-100 text-red-700' :
                                                testSummary.test.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-green-100 text-green-700'
                                            }`}>
                                                {testSummary.test.difficulty}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-3 md:gap-6 text-xs md:text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <PiTimer size={14} />
                                                {testSummary.test.duration} min
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <PiListNumbers size={14} />
                                                {testSummary.test.totalQuestions} Q&apos;s
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <PiTarget size={14} />
                                                {testSummary.test.totalMarks} Marks
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-left sm:text-right">
                                        {testSummary.completion.attempted ? (
                                            <div>
                                                <p className={`text-base md:text-lg font-bold ${
                                                    testSummary.completion.isPassed ? 'text-green-600' : 'text-red-600'
                                                }`}>
                                                    {testSummary.completion.bestScore}%
                                                </p>
                                                <p className="text-xs md:text-sm text-gray-500">
                                                    {testSummary.completion.totalAttempts} attempt{testSummary.completion.totalAttempts !== 1 ? 's' : ''}
                                                </p>
                                            </div>
                                        ) : (
                                            <span className="text-xs md:text-sm text-gray-500">Not attempted</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Attempts List */}
            <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                <h3 className="text-base md:text-lg font-semibold mb-4">Recent Attempts</h3>

                {attempts && attempts.length > 0 ? (
                    <div className="space-y-4">
                        {attempts.map((attempt) => (
                            <div key={attempt.attemptId} className="border rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-gray-900 text-base md:text-lg">
                                            {attempt.test.title}
                                        </h4>
                                        <div className="flex flex-wrap items-center gap-3 md:gap-4 mt-2 text-xs md:text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <PiCalendarBlank size={14} />
                                                {new Date(attempt.timing.startedAt).toLocaleDateString()}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <PiClock size={14} />
                                                {attempt.timing.timeFormatted}
                                            </span>
                                            <span>Attempt #{attempt.attemptNumber}</span>
                                        </div>
                                    </div>
                                    <div className="text-left sm:text-right flex sm:flex-col items-center sm:items-end gap-2">
                                        <p className={`text-xl md:text-2xl font-bold ${getGradeColor(attempt.score.grade)}`}>
                                            {attempt.score.grade}
                                        </p>
                                        <p className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                                            getPerformanceLevelColor(attempt.score.performanceLevel)
                                        }`}>
                                            {attempt.score.performanceLevel.charAt(0).toUpperCase() +
                                             attempt.score.performanceLevel.slice(1)}
                                        </p>
                                    </div>
                                </div>

                                {/* Score Details */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 mb-4">
                                    <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
                                        <p className="text-xs md:text-sm text-gray-600">Score</p>
                                        <p className="text-base md:text-xl font-bold text-gray-900">
                                            {attempt.score.percentage}%
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {attempt.score.obtained}/{attempt.score.total}
                                        </p>
                                    </div>
                                    <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
                                        <p className="text-xs md:text-sm text-gray-600">Correct</p>
                                        <p className="text-base md:text-xl font-bold text-green-600">
                                            {attempt.questions.correct}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Q&apos;s
                                        </p>
                                    </div>
                                    <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
                                        <p className="text-xs md:text-sm text-gray-600">Incorrect</p>
                                        <p className="text-base md:text-xl font-bold text-red-600">
                                            {attempt.questions.incorrect}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Q&apos;s
                                        </p>
                                    </div>
                                    <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
                                        <p className="text-xs md:text-sm text-gray-600">Accuracy</p>
                                        <p className="text-base md:text-xl font-bold text-blue-600">
                                            {attempt.questions.accuracy}%
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Hit Rate
                                        </p>
                                    </div>
                                    <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg col-span-2 sm:col-span-1">
                                        <p className="text-xs md:text-sm text-gray-600">Percentile</p>
                                        <p className="text-base md:text-xl font-bold text-purple-600">
                                            {attempt.ranking.percentileInTest}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Rank #{attempt.ranking.rankInTest}
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t">
                                    <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
                                        <PiMedal size={16} className="flex-shrink-0" />
                                        <span>
                                            Ranked #{attempt.ranking.rankInTest} of {attempt.ranking.totalParticipantsInTest}
                                        </span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                                        <Link
                                            href={`/test-series/${slug}/test/${attempt.test.id}/result?attemptId=${attempt.attemptId}`}
                                            className="px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-2 text-sm md:text-base"
                                        >
                                            <PiChartBar size={18} />
                                            View Result
                                        </Link>
                                        {attempt.actions.canReview && (
                                            <Link
                                                href={`/test-series/${slug}/test/${attempt.test.id}/review?attemptId=${attempt.attemptId}`}
                                                className="px-3 md:px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] flex items-center justify-center gap-2 text-sm md:text-base"
                                            >
                                                Review Solutions
                                                <PiArrowRight size={18} />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No attempts yet. Start taking tests to see your progress here.</p>
                    </div>
                )}

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <div className="mt-6 flex justify-center">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPage(page - 1)}
                                disabled={!pagination.hasPrevPage}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            <span className="px-4 py-2 text-gray-700">
                                Page {pagination.currentPage} of {pagination.totalPages}
                            </span>
                            <button
                                onClick={() => setPage(page + 1)}
                                disabled={!pagination.hasNextPage}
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

export default MyAttemptsTab;