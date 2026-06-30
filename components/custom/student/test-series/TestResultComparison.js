import React from 'react';
import { 
    PiTrophy,
    PiUsers,
    PiChartLine,
    PiMedal
} from 'react-icons/pi';

const TestResultComparison = ({ comparison, userResult }) => {
    if (!comparison) return null;

    const getPercentileColor = (percentile) => {
        if (percentile >= 90) return 'text-green-600 bg-green-50';
        if (percentile >= 75) return 'text-blue-600 bg-blue-50';
        if (percentile >= 50) return 'text-yellow-600 bg-yellow-50';
        return 'text-red-600 bg-red-50';
    };

    const getRankSuffix = (rank) => {
        if (rank % 10 === 1 && rank % 100 !== 11) return 'st';
        if (rank % 10 === 2 && rank % 100 !== 12) return 'nd';
        if (rank % 10 === 3 && rank % 100 !== 13) return 'rd';
        return 'th';
    };

    return (
        <div className="space-y-6">
            {/* Percentile Card */}
            <div className="text-center p-8 bg-gradient-to-br from-[#00906D]/10 to-[#00906D]/5 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Your Performance Percentile</h3>
                <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full ${getPercentileColor(comparison.percentile)}`}>
                    <div className="text-center">
                        <p className="text-4xl font-bold">{comparison.percentile}</p>
                        <p className="text-sm">Percentile</p>
                    </div>
                </div>
                <p className="text-gray-600 mt-4">
                    You scored better than <span className="font-semibold">{comparison.percentile}%</span> of all test takers
                </p>
                {comparison.rank && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                        <PiMedal className="text-[#00906D]" size={20} />
                        <span className="font-medium">
                            Rank: {comparison.rank}{getRankSuffix(comparison.rank)} out of {comparison.totalParticipants}
                        </span>
                    </div>
                )}
            </div>

            {/* Comparison Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                        <PiUsers size={20} />
                        Your Performance
                    </h4>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Score</span>
                            <span className="font-medium">{userResult.score}/{userResult.totalMarks}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Percentage</span>
                            <span className="font-medium">{userResult.percentage}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Accuracy</span>
                            <span className="font-medium">{userResult.accuracy}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Time/Question</span>
                            <span className="font-medium">
                                {Math.round(userResult.timeTaken / userResult.attemptedQuestions)}s
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                        <PiChartLine size={20} />
                        Average Performance
                    </h4>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Score</span>
                            <span className="font-medium">{comparison.averageScore}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Percentage</span>
                            <span className="font-medium">{comparison.averagePercentage}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Accuracy</span>
                            <span className="font-medium">{comparison.averageAccuracy}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Time/Question</span>
                            <span className="font-medium">{comparison.averageTimePerQuestion}s</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                        <PiTrophy size={20} />
                        Top Performance
                    </h4>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Score</span>
                            <span className="font-medium">{comparison.topScore}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Percentage</span>
                            <span className="font-medium">{comparison.topPercentage}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Accuracy</span>
                            <span className="font-medium">{comparison.topAccuracy}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Time/Question</span>
                            <span className="font-medium">{comparison.topTimePerQuestion}s</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Score Distribution Chart */}
            {comparison.scoreDistribution && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Score Distribution</h4>
                    <div className="h-64">
                        {/* Add chart component here - can use recharts or chart.js */}
                        <div className="flex items-end justify-between h-full gap-2">
                            {comparison.scoreDistribution.map((bucket, idx) => (
                                <div key={idx} className="flex-1 flex flex-col items-center">
                                    <div 
                                        className={`w-full bg-gray-200 rounded-t transition-all ${
                                            bucket.range.includes(userResult.percentage) ? 'bg-[#00906D]' : 'bg-gray-400'
                                        }`}
                                        style={{ height: `${(bucket.count / comparison.totalParticipants) * 100}%` }}
                                    />
                                    <span className="text-xs text-gray-600 mt-2">{bucket.range}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestResultComparison;