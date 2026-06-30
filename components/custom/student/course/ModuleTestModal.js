// components/custom/student/course/ModuleTestModal.js
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import {
    PiX,
    PiClock,
    PiListNumbers,
    PiWarning,
    PiCheckCircle,
    PiCaretLeft,
    PiCaretRight,
    PiPaperPlaneRight,
    PiBookmarkSimple,
    PiBookmark,
    PiSpinnerGap,
    PiInfo,
    PiPlay,
    PiTarget,
    PiTestTube
} from 'react-icons/pi';
import {
    useGetModuleTestQuery,
    useGetTestAttemptHistoryQuery,
    useStartModuleTestMutation,
    useSaveTestAnswerMutation,
    useSubmitModuleTestMutation,
    useGetTestResultQuery
} from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import {
    getDeviceInfo,
    formatAnswersForSubmission,
    calculateTestStats,
    canSubmitTest,
    parseTestError,
    saveTestSession,
    loadTestSession,
    clearTestSession
} from '@/app/services/moduleTestService';
import TestQuestion from '@/components/custom/student/test-series/TestQuestion';
import TestTimer from '@/components/custom/student/test-series/TestTimer';
import QuestionPalette from '@/components/custom/student/test-series/QuestionPalette';

const ModuleTestModal = ({ 
    isOpen, 
    onClose, 
    courseId, 
    moduleId, 
    moduleTitle,
    testId,
    passingScore = 70,
    onTestComplete 
}) => {
    const dispatch = useDispatch();
    
    // State management
    const [showInstructions, setShowInstructions] = useState(true);
    const [testStarted, setTestStarted] = useState(false);
    const [attemptId, setAttemptId] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [markedForReview, setMarkedForReview] = useState([]);
    const [visitedQuestions, setVisitedQuestions] = useState([]);
    const [timeRemaining, setTimeRemaining] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [testResult, setTestResult] = useState(null);
    
    // API hooks
    const { data: testData, isLoading: isLoadingTest, refetch: refetchTest } = useGetModuleTestQuery(
        { courseId, moduleId },
        { skip: !courseId || !moduleId || !isOpen }
    );
    
    const { data: attemptHistory, isLoading: isLoadingHistory } = useGetTestAttemptHistoryQuery(
        { courseId, moduleId },
        { skip: !courseId || !moduleId || !isOpen }
    );
    
    const [startModuleTest, { isLoading: isStarting }] = useStartModuleTestMutation();
    const [saveTestAnswer, { isLoading: isSaving }] = useSaveTestAnswerMutation();
    const [submitModuleTest, { isLoading: isSubmitting }] = useSubmitModuleTestMutation();
    
    const { data: resultData, isLoading: isLoadingResult } = useGetTestResultQuery(
        { courseId, moduleId, attemptId: testResult?._id },
        { skip: !testResult?._id }
    );
    
    const test = testData?.test;
    const userProgress = testData?.userProgress;
    // Handle questions from different possible structures
    const [questions, setQuestions] = useState([]);
    
    useEffect(() => {
        if (test) {
            const testQuestions = test?.sections?.flatMap(section => section.questions) || 
                                test?.questions || 
                                [];
            setQuestions(testQuestions);
        }
    }, [test]);
    
    const currentQuestion = questions[currentQuestionIndex];
    const attempts = attemptHistory?.attempts || [];
    const remainingAttempts = attemptHistory?.remainingAttempts ?? userProgress?.remainingAttempts ?? test?.configuration?.attemptsAllowed ?? 3;
    
    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setShowInstructions(true);
            setTestStarted(false);
            setCurrentQuestionIndex(0);
            setAnswers({});
            setMarkedForReview([]);
            setVisitedQuestions([]);
            setShowResults(false);
            setTestResult(null);
        }
    }, [isOpen]);
    
    // Mark question as visited
    useEffect(() => {
        if (currentQuestion && !visitedQuestions.includes(currentQuestion._id)) {
            setVisitedQuestions(prev => [...prev, currentQuestion._id]);
        }
    }, [currentQuestionIndex, currentQuestion]);
    
    // Start test handler
    const handleStartTest = async () => {
        try {
            const deviceInfo = getDeviceInfo();
            const result = await startModuleTest({ 
                courseId, 
                moduleId, 
                deviceInfo 
            }).unwrap();
            
            // Set questions from the API response
            if (result.questions && result.questions.length > 0) {
                setQuestions(result.questions);
                // Mark first question as visited
                setVisitedQuestions([result.questions[0]._id]);
            }
            
            setAttemptId(result.attemptId || result.sessionToken);
            setTestStarted(true);
            setShowInstructions(false);
            setTimeRemaining(result.remainingTime || result.duration || (test?.configuration?.duration || 30) * 60);
            
            // Save session to localStorage
            saveTestSession(result.attemptId, {
                courseId,
                moduleId,
                startTime: result.startTime,
                endTime: result.endTime,
                questions: result.questions,
                totalQuestions: result.totalQuestions,
                totalMarks: result.totalMarks
            });
            
            toast.success('Test started successfully!');
        } catch (error) {
            toast.error(parseTestError(error));
        }
    };
    
    // Answer selection handler with auto-save
    const handleAnswerSelect = async (answer) => {
        const questionId = currentQuestion._id;
        
        setAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
        
        // Auto-save answer to backend
        if (attemptId && !showResults) {
            try {
                await saveTestAnswer({
                    courseId,
                    moduleId,
                    attemptId,
                    questionId,
                    answer: {
                        selectedOptions: Array.isArray(answer) ? answer : [answer],
                        textAnswer: null
                    },
                    timeSpent: Math.floor((Date.now() - (visitedQuestions[questionId] || Date.now())) / 1000),
                    isMarkedForReview: markedForReview.includes(questionId)
                }).unwrap();
            } catch (error) {
                console.error('Failed to save answer:', error);
            }
        }
    };
    
    // Navigation handlers
    const goToQuestion = (index) => {
        if (index >= 0 && index < questions.length) {
            setCurrentQuestionIndex(index);
        }
    };
    
    const goToNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };
    
    const goToPrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };
    
    // Mark for review handler
    const toggleMarkForReview = () => {
        const questionId = currentQuestion._id;
        setMarkedForReview(prev => 
            prev.includes(questionId) 
                ? prev.filter(id => id !== questionId)
                : [...prev, questionId]
        );
    };
    
    // Submit test handler
    const handleSubmitTest = async () => {
        try {
            // Calculate stats
            const stats = calculateTestStats(questions, answers, markedForReview);
            const submission = canSubmitTest(stats);
            
            if (!submission.canSubmit) {
                toast.error('Please answer at least one question before submitting');
                return;
            }
            
            // Calculate time taken
            const totalTime = (test?.configuration?.duration || 30) * 60;
            const timeTaken = totalTime - timeRemaining;
            
            // Format answers for submission
            const formattedAnswers = formatAnswersForSubmission(answers, questions, {});
            
            const result = await submitModuleTest({
                courseId,
                moduleId,
                attemptId,
                answers: formattedAnswers,
                totalTimeTaken: timeTaken,
                submitType: 'manual'
            }).unwrap();
            
            setTestResult(result.result || result);
            setShowResults(true);
            
            // Clear session from localStorage
            clearTestSession(attemptId);
            
            toast.success('Test submitted successfully!');
            
            // Notify parent component
            if (onTestComplete) {
                onTestComplete(result.result || result);
            }
        } catch (error) {
            toast.error(parseTestError(error));
        }
    };
    
    // Time up handler
    const handleTimeUp = () => {
        toast.warning('Time is up! Submitting your test...');
        handleSubmitTest();
    };
    
    // Question stats for palette
    const getQuestionStats = () => {
        const totalQuestions = questions?.length || 0;
        const answeredCount = Object.keys(answers || {}).length;
        const markedCount = markedForReview?.length || 0;
        const visitedCount = visitedQuestions?.length || 0;
        const notVisitedCount = questions?.filter(q => !visitedQuestions?.includes(q._id))?.length || 0;
        
        return {
            total: totalQuestions,
            answered: answeredCount,
            notAnswered: Math.max(0, totalQuestions - answeredCount),
            markedForReview: markedCount,
            notVisited: notVisitedCount
        };
    };
    
    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />
            
            {/* Modal Content */}
            <div className="relative h-full flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col">
                    {/* Header */}
                    <div className="px-6 py-4 border-b flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <PiTestTube className="text-[#00906D]" size={24} />
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Module Assessment</h2>
                                <p className="text-sm text-gray-600">{moduleTitle}</p>
                            </div>
                        </div>
                        {!testStarted && (
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <PiX size={20} />
                            </button>
                        )}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 overflow-hidden">
                        {isLoadingTest ? (
                            <div className="h-full flex items-center justify-center">
                                <div className="text-center">
                                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                                    <p className="text-gray-600">Loading assessment...</p>
                                </div>
                            </div>
                        ) : showInstructions ? (
                            <div className="h-full overflow-y-auto p-6">
                                <div className="max-w-3xl mx-auto">
                                    <h3 className="text-2xl font-bold mb-6">Assessment Instructions</h3>
                                    
                                    {/* Test Info */}
                                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                                        <div className="grid md:grid-cols-3 gap-4">
                                            <div className="flex items-center gap-3">
                                                <PiListNumbers className="text-[#00906D]" size={24} />
                                                <div>
                                                    <p className="text-sm text-gray-600">Total Questions</p>
                                                    <p className="font-semibold">{test?.totalQuestions || questions.length}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <PiClock className="text-[#00906D]" size={24} />
                                                <div>
                                                    <p className="text-sm text-gray-600">Duration</p>
                                                    <p className="font-semibold">{test?.configuration?.duration || 30} minutes</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <PiTarget className="text-[#00906D]" size={24} />
                                                <div>
                                                    <p className="text-sm text-gray-600">Passing Score</p>
                                                    <p className="font-semibold">{test?.configuration?.passingPercentage || passingScore}%</p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Additional Test Info */}
                                        <div className="grid md:grid-cols-3 gap-4 mt-4">
                                            <div className="flex items-center gap-3">
                                                <PiListNumbers className="text-[#00906D]" size={24} />
                                                <div>
                                                    <p className="text-sm text-gray-600">Attempts Allowed</p>
                                                    <p className="font-semibold">{test?.configuration?.attemptsAllowed || 3}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <PiCheckCircle className="text-[#00906D]" size={24} />
                                                <div>
                                                    <p className="text-sm text-gray-600">Attempts Used</p>
                                                    <p className="font-semibold">{userProgress?.attemptsTaken || 0}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <PiWarning className="text-yellow-500" size={24} />
                                                <div>
                                                    <p className="text-sm text-gray-600">Negative Marking</p>
                                                    <p className="font-semibold">
                                                        {test?.configuration?.negativeMarking 
                                                            ? `${test?.configuration?.negativeMarkingValue || 0.25} marks` 
                                                            : 'No'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Instructions */}
                                    <div className="space-y-4 mb-6">
                                        <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                                            <PiInfo className="text-blue-500" />
                                            General Instructions
                                        </h4>
                                        <ul className="space-y-2 text-gray-700">
                                            <li className="flex items-start gap-2">
                                                <PiCheckCircle className="text-green-500 mt-1 flex-shrink-0" size={16} />
                                                <span>This is a timed assessment. The timer will start once you begin.</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <PiCheckCircle className="text-green-500 mt-1 flex-shrink-0" size={16} />
                                                <span>You can navigate between questions using the question palette.</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <PiCheckCircle className="text-green-500 mt-1 flex-shrink-0" size={16} />
                                                <span>You can mark questions for review and come back to them later.</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <PiCheckCircle className="text-green-500 mt-1 flex-shrink-0" size={16} />
                                                <span>Your answers are automatically saved as you proceed.</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <PiWarning className="text-yellow-500 mt-1 flex-shrink-0" size={16} />
                                                <span>Once submitted, you cannot change your answers.</span>
                                            </li>
                                        </ul>
                                    </div>
                                    
                                    {/* Previous Attempts */}
                                    {attempts.length > 0 && (
                                        <div className="mb-6">
                                            <h4 className="font-semibold text-gray-900 mb-3">Previous Attempts</h4>
                                            <div className="space-y-2">
                                                {attempts.slice(0, 3).map((attempt, index) => (
                                                    <div key={attempt._id} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-sm text-gray-600">Attempt {attempt.attemptNumber || index + 1}</span>
                                                            <span className="text-sm font-medium">Score: {attempt.score}/{attempt.totalMarks}</span>
                                                            {attempt.passed && (
                                                                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">Passed</span>
                                                            )}
                                                        </div>
                                                        <span className="text-sm text-gray-500">
                                                            {new Date(attempt.submittedAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {/* Start Button */}
                                    <div className="flex justify-center">
                                        {remainingAttempts > 0 || !test?.configuration?.attemptsAllowed ? (
                                            <button
                                                onClick={handleStartTest}
                                                disabled={isStarting || !userProgress?.canAttempt}
                                                className="px-6 py-3 bg-[#00906D] text-white font-semibold rounded-lg hover:bg-[#00a67e] transition-colors disabled:opacity-50 flex items-center gap-2"
                                            >
                                                {isStarting ? (
                                                    <>
                                                        <PiSpinnerGap className="animate-spin" size={20} />
                                                        Starting...
                                                    </>
                                                ) : (
                                                    <>
                                                        <PiPlay size={20} />
                                                        Start Assessment
                                                    </>
                                                )}
                                            </button>
                                        ) : (
                                            <div className="text-center">
                                                <p className="text-red-600 mb-2">Maximum attempts reached</p>
                                                {userProgress?.bestScore && (
                                                    <p className="text-gray-600">Your best score: {userProgress.bestScore}%</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : showResults ? (
                            <div className="h-full overflow-y-auto p-6">
                                <div className="max-w-3xl mx-auto">
                                    <div className="text-center mb-8">
                                        <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
                                            testResult?.passed ? 'bg-green-100' : 'bg-red-100'
                                        }`}>
                                            {testResult?.passed ? (
                                                <PiCheckCircle className="text-green-600" size={48} />
                                            ) : (
                                                <PiX className="text-red-600" size={48} />
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2">
                                            {testResult?.passed ? 'Congratulations!' : 'Keep Practicing!'}
                                        </h3>
                                        <p className="text-gray-600">
                                            {testResult?.passed 
                                                ? 'You have successfully passed the module assessment.'
                                                : 'You did not meet the passing score. You can retry the assessment.'}
                                        </p>
                                    </div>
                                    
                                    {/* Score Card */}
                                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                                        <div className="grid md:grid-cols-3 gap-6">
                                            <div className="text-center">
                                                <p className="text-sm text-gray-600 mb-2">Your Score</p>
                                                <p className="text-3xl font-bold text-[#00906D]">
                                                    {testResult?.score || 0}%
                                                </p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-sm text-gray-600 mb-2">Correct Answers</p>
                                                <p className="text-2xl font-semibold">
                                                    {testResult?.correctAnswers || 0}/{questions.length}
                                                </p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-sm text-gray-600 mb-2">Time Taken</p>
                                                <p className="text-2xl font-semibold">
                                                    {Math.floor((testResult?.timeTaken || 0) / 60)}m {(testResult?.timeTaken || 0) % 60}s
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Action Buttons */}
                                    <div className="flex justify-center gap-4">
                                        <button
                                            onClick={onClose}
                                            className="px-6 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                                        >
                                            Close
                                        </button>
                                        {!testResult?.passed && (
                                            <button
                                                onClick={() => {
                                                    setShowResults(false);
                                                    setShowInstructions(true);
                                                    setAnswers({});
                                                    setMarkedForReview([]);
                                                    setVisitedQuestions([]);
                                                }}
                                                className="px-6 py-2 bg-[#00906D] text-white rounded-lg font-medium hover:bg-[#00a67e] transition-colors"
                                            >
                                                Retry Assessment
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : questions.length === 0 ? (
                            <div className="h-full flex items-center justify-center">
                                <div className="text-center">
                                    <PiWarning className="text-yellow-500 mx-auto mb-4" size={48} />
                                    <p className="text-gray-600 mb-4">No questions available for this test.</p>
                                    <button
                                        onClick={onClose}
                                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="h-full flex">
                                {/* Main Test Area */}
                                <div className="flex-1 overflow-y-auto p-6">
                                    {/* Timer Bar */}
                                    <div className="mb-6 flex items-center justify-between bg-gray-50 rounded-lg p-4">
                                        <div className="flex items-center gap-4">
                                            <span className="font-medium">
                                                Question {currentQuestionIndex + 1} of {questions.length}
                                            </span>
                                            {markedForReview.includes(currentQuestion?._id) && (
                                                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-sm">
                                                    Marked for Review
                                                </span>
                                            )}
                                        </div>
                                        <TestTimer
                                            duration={timeRemaining}
                                            onTimeUp={handleTimeUp}
                                            isPaused={false}
                                        />
                                    </div>
                                    
                                    {/* Question Display */}
                                    {currentQuestion && (
                                        <TestQuestion
                                            question={currentQuestion}
                                            answer={answers[currentQuestion._id]}
                                            onAnswerSelect={handleAnswerSelect}
                                            isReviewMode={false}
                                            isSubmitted={false}
                                        />
                                    )}
                                    
                                    {/* Navigation Buttons */}
                                    <div className="mt-6 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={goToPrevious}
                                                disabled={currentQuestionIndex === 0}
                                                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 flex items-center gap-2"
                                            >
                                                <PiCaretLeft size={20} />
                                                Previous
                                            </button>
                                            <button
                                                onClick={goToNext}
                                                disabled={currentQuestionIndex === questions.length - 1}
                                                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 flex items-center gap-2"
                                            >
                                                Next
                                                <PiCaretRight size={20} />
                                            </button>
                                        </div>
                                        
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={toggleMarkForReview}
                                                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                                            >
                                                {markedForReview.includes(currentQuestion?._id) ? (
                                                    <>
                                                        <PiBookmark className="text-yellow-500" size={20} />
                                                        Marked
                                                    </>
                                                ) : (
                                                    <>
                                                        <PiBookmarkSimple size={20} />
                                                        Mark for Review
                                                    </>
                                                )}
                                            </button>
                                            
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Are you sure you want to submit the test?')) {
                                                        handleSubmitTest();
                                                    }
                                                }}
                                                disabled={isSubmitting}
                                                className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00a67e] transition-colors disabled:opacity-50 flex items-center gap-2"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <PiSpinnerGap className="animate-spin" size={20} />
                                                        Submitting...
                                                    </>
                                                ) : (
                                                    <>
                                                        <PiPaperPlaneRight size={20} />
                                                        Submit Test
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Question Palette Sidebar */}
                                <div className="w-80 border-l bg-gray-50 p-4 overflow-y-auto">
                                    <QuestionPalette
                                        questions={questions}
                                        currentQuestionIndex={currentQuestionIndex}
                                        answers={answers}
                                        markedForReview={markedForReview}
                                        visitedQuestions={visitedQuestions}
                                        onQuestionClick={goToQuestion}
                                        questionStats={getQuestionStats()}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModuleTestModal;