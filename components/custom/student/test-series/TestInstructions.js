// components/custom/student/test-series/TestInstructions.js
import React, { useState, useEffect } from 'react';
import {
    PiWarning,
    PiInfo,
    PiClock,
    PiListNumbers,
    PiCheckCircle,
    PiXCircle,
    PiArrowLeft,
    PiPlay,
    PiSpinnerGap,
    PiTarget,
    PiGraduationCap,
    PiChartBar,
    PiEye,
    PiDesktop,
    PiMonitor,
    PiCalculator,
    PiArrowsClockwise,
    PiListChecks,
    PiTimer,
    PiBookOpen,
    PiTrophy,
    PiCertificate,
    PiShield
} from 'react-icons/pi';
import { useGetTestByIdQuery } from '@/app/lib/redux/features/tests/testsAPi';

const TestInstructions = ({ testId, onStart, isLoading, onBack }) => {
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const { data: testData, isLoading: isLoadingTest } = useGetTestByIdQuery(testId);
    
    const test = testData?.test || testData;
    
    if (isLoadingTest) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading test instructions...</p>
                </div>
            </div>
        );
    }
    
    if (!test) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Test not found</p>
                    <button onClick={onBack} className="text-[#00906D] hover:underline">
                        Go Back
                    </button>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 py-4 md:py-8">
                {/* Header */}
                <div className="mb-6 md:mb-8">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3 md:mb-4 text-sm md:text-base"
                    >
                        <PiArrowLeft size={18} />
                        <span>Back</span>
                    </button>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">{test.title}</h1>
                            <p className="text-sm md:text-base text-gray-600 mt-2">{test.description}</p>
                            <div className="flex flex-wrap items-center gap-2 md:gap-3 mt-3">
                                {test.testType && (
                                    <span className="px-2 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm font-medium">
                                        {test.testType}
                                    </span>
                                )}
                                {test.difficulty && (
                                    <span className={`px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium ${
                                        test.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                        test.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'
                                    }`}>
                                        {test.difficulty}
                                    </span>
                                )}
                                {test.category && (
                                    <span className="px-2 md:px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs md:text-sm font-medium">
                                        {test.category}
                                    </span>
                                )}
                            </div>
                        </div>
                        {test.attemptInfo && (
                            <div className="bg-white rounded-lg shadow-sm p-3 md:p-4 border border-gray-200 w-full md:w-auto md:min-w-[140px]">
                                <p className="text-xs md:text-sm text-gray-600 mb-1">Attempts</p>
                                <p className="text-xl md:text-2xl font-bold text-[#00906D]">
                                    {test.attemptInfo.remainingAttempts === 'Unlimited'
                                        ? '∞'
                                        : test.attemptInfo.remainingAttempts}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {test.attemptInfo.remainingAttempts === 'Unlimited'
                                        ? 'Unlimited attempts'
                                        : `${test.attemptInfo.remainingAttempts} remaining`}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Test Information - Enhanced */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <PiInfo size={20} className="text-[#00906D]" />
                        Test Information
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <PiListNumbers className="text-[#00906D]" size={24} />
                            <div>
                                <p className="text-xs text-gray-600">Total Questions</p>
                                <p className="text-lg font-bold">{test.testInformation?.totalQuestions || test.totalQuestions || 0}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <PiClock className="text-[#00906D]" size={24} />
                            <div>
                                <p className="text-xs text-gray-600">Duration</p>
                                <p className="text-lg font-bold">{test.testInformation?.duration || test.duration} min</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <PiTrophy className="text-[#00906D]" size={24} />
                            <div>
                                <p className="text-xs text-gray-600">Total Marks</p>
                                <p className="text-lg font-bold">{test.testInformation?.totalMarks || test.totalMarks || 0}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <PiXCircle className={test.testInformation?.hasNegativeMarking ? 'text-red-600' : 'text-gray-400'} size={24} />
                            <div>
                                <p className="text-xs text-gray-600">Negative Marking</p>
                                <p className="text-lg font-bold">{test.testInformation?.hasNegativeMarking ? 'Yes' : 'No'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Passing Criteria */}
                    {test.testInformation?.passingMarks && (
                        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
                            <PiTarget className="text-blue-600" size={24} />
                            <div className="flex-1">
                                <p className="text-sm font-medium text-blue-900">Passing Criteria</p>
                                <p className="text-sm text-blue-700">
                                    Score at least <span className="font-bold">{test.testInformation.passingMarks} marks</span>
                                    {' '}({test.testInformation.passingPercentage}%) to pass this test
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sections Breakdown */}
                {test.sections && test.sections.length > 0 && (
                    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <PiBookOpen size={20} className="text-[#00906D]" />
                            Section-wise Breakdown
                        </h2>
                        <div className="space-y-3">
                            {test.sections.map((section, index) => (
                                <div key={section._id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-semibold text-gray-900">{section.name}</h3>
                                        {section.negativeMarking?.enabled && (
                                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                                                Negative: -{section.negativeMarking.value}
                                            </span>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 text-sm">
                                        <div>
                                            <p className="text-gray-600">Questions</p>
                                            <p className="font-medium">{section.totalQuestions}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-600">Marks</p>
                                            <p className="font-medium">{section.marks}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-600">Duration</p>
                                            <p className="font-medium">{section.duration} min</p>
                                        </div>
                                    </div>
                                    {section.instructions && (
                                        <p className="mt-2 text-sm text-gray-600 italic">{section.instructions}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {/* Instructions */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <PiInfo size={20} className="text-[#00906D]" />
                        General Instructions
                    </h2>
                    <div className="space-y-3 text-gray-700">
                        {test.instructions?.general ? (
                            <div className="prose max-w-none">
                                <p className="whitespace-pre-wrap">{test.instructions.general}</p>
                            </div>
                        ) : (
                            <ol className="list-decimal list-inside space-y-2">
                                <li>All questions are mandatory unless specified otherwise.</li>
                                <li>Each question carries {test.markingScheme?.correctAnswer || test.markingScheme?.correct || 4} marks.</li>
                                {(test.markingScheme?.incorrectAnswer || test.markingScheme?.incorrect) && (
                                    <li>Wrong answers will result in {Math.abs(test.markingScheme.incorrectAnswer || test.markingScheme.incorrect)} negative marks.</li>
                                )}
                                <li>The test will auto-submit when the time is up.</li>
                                <li>You can mark questions for review and come back to them later.</li>
                                <li>Make sure you have a stable internet connection.</li>
                                <li>Do not refresh the page or navigate away during the test.</li>
                            </ol>
                        )}
                    </div>

                    {/* Additional Instruction Sections */}
                    {test.instructions?.beforeStart && (
                        <div className="mt-6 pt-6 border-t">
                            <h3 className="font-semibold text-gray-900 mb-2">Before Starting the Test</h3>
                            <p className="text-gray-700 text-sm whitespace-pre-wrap">{test.instructions.beforeStart}</p>
                        </div>
                    )}
                    {test.instructions?.duringTest && (
                        <div className="mt-6 pt-6 border-t">
                            <h3 className="font-semibold text-gray-900 mb-2">During the Test</h3>
                            <p className="text-gray-700 text-sm whitespace-pre-wrap">{test.instructions.duringTest}</p>
                        </div>
                    )}
                    {test.instructions?.afterSubmission && (
                        <div className="mt-6 pt-6 border-t">
                            <h3 className="font-semibold text-gray-900 mb-2">After Submission</h3>
                            <p className="text-gray-700 text-sm whitespace-pre-wrap">{test.instructions.afterSubmission}</p>
                        </div>
                    )}
                </div>
                
                {/* Marking Scheme */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <PiChartBar size={20} className="text-[#00906D]" />
                        Marking Scheme
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                            <PiCheckCircle className="text-green-600 mx-auto mb-2" size={32} />
                            <p className="text-sm text-gray-600">Correct Answer</p>
                            <p className="text-2xl font-bold text-green-600">
                                +{test.markingScheme?.correctAnswer || test.markingScheme?.correct || 4}
                            </p>
                            <p className="text-xs text-gray-500">marks</p>
                        </div>
                        <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                            <PiXCircle className="text-red-600 mx-auto mb-2" size={32} />
                            <p className="text-sm text-gray-600">Wrong Answer</p>
                            <p className="text-2xl font-bold text-red-600">
                                {test.markingScheme?.incorrectAnswer || test.markingScheme?.incorrect || 0}
                            </p>
                            <p className="text-xs text-gray-500">marks</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="w-8 h-8 border-2 border-gray-400 rounded-full mx-auto mb-2 flex items-center justify-center">
                                <span className="text-gray-400 text-sm">?</span>
                            </div>
                            <p className="text-sm text-gray-600">Unattempted</p>
                            <p className="text-2xl font-bold text-gray-600">
                                {test.markingScheme?.unattempted || 0}
                            </p>
                            <p className="text-xs text-gray-500">marks</p>
                        </div>
                    </div>

                    {/* Additional Marking Scheme Info */}
                    {(test.markingScheme?.partialMarking || test.markingScheme?.sectionWiseMarking || test.markingScheme?.allowBonusMarks) && (
                        <div className="flex flex-wrap gap-2 pt-4 border-t">
                            {test.markingScheme.partialMarking && (
                                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full flex items-center gap-1">
                                    <PiCheckCircle size={16} />
                                    Partial Marking
                                </span>
                            )}
                            {test.markingScheme.sectionWiseMarking && (
                                <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full flex items-center gap-1">
                                    <PiBookOpen size={16} />
                                    Section-wise Marking
                                </span>
                            )}
                            {test.markingScheme.allowBonusMarks && (
                                <span className="px-3 py-1 bg-yellow-50 text-yellow-700 text-sm rounded-full flex items-center gap-1">
                                    <PiTrophy size={16} />
                                    Bonus Marks Available
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* Test Settings & Features */}
                {test.settings && (
                    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <PiListChecks size={20} className="text-[#00906D]" />
                            Test Features
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {test.settings.showTimer && (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                    <PiTimer className="text-[#00906D]" size={20} />
                                    <span className="text-sm">Timer Visible</span>
                                </div>
                            )}
                            {test.settings.calculatorAllowed && (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                    <PiCalculator className="text-[#00906D]" size={20} />
                                    <span className="text-sm">Calculator Allowed</span>
                                </div>
                            )}
                            {test.settings.allowQuestionNavigation && (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                    <PiArrowsClockwise className="text-[#00906D]" size={20} />
                                    <span className="text-sm">Navigate Questions</span>
                                </div>
                            )}
                            {test.settings.allowReview && (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                    <PiBookOpen className="text-[#00906D]" size={20} />
                                    <span className="text-sm">Review Allowed</span>
                                </div>
                            )}
                            {test.settings.shuffleQuestions && (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                    <PiArrowsClockwise className="text-[#00906D]" size={20} />
                                    <span className="text-sm">Shuffled Questions</span>
                                </div>
                            )}
                            {test.settings.shuffleOptions && (
                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                    <PiArrowsClockwise className="text-[#00906D]" size={20} />
                                    <span className="text-sm">Shuffled Options</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Proctoring Information */}
                {test.proctoring?.enabled && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-orange-900">
                            <PiShield size={20} />
                            Proctoring Enabled
                        </h2>
                        <p className="text-sm text-orange-800 mb-4">
                            This test is proctored to maintain academic integrity. Please ensure you follow all guidelines.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {test.proctoring.camera && (
                                <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                                    <PiEye className="text-orange-600" size={20} />
                                    <span className="text-sm text-orange-900">Camera Required</span>
                                </div>
                            )}
                            {test.proctoring.screen && (
                                <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                                    <PiDesktop className="text-orange-600" size={20} />
                                    <span className="text-sm text-orange-900">Screen Recording</span>
                                </div>
                            )}
                            {test.proctoring.tabSwitch && (
                                <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                                    <PiWarning className="text-orange-600" size={20} />
                                    <span className="text-sm text-orange-900">Tab Switch Detection</span>
                                </div>
                            )}
                            {test.proctoring.fullscreen && (
                                <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                                    <PiMonitor className="text-orange-600" size={20} />
                                    <span className="text-sm text-orange-900">Fullscreen Required</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}
                
                {/* Previous Attempts Info */}
                {test.attemptInfo && test.attemptInfo.previousAttempts > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-900">
                            <PiChartBar size={20} />
                            Your Previous Attempts
                        </h2>
                        <p className="text-sm text-blue-800">
                            You have attempted this test <span className="font-bold">{test.attemptInfo.previousAttempts}</span> time{test.attemptInfo.previousAttempts > 1 ? 's' : ''}.
                            {test.attemptInfo.maxAttempts !== -1 && (
                                <> You have <span className="font-bold">{test.attemptInfo.remainingAttempts}</span> attempt{test.attemptInfo.remainingAttempts !== 1 ? 's' : ''} remaining.</>
                            )}
                        </p>
                    </div>
                )}
                
                {/* Agreement */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={agreedToTerms}
                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                            className="mt-1 h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                        />
                        <span className="text-gray-700">
                            I have read and understood all the instructions. I agree to follow the test rules 
                            and understand that any violation may result in disqualification.
                        </span>
                    </label>
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onStart}
                        disabled={!agreedToTerms || isLoading}
                        className="px-6 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <PiSpinnerGap className="animate-spin" size={20} />
                                Starting Test...
                            </>
                        ) : (
                            <>
                                <PiPlay size={20} />
                                Start Test
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TestInstructions;