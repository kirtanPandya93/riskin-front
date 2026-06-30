// app/test-series/[slug]/test/[testId]/page.js
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import {
    PiWarning,
    PiClock,
    PiListNumbers,
    PiCaretLeft,
    PiCaretRight,
    PiFloppyDisk,
    PiPaperPlaneRight,
    PiBookmark,
    PiBookmarkSimple,
    PiX,
    PiSpinnerGap,
    PiMonitor,
    PiCheckCircle,
    PiList
} from 'react-icons/pi';
import {
    useStartTestMutation,
    useGetTestSessionQuery,
    useSaveTestAnswerMutation,
    useMarkQuestionForReviewMutation,
    useSubmitTestMutation,
    usePauseTestMutation
} from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import {
    initializeSession,
    updateTimeRemaining,
    pauseTimer,
    resumeTimer,
    goToQuestion,
    goToNextQuestion,
    goToPreviousQuestion,
    saveAnswer,
    clearAnswer,
    toggleMarkForReview,
    addWarning,
    setSubmitting,
    setSubmitted,
    clearSession,
    selectCurrentQuestion,
    selectQuestionStats,
    selectSectionStats
} from '@/app/lib/redux/features/student/testSessionSlice';
import TestTimer from '@/components/custom/student/test-series/TestTimer';
import QuestionPalette from '@/components/custom/student/test-series/QuestionPalette';
import TestQuestion from '@/components/custom/student/test-series/TestQuestion';
import TestInstructions from '@/components/custom/student/test-series/TestInstructions';

const TestTakingPage = () => {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch();

    const { slug, testId } = params;
    const [showInstructions, setShowInstructions] = useState(true);
    const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
    const [showAutoSubmitWarning, setShowAutoSubmitWarning] = useState(false);
    const [autoSubmitReason, setAutoSubmitReason] = useState(null);
    const [attemptId, setAttemptId] = useState(null);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [showPaletteModal, setShowPaletteModal] = useState(false);

    // Redux state
    const testSession = useSelector(state => state.testSession) || {};
    const currentQuestion = useSelector(selectCurrentQuestion);
    const questionStats = useSelector(selectQuestionStats);
    const sectionStats = useSelector(selectSectionStats);

    // API hooks
    const [startTest, { isLoading: isStarting }] = useStartTestMutation();
    const { data: sessionData, isLoading: isLoadingSession } = useGetTestSessionQuery(
        { testId, attemptId },
        { skip: !attemptId }
    );
    const [saveTestAnswer] = useSaveTestAnswerMutation();
    const [markForReview] = useMarkQuestionForReviewMutation();
    const [submitTest, { isLoading: isSubmitting }] = useSubmitTestMutation();

    // Auto-save timer - Fixed to prevent accidental submits
    useEffect(() => {
        if (!testSession.testId || testSession.hasSubmitted || !attemptId || !currentQuestion) return;

        const autoSaveInterval = setInterval(() => {
            // Auto-save current answer if any
            const currentAnswer = testSession.answers[currentQuestion?._id];
            if (currentAnswer && currentQuestion?._id) {
                // Only save, don't submit
                saveTestAnswer({
                    testId: testSession?.testId,
                    attemptId,
                    questionId: currentQuestion._id,
                    answer: currentAnswer,
                    timeTaken: Math.floor((Date.now() - new Date(testSession.startTime).getTime()) / 1000)
                }).catch(error => {
                    console.error('Auto-save failed:', error);
                });
            }
        }, 30000); // Every 30 seconds

        return () => clearInterval(autoSaveInterval);
    }, [testSession, currentQuestion, attemptId, saveTestAnswer]);

    // Handle visibility change (tab switch detection) - With confirmation before auto-submit
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden && testSession.testId && !testSession.hasSubmitted) {
                dispatch(addWarning({
                    type: 'TAB_SWITCH',
                    message: 'Tab switch detected'
                }));

                // Check if max tab switches exceeded
                const maxTabSwitches = sessionData?.test?.proctoringConfig?.tabSwitchLimit || 5;
                const currentTabSwitches = testSession.tabSwitchCount + 1;

                if (currentTabSwitches === maxTabSwitches) {
                    // Show warning when reaching the limit
                    toast.warning(`Warning: You have switched tabs ${currentTabSwitches} times. This is your last allowed tab switch!`, {
                        duration: 5000
                    });
                } else if (currentTabSwitches > maxTabSwitches) {
                    // Show confirmation modal instead of auto-submitting
                    setAutoSubmitReason('TAB_SWITCH');
                    setShowAutoSubmitWarning(true);
                }
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [testSession, sessionData, dispatch]);

    // Handle fullscreen
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullScreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // Start test
    const handleStartTest = async () => {
        try {
            const result = await startTest(testId).unwrap();

            // Extract attempt and test data
            const { attempt, test: testData, questions } = result;
            setAttemptId(attempt.attemptId);
            setShowInstructions(false);

            // Transform questions to match our expected structure
            const transformedQuestions = questions.map((q, index) => ({
                _id: q.questionId,
                questionText: q.question.questionText,
                questionHtml: q.question.questionHtml,
                questionType: q.question.questionType,
                options: q.question.options,
                marks: q.question.marks,
                hints: q.question.hints,
                sectionId: q.sectionId,
                sectionName: q.sectionName,
                order: q.questionOrder || index + 1
            }));

            // Group questions by sections
            const sectionsMap = {};
            transformedQuestions.forEach(question => {
                if (!sectionsMap[question.sectionId]) {
                    sectionsMap[question.sectionId] = {
                        _id: question.sectionId,
                        name: question.sectionName,
                        questions: []
                    };
                }
                sectionsMap[question.sectionId].questions.push(question);
            });

            const sections = Object.values(sectionsMap);

            // Initialize test session with transformed data
            dispatch(initializeSession({
                test: {
                    _id: testId,
                    title: testData.title,
                    duration: attempt.duration,
                    totalQuestions: attempt.totalQuestions || questions.length,
                    totalMarks: attempt.totalMarks,
                    sections: sections,
                    showQuestionPalette: testData.showQuestionPalette,
                    allowQuestionNavigation: testData.allowQuestionNavigation,
                    autoSubmit: testData.autoSubmit,
                    instructions: testData.instructions
                },
                attemptId: attempt.attemptId,
                startTime: new Date().toISOString()
            }));

            // Request fullscreen if enabled
            if (testData.fullScreenMode) {
                document.documentElement.requestFullscreen().catch(err => {
                    console.log('Fullscreen request denied:', err);
                });
            }

            toast.success('Test started successfully!');
        } catch (error) {
            console.error('Error starting test:', error);
            toast.error(error?.data?.message || 'Failed to start test');
        }
    };

    // Handle answer selection
    const handleAnswerSelect = useCallback(async (answer) => {
        if (!currentQuestion || testSession.hasSubmitted) return;

        // Save to local state
        dispatch(saveAnswer({
            questionId: currentQuestion._id,
            answer
        }));

        // Save to server
        if (attemptId) {
            try {
                await saveTestAnswer({
                    testId: testSession?.testId,
                    attemptId,
                    questionId: currentQuestion._id,
                    answer,
                    timeTaken: Math.floor((Date.now() - new Date(testSession.startTime).getTime()) / 1000)
                }).unwrap();
            } catch (error) {
                console.error('Failed to save answer:', error);
                // Don't show error toast for every save, just log it
            }
        }
    }, [currentQuestion, testSession, attemptId, testId, dispatch, saveTestAnswer]);

    // Handle clear answer
    const handleClearAnswer = useCallback(() => {
        if (!currentQuestion || testSession.hasSubmitted) return;

        dispatch(clearAnswer({
            questionId: currentQuestion._id
        }));

        // Update on server
        if (attemptId) {
            saveTestAnswer({
                testId: testSession?.testId,
                attemptId,
                questionId: currentQuestion._id,
                answer: null,
                timeTaken: Math.floor((Date.now() - new Date(testSession.startTime).getTime()) / 1000)
            }).catch(error => {
                console.error('Failed to clear answer:', error);
            });
        }
    }, [currentQuestion, testSession, attemptId, testId, dispatch, saveTestAnswer]);

    // Handle mark for review
    const handleMarkForReview = useCallback(async () => {
        if (!currentQuestion || testSession.hasSubmitted) return;

        dispatch(toggleMarkForReview({
            questionId: currentQuestion._id
        }));

        // Update on server
        if (attemptId) {
            const isMarked = !testSession.markedForReview.includes(currentQuestion._id);
            try {
                await markForReview({
                    testId,
                    attemptId,
                    questionId: currentQuestion._id,
                    isMarked
                }).unwrap();
            } catch (error) {
                console.error('Failed to mark for review:', error);
            }
        }
    }, [currentQuestion, testSession, attemptId, testId, dispatch, markForReview]);

    // Handle navigation
    const handleQuestionNavigation = useCallback((questionIndex) => {
        if (testSession.allowNavigation && !testSession.hasSubmitted) {
            dispatch(goToQuestion({ questionIndex }));
            setShowPaletteModal(false); // Close mobile palette modal
        }
    }, [testSession, dispatch]);

    const handleNextQuestion = useCallback(() => {
        if (!testSession.hasSubmitted) {
            dispatch(goToNextQuestion());
        }
    }, [testSession, dispatch]);

    const handlePreviousQuestion = useCallback(() => {
        if (testSession.allowNavigation && !testSession.hasSubmitted) {
            dispatch(goToPreviousQuestion());
        }
    }, [testSession, dispatch]);

    // Handle submit test - Fixed to prevent accidental submits
    const handleSubmitTest = async (forceSubmit = false, reason = null) => {
        // Prevent multiple submit calls
        if (testSession.isSubmitting || testSession.hasSubmitted) {
            return;
        }

        if (!forceSubmit) {
            setShowSubmitConfirm(true);
            return;
        }

        // Show specific message based on submission reason
        if (reason === 'TAB_SWITCH_LIMIT_EXCEEDED') {
            toast.loading('Submitting your test due to excessive tab switches...', {
                duration: 3000,
                icon: '📝'
            });
        } else if (reason === 'TIME_UP') {
            toast.loading('Time is up! Submitting your test...', {
                duration: 3000,
                icon: '⏰'
            });
        }

        dispatch(setSubmitting(true));

        try {
            // Prepare answers array
            const answers = Object.entries(testSession.answers).map(([questionId, answer]) => ({
                questionId,
                answer
            }));

            const result = await submitTest({
                attemptId,
                answers,
                timeSpent: Math.floor((Date.now() - new Date(testSession.startTime).getTime()) / 1000),
                confirmSubmit: true
            }).unwrap();


            dispatch(setSubmitted());
            toast.success('Test submitted successfully!');

            // Exit fullscreen
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }

            // Redirect to results
            router.push(`/test-series/${slug}/test/${testId}/result?attemptId=${attemptId}`);
        } catch (error) {
            dispatch(setSubmitting(false));
            console.error('Submit error:', error);
            toast.error(error?.data?.message || 'Failed to submit test');
        }
    };

    // Handle exit test
    const handleExitTest = () => {
        if (confirm('Are you sure you want to exit? Your progress will be saved but you cannot resume this attempt.')) {
            router.push(`/test-series/${slug}`);
        }
    };

    // Time up handler - Show confirmation before auto-submit
    const handleTimeUp = useCallback(() => {
        setAutoSubmitReason('TIME_UP');
        setShowAutoSubmitWarning(true);
    }, []);

    // Handle auto-submit confirmation
    const handleAutoSubmitConfirm = async () => {
        setShowAutoSubmitWarning(false);

        if (autoSubmitReason === 'TAB_SWITCH') {
            toast.error('Test is being submitted due to excessive tab switches.', {
                duration: 3000,
                icon: '⚠️'
            });
        } else if (autoSubmitReason === 'TIME_UP') {
            toast.error('Time is up! Submitting your test...', {
                duration: 3000,
                icon: '⏰'
            });
        }

        await handleSubmitTest(true, autoSubmitReason === 'TAB_SWITCH' ? 'TAB_SWITCH_LIMIT_EXCEEDED' : 'TIME_UP');
    };


    // Show instructions page
    if (showInstructions) {
        return (
            <TestInstructions
                testId={testId}
                onStart={handleStartTest}
                isLoading={isStarting}
                onBack={() => router.push(`/test-series/${slug}`)}
            />
        );
    }

    // Loading state
    if (!testSession.testId || isLoadingSession) {
        // If we have attemptId but no session, we might need to restore it
        if (attemptId && !testSession.testId && !isLoadingSession) {
            return (
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <p className="text-red-600 mb-4">Session expired or not found</p>
                        <Link
                            href={`/test-series/${slug}`}
                            className="text-[#00906D] hover:underline"
                        >
                            Back to Test Series
                        </Link>
                    </div>
                </div>
            );
        }

        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading test...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="px-3 md:px-4 py-2 md:py-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
                        <h1 className="text-sm md:text-lg font-semibold text-gray-900 truncate">{testSession.testTitle}</h1>
                        {testSession.tabSwitchCount > 0 && (
                            <span className="hidden sm:flex px-2 py-1 bg-yellow-100 text-yellow-700 text-xs md:text-sm rounded-full items-center gap-1 whitespace-nowrap">
                                <PiWarning size={14} />
                                <span className="hidden md:inline">{testSession.tabSwitchCount} tab switch{testSession.tabSwitchCount > 1 ? 'es' : ''}</span>
                                <span className="md:hidden">{testSession.tabSwitchCount}</span>
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-2 md:gap-4">
                        <TestTimer
                            duration={testSession.duration}
                            startTime={testSession.startTime}
                            isPaused={testSession.isPaused}
                            onTimeUp={handleTimeUp}
                            onTimeUpdate={(remaining) => dispatch(updateTimeRemaining(remaining))}
                        />
                        <button
                            onClick={() => setIsFullScreen(!isFullScreen)}
                            className="hidden md:block p-2 text-gray-600 hover:text-gray-900"
                            title={isFullScreen ? "Exit fullscreen" : "Enter fullscreen"}
                        >
                            <PiMonitor size={20} />
                        </button>
                    </div>
                </div>
            </div>

                    {/* Main Content */}
                    <div className="flex-1 flex">
                        {/* Question Area */}
                        <div className="flex-1 p-3 md:p-6 pb-20 md:pb-6">
                            <div className="max-w-4xl mx-auto">
                                {/* Section Info */}
                                {currentQuestion && (
                                    <div className="mb-3 md:mb-4 text-xs md:text-sm text-gray-600">
                                        <span className="font-medium">{currentQuestion.sectionName}</span>
                                        <span className="mx-2">•</span>
                                        <span>Q {testSession.currentQuestionIndex + 1}/{testSession.questions.length}</span>
                                    </div>
                                )}

                                {/* Question */}
                                {currentQuestion && (
                                    <TestQuestion
                                        question={currentQuestion}
                                        answer={testSession.answers[currentQuestion._id]}
                                        onAnswerSelect={handleAnswerSelect}
                                        isReviewMode={false}
                                        isSubmitted={testSession.hasSubmitted}
                                    />
                                )}

                                {/* Action Buttons - Desktop */}
                                <div className="hidden md:flex mt-8 items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={handleClearAnswer}
                                            disabled={!testSession.answers[currentQuestion?._id] || testSession.hasSubmitted}
                                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Clear Response
                                        </button>
                                        <button
                                            onClick={handleMarkForReview}
                                            disabled={testSession.hasSubmitted}
                                            className={`px-4 py-2 border rounded-lg flex items-center gap-2 ${testSession.markedForReview.includes(currentQuestion?._id)
                                                    ? 'border-orange-500 text-orange-600 bg-orange-50'
                                                    : 'border-gray-300 hover:bg-gray-50'
                                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                                        >
                                            {testSession.markedForReview.includes(currentQuestion?._id) ? (
                                                <>
                                                    <PiBookmark size={18} />
                                                    Marked for Review
                                                </>
                                            ) : (
                                                <>
                                                    <PiBookmarkSimple size={18} />
                                                    Mark for Review
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        {testSession.allowNavigation && (
                                            <button
                                                onClick={handlePreviousQuestion}
                                                disabled={testSession.currentQuestionIndex === 0 || testSession.hasSubmitted}
                                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                            >
                                                <PiCaretLeft size={18} />
                                                Previous
                                            </button>
                                        )}

                                        {testSession.currentQuestionIndex < testSession.questions.length - 1 ? (
                                            <button
                                                onClick={handleNextQuestion}
                                                disabled={testSession.hasSubmitted}
                                                className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                            >
                                                Save & Next
                                                <PiCaretRight size={18} />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleSubmitTest(false)}
                                                disabled={testSession.hasSubmitted || testSession.isSubmitting}
                                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                            >
                                                {testSession.isSubmitting ? (
                                                    <>
                                                        <PiSpinnerGap className="animate-spin" size={18} />
                                                        Submitting...
                                                    </>
                                                ) : (
                                                    <>
                                                        Submit Test
                                                        <PiPaperPlaneRight size={18} />
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Action Buttons - Mobile (Fixed Bottom Bar) */}
                                <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-3 z-30">
                                    <div className="flex items-center gap-2 mb-2">
                                        <button
                                            onClick={handleClearAnswer}
                                            disabled={!testSession.answers[currentQuestion?._id] || testSession.hasSubmitted}
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                        >
                                            Clear
                                        </button>
                                        <button
                                            onClick={handleMarkForReview}
                                            disabled={testSession.hasSubmitted}
                                            className={`flex-1 px-3 py-2 border rounded-lg flex items-center justify-center gap-1 text-sm ${testSession.markedForReview.includes(currentQuestion?._id)
                                                    ? 'border-orange-500 text-orange-600 bg-orange-50'
                                                    : 'border-gray-300 hover:bg-gray-50'
                                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                                        >
                                            {testSession.markedForReview.includes(currentQuestion?._id) ? (
                                                <>
                                                    <PiBookmark size={16} />
                                                    <span>Marked</span>
                                                </>
                                            ) : (
                                                <>
                                                    <PiBookmarkSimple size={16} />
                                                    <span>Mark</span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {testSession.allowNavigation && (
                                            <button
                                                onClick={handlePreviousQuestion}
                                                disabled={testSession.currentQuestionIndex === 0 || testSession.hasSubmitted}
                                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                                            >
                                                <PiCaretLeft size={16} />
                                                <span className="text-sm">Prev</span>
                                            </button>
                                        )}

                                        {testSession.currentQuestionIndex < testSession.questions.length - 1 ? (
                                            <button
                                                onClick={handleNextQuestion}
                                                disabled={testSession.hasSubmitted}
                                                className="flex-1 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1"
                                            >
                                                <span className="text-sm font-medium">Save & Next</span>
                                                <PiCaretRight size={16} />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleSubmitTest(false)}
                                                disabled={testSession.hasSubmitted || testSession.isSubmitting}
                                                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1"
                                            >
                                                {testSession.isSubmitting ? (
                                                    <>
                                                        <PiSpinnerGap className="animate-spin" size={16} />
                                                        <span className="text-sm">Submitting...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span className="text-sm font-medium">Submit Test</span>
                                                        <PiPaperPlaneRight size={16} />
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Question Palette - Desktop Only */}
                        {testSession.showQuestionPalette && (
                            <div className="hidden lg:block w-80 bg-white border-l p-4 overflow-y-auto">
                                <QuestionPalette
                                    questions={testSession.questions}
                                    currentQuestionIndex={testSession.currentQuestionIndex}
                                    answers={testSession.answers}
                                    markedForReview={testSession.markedForReview}
                                    visitedQuestions={testSession.visitedQuestions}
                                    onQuestionClick={handleQuestionNavigation}
                                    sectionStats={sectionStats}
                                    questionStats={questionStats}
                                />
                            </div>
                        )}
                    </div>

                    {/* Floating Question Palette Button - Mobile Only */}
                    {testSession.showQuestionPalette && (
                        <button
                            onClick={() => setShowPaletteModal(true)}
                            className="lg:hidden fixed bottom-24 right-4 z-40 w-14 h-14 bg-[#00906D] text-white rounded-full shadow-lg hover:bg-[#007a5c] flex items-center justify-center transition-all hover:scale-110"
                        >
                            <PiList size={24} />
                        </button>
                    )}

                    {/* Question Palette Modal - Mobile Only */}
                    {showPaletteModal && testSession.showQuestionPalette && (
                        <>
                            {/* Backdrop */}
                            <div
                                className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50"
                                onClick={() => setShowPaletteModal(false)}
                            />

                            {/* Modal Content */}
                            <div className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-xl max-h-[80vh] overflow-y-auto animate-slide-up">
                                <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
                                    <h2 className="text-lg font-semibold text-gray-900">Question Palette</h2>
                                    <button
                                        onClick={() => setShowPaletteModal(false)}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    >
                                        <PiX size={24} />
                                    </button>
                                </div>

                                <div className="p-4">
                                    <QuestionPalette
                                        questions={testSession.questions}
                                        currentQuestionIndex={testSession.currentQuestionIndex}
                                        answers={testSession.answers}
                                        markedForReview={testSession.markedForReview}
                                        visitedQuestions={testSession.visitedQuestions}
                                        onQuestionClick={handleQuestionNavigation}
                                        sectionStats={sectionStats}
                                        questionStats={questionStats}
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Submit Confirmation Modal */}
                    {showSubmitConfirm && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                                <h3 className="text-xl font-semibold mb-4">Submit Test?</h3>
                                <div className="mb-6">
                                    <p className="text-gray-600 mb-4">
                                        Are you sure you want to submit the test? You cannot change your answers after submission.
                                    </p>
                                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                                        <div className="flex justify-between">
                                            <span>Questions Answered</span>
                                            <span className="font-medium">{questionStats.answered} / {questionStats.total}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Not Answered</span>
                                            <span className="font-medium text-red-600">{questionStats.notAnswered}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Marked for Review</span>
                                            <span className="font-medium text-orange-600">{questionStats.markedForReview}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setShowSubmitConfirm(false)}
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                    >
                                        Go Back
                                    </button>
                                    <button
                                        onClick={() => handleSubmitTest(true)}
                                        disabled={testSession.isSubmitting}
                                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {testSession.isSubmitting ? (
                                            <>
                                                <PiSpinnerGap className="animate-spin" size={18} />
                                                Submitting...
                                            </>
                                        ) : (
                                            <>
                                                <PiCheckCircle size={18} />
                                                Confirm Submit
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Auto-Submit Warning Modal */}
                    {showAutoSubmitWarning && (
                        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
                            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 border-4 border-red-500">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                        <PiWarning className="text-red-600" size={28} />
                                    </div>
                                    <h3 className="text-xl font-bold text-red-600">
                                        {autoSubmitReason === 'TAB_SWITCH' ? 'Tab Switch Violation!' : 'Time Expired!'}
                                    </h3>
                                </div>

                                <div className="mb-6">
                                    <p className="text-gray-900 font-medium mb-3">
                                        {autoSubmitReason === 'TAB_SWITCH'
                                            ? 'You have exceeded the maximum allowed tab switches.'
                                            : 'Your test time has expired.'}
                                    </p>
                                    <p className="text-gray-600 mb-4">
                                        {autoSubmitReason === 'TAB_SWITCH'
                                            ? 'Due to proctoring rules, your test must be submitted now. This is to maintain test integrity.'
                                            : 'The allocated time for this test has ended. Your test will be submitted automatically.'}
                                    </p>

                                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                        <p className="text-sm text-yellow-800 font-medium mb-2">Current Progress:</p>
                                        <div className="space-y-1 text-sm">
                                            <div className="flex justify-between">
                                                <span>Questions Answered:</span>
                                                <span className="font-medium">{questionStats.answered} / {questionStats.total}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Not Answered:</span>
                                                <span className="font-medium text-red-600">{questionStats.notAnswered}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={handleAutoSubmitConfirm}
                                        disabled={testSession.isSubmitting}
                                        className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {testSession.isSubmitting ? (
                                            <>
                                                <PiSpinnerGap className="animate-spin" size={18} />
                                                Submitting...
                                            </>
                                        ) : (
                                            <>
                                                <PiPaperPlaneRight size={18} />
                                                Submit Test Now
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CSS for Modal Animation */}
                    <style jsx>{`
                        @keyframes slide-up {
                            from {
                                transform: translateY(100%);
                                opacity: 0;
                            }
                            to {
                                transform: translateY(0);
                                opacity: 1;
                            }
                        }
                        .animate-slide-up {
                            animation: slide-up 0.3s ease-out;
                        }
                    `}</style>
        </div>
    );
};

export default TestTakingPage;