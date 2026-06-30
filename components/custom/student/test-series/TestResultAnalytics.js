import React from 'react';
import { 
    PiChartBar, 
    PiTrendUp, 
    PiTarget,
    PiLightbulb,
    PiWarning
} from 'react-icons/pi';
import { Bar, Line, Pie } from 'recharts';

const TestResultAnalytics = ({ analytics }) => {
    if (!analytics) return null;

    return (
        <div className="space-y-6">
            {/* Difficulty-wise Performance */}
            <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <PiChartBar size={20} />
                    Difficulty Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {analytics.difficultyAnalysis?.map((item) => (
                        <div key={item.difficulty} className="text-center p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600 mb-2">{item.difficulty}</p>
                            <div className="relative w-20 h-20 mx-auto mb-2">
                                <svg className="transform -rotate-90 w-20 h-20">
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        stroke="#E5E7EB"
                                        strokeWidth="8"
                                        fill="none"
                                    />
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        stroke={item.percentage >= 70 ? '#00906D' : item.percentage >= 50 ? '#F59E0B' : '#EF4444'}
                                        strokeWidth="8"
                                        fill="none"
                                        strokeDasharray={`${(item.percentage * 226.2) / 100} 226.2`}
                                    />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                                    {item.percentage}%
                                </span>
                            </div>
                            <p className="text-xs text-gray-500">
                                {item.correct}/{item.total} correct
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Topic-wise Performance */}
            <div className="bg-white rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Topic-wise Performance</h3>
                <div className="space-y-3">
                    {analytics.topicAnalysis?.map((topic) => (
                        <div key={topic.topicId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                                <p className="font-medium text-gray-900">{topic.topicName}</p>
                                <p className="text-sm text-gray-600 mt-1">
                                    {topic.correct} out of {topic.total} questions correct
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-32 bg-gray-200 rounded-full h-2">
                                    <div 
                                        className="bg-[#00906D] h-2 rounded-full transition-all"
                                        style={{ width: `${topic.percentage}%` }}
                                    />
                                </div>
                                <span className="text-sm font-medium text-gray-900 w-12 text-right">
                                    {topic.percentage}%
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Strengths and Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-lg p-6">
                    <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                        <PiTrendUp size={20} />
                        Your Strengths
                    </h4>
                    <ul className="space-y-2">
                        {analytics.strengths?.map((strength, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                                <PiTarget className="text-green-600 mt-0.5" size={16} />
                                <span className="text-green-800">{strength}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-red-50 rounded-lg p-6">
                    <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                        <PiWarning size={20} />
                        Areas for Improvement
                    </h4>
                    <ul className="space-y-2">
                        {analytics.weaknesses?.map((weakness, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                                <PiLightbulb className="text-red-600 mt-0.5" size={16} />
                                <span className="text-red-800">{weakness}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default TestResultAnalytics;