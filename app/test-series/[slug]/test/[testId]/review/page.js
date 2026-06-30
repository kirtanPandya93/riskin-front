// app/test-series/[slug]/test/[testId]/review/page.js
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import {
    PiArrowLeft,
    PiCheckCircle,
    PiXCircle,
    PiCircle,
    PiBookmark,
    PiBookmarkSimple,
    PiCaretLeft,
    PiCaretRight,
    PiSpinnerGap,
    PiLightbulb,
    PiVideo,
    PiBookOpenText,
    PiMagnifyingGlass,
    PiInfo,
    PiClock,
    PiTarget,
    PiList,
    PiFunnel,
    PiX
} from 'react-icons/pi';
import { CiFilter } from "react-icons/ci";

import {
    useGetTestReviewWithSolutionsQuery,
    useBookmarkQuestionMutation
} from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import { toast } from 'react-hot-toast';
import TestQuestion from '@/components/custom/student/test-series/TestQuestion';

const TestReviewPage = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();
    const { slug, testId } = params;
    const attemptId = searchParams.get('attemptId');

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [filterType, setFilterType] = useState('all'); // all, correct, incorrect, unattempted, bookmarked
    const [searchQuery, setSearchQuery] = useState('');
    const [showQuestionPalette, setShowQuestionPalette] = useState(true);
    const [bookmarkedQuestions, setBookmarkedQuestions] = useState([]);
    const [showNavigatorModal, setShowNavigatorModal] = useState(false);
    const [showFilterModal, setShowFilterModal] = useState(false);

    // API Queries
    const { data: reviewData, isLoading, error } = useGetTestReviewWithSolutionsQuery(
        { testId, attemptId },
        { skip: !attemptId }
    );

    const [bookmarkQuestion] = useBookmarkQuestionMutation();

    // Helper to check if question was attempted
    const isQuestionAttempted = (question) => {
        // For MCQ/Multiple Select, check userAnswerRaw (array of IDs)
        if (question.questionType === 'MCQ' ||
            question.questionType === 'Multiple Select' ||
            question.questionType === 'single-choice' ||
            question.questionType === 'multiple-choice') {
            if (Array.isArray(question.userAnswerRaw)) {
                return question.userAnswerRaw.length > 0;
            }
            return false;
        }

        // For text-based questions (Numerical, Subjective, Fill in Blank), check userAnswer
        if (typeof question.userAnswer === 'string') {
            return question.userAnswer !== null && question.userAnswer !== undefined && question.userAnswer.trim() !== '';
        }

        // Fallback: check userAnswerRaw
        if (!question.userAnswerRaw) return false;
        if (Array.isArray(question.userAnswerRaw)) {
            return question.userAnswerRaw.length > 0;
        }
        return question.userAnswerRaw !== null && question.userAnswerRaw !== undefined && question.userAnswerRaw !== '';
    };

    // Helper to format user answer for display
    const formatUserAnswer = (question) => {
        if (!isQuestionAttempted(question)) {
            return 'Not Attempted';
        }

        // For MCQ/Multiple Select - userAnswer is an object or array of objects
        if (question.questionType === 'MCQ' || question.questionType === 'single-choice') {
            return question.userAnswer?.text || question.userAnswer?.textHtml || 'Not Attempted';
        }

        if (question.questionType === 'Multiple Select' || question.questionType === 'multiple-choice') {
            if (Array.isArray(question.userAnswer)) {
                return question.userAnswer.map(ans => ans.text || ans.textHtml).join(', ');
            }
            return 'Not Attempted';
        }

        // For text-based questions (Numerical, Fill in the Blank, Subjective) - userAnswer is a string
        if (typeof question.userAnswer === 'string') {
            return question.userAnswer;
        }

        return 'Not Attempted';
    };

    // Helper to format correct answer for display
    const formatCorrectAnswer = (question) => {
        if (!question.correctAnswer && question.correctAnswer !== 0) {
            return question.questionType === 'Subjective' ? 'Requires manual evaluation' : 'N/A';
        }

        // For MCQ/Multiple Select - correctAnswer is an object or array of objects
        if (question.questionType === 'MCQ' || question.questionType === 'single-choice') {
            if (typeof question.correctAnswer === 'object' && question.correctAnswer.text) {
                return question.correctAnswer.text || question.correctAnswer.textHtml;
            }
        }

        if (question.questionType === 'Multiple Select' || question.questionType === 'multiple-choice') {
            if (Array.isArray(question.correctAnswer)) {
                return question.correctAnswer.map(ans => ans.text || ans.textHtml || ans).join(', ');
            }
        }

        // For text-based questions (Numerical, Fill in the Blank, True/False) - correctAnswer is primitive
        return String(question.correctAnswer);
    };

    // Filter questions based on selected filter
    const getFilteredQuestions = () => {
        if (!reviewData?.review?.questions) return [];

        let filtered = reviewData.review.questions;

        // Apply filter
        switch (filterType) {
            case 'correct':
                filtered = filtered.filter(q => q.isCorrect);
                break;
            case 'incorrect':
                filtered = filtered.filter(q => !q.isCorrect && isQuestionAttempted(q));
                break;
            case 'unattempted':
                filtered = filtered.filter(q => !isQuestionAttempted(q));
                break;
            case 'bookmarked':
                filtered = filtered.filter(q => bookmarkedQuestions.includes(q.questionId));
                break;
        }

        // Apply search
        if (searchQuery) {
            filtered = filtered.filter(q =>
                q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.topic?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.concepts?.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        return filtered;
    };

    const filteredQuestions = getFilteredQuestions();
    const currentQuestion = filteredQuestions[currentQuestionIndex];

    // Handle bookmark toggle
    const handleBookmarkToggle = async (questionId) => {
        try {
            await bookmarkQuestion({ questionId, attemptId }).unwrap();
            if (bookmarkedQuestions.includes(questionId)) {
                setBookmarkedQuestions(prev => prev.filter(id => id !== questionId));
                toast.success('Bookmark removed');
            } else {
                setBookmarkedQuestions(prev => [...prev, questionId]);
                toast.success('Question bookmarked');
            }
        } catch (error) {
            toast.error('Failed to update bookmark');
        }
    };

    // Initialize bookmarked questions
    useEffect(() => {
        if (reviewData?.review?.questions) {
            const bookmarked = reviewData.review.questions
                .filter(q => q.isBookmarked)
                .map(q => q.questionId);
            setBookmarkedQuestions(bookmarked);
        }
    }, [reviewData]);

    // Get question status for palette
    const getQuestionStatus = (question) => {
        if (question.isCorrect) return 'correct';
        if (!question.isCorrect && isQuestionAttempted(question)) return 'incorrect';
        return 'unattempted';
    };

    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'correct':
                return 'bg-green-500 text-white';
            case 'incorrect':
                return 'bg-red-500 text-white';
            case 'unattempted':
                return 'bg-gray-200 text-gray-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    // Handle navigation
    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < filteredQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const handleQuestionSelect = (index) => {
        setCurrentQuestionIndex(index);
        setShowNavigatorModal(false); // Close mobile modal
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

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading review...</p>
                </div>
            </div>
        );
    }

    if (error || !reviewData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Failed to load review</p>
                    <Link href={`/test-series/${slug}`} className="text-[#00906D] hover:underline">
                        Back to Test Series
                    </Link>
                </div>
            </div>
        );
    }

    const review = reviewData.review;
    const stats = {
        total: review.questions.length,
        correct: review.questions.filter(q => q.isCorrect).length,
        incorrect: review.questions.filter(q => !q.isCorrect && isQuestionAttempted(q)).length,
        unattempted: review.questions.filter(q => !isQuestionAttempted(q)).length,
        bookmarked: bookmarkedQuestions.length
    };

    return (
        <div className="min-h-screen bg-gray-50">
                    {/* Header */}
                    <div className="bg-white shadow-sm border-b print:hidden">
                        <div className="container mx-auto px-3 md:px-4 py-3 md:py-4">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
                                    <Link
                                        href={`/test-series/${slug}/test/${testId}/result?attemptId=${attemptId}`}
                                        className="flex items-center gap-1 md:gap-2 text-gray-600 hover:text-gray-900 flex-shrink-0"
                                    >
                                        <PiArrowLeft size={18} />
                                        <span className="hidden sm:inline text-sm md:text-base">Back to Result</span>
                                    </Link>
                                    <h1 className="text-sm md:text-lg font-semibold text-gray-900 truncate">Review Solutions</h1>
                                </div>

                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <button
                                        onClick={() => setShowQuestionPalette(!showQuestionPalette)}
                                        className="hidden lg:block px-3 py-2 text-gray-600 hover:text-gray-900"
                                        title={showQuestionPalette ? "Hide palette" : "Show palette"}
                                    >
                                        <CiFilter size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filter Bar - Desktop */}
                    <div className="hidden md:block bg-white border-b print:hidden">
                        <div className="container mx-auto px-4 py-3">
                            <div className="flex items-center justify-between gap-4">
                                {/* Filter Buttons */}
                                <div className="flex items-center gap-2 flex-wrap">
                                    <button
                                        onClick={() => setFilterType('all')}
                                        className={`px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${filterType === 'all'
                                                ? 'bg-[#00906D] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        All ({stats.total})
                                    </button>
                                    <button
                                        onClick={() => setFilterType('correct')}
                                        className={`px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${filterType === 'correct'
                                                ? 'bg-green-500 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        Correct ({stats.correct})
                                    </button>
                                    <button
                                        onClick={() => setFilterType('incorrect')}
                                        className={`px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${filterType === 'incorrect'
                                                ? 'bg-red-500 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        Incorrect ({stats.incorrect})
                                    </button>
                                    <button
                                        onClick={() => setFilterType('unattempted')}
                                        className={`px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${filterType === 'unattempted'
                                                ? 'bg-gray-500 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        Unattempted ({stats.unattempted})
                                    </button>
                                    <button
                                        onClick={() => setFilterType('bookmarked')}
                                        className={`px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${filterType === 'bookmarked'
                                                ? 'bg-yellow-500 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        <PiBookmark size={16} className="inline mr-1" />
                                        Bookmarked ({stats.bookmarked})
                                    </button>
                                </div>

                                {/* Search */}
                                <div className="relative">
                                    <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search questions..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex h-[calc(100vh-180px)] md:h-[calc(100vh-180px)]">
                        {/* Question Area */}
                        <div className="flex-1 overflow-y-auto p-3 md:p-6 pb-24 md:pb-6">
                            {currentQuestion ? (
                                <div className="max-w-4xl mx-auto">
                                    {/* Question Header */}
                                    <div className="mb-4 md:mb-6">
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3 md:mb-4">
                                            <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                                                <span className="text-xs md:text-sm text-gray-600 whitespace-nowrap">
                                                    Question {currentQuestionIndex + 1} of {filteredQuestions.length}
                                                </span>
                                                <span className={`px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium ${currentQuestion.isCorrect
                                                        ? 'bg-green-100 text-green-700'
                                                        : isQuestionAttempted(currentQuestion)
                                                            ? 'bg-red-100 text-red-700'
                                                            : 'bg-gray-100 text-gray-700'
                                                    }`}>
                                                    {currentQuestion.isCorrect
                                                        ? 'Correct'
                                                        : isQuestionAttempted(currentQuestion)
                                                            ? 'Incorrect'
                                                            : 'Not Attempted'}
                                                </span>
                                                <button
                                                    onClick={() => handleBookmarkToggle(currentQuestion.questionId)}
                                                    className={`p-1.5 md:p-2 rounded-lg transition-colors ${bookmarkedQuestions.includes(currentQuestion.questionId)
                                                            ? 'text-yellow-600 bg-yellow-50'
                                                            : 'text-gray-600 hover:bg-gray-100'
                                                        }`}
                                                    title={bookmarkedQuestions.includes(currentQuestion.questionId) ? "Remove bookmark" : "Add bookmark"}
                                                >
                                                    {bookmarkedQuestions.includes(currentQuestion.questionId) ? (
                                                        <PiBookmark size={18} />
                                                    ) : (
                                                        <PiBookmarkSimple size={18} />
                                                    )}
                                                </button>
                                            </div>

                                            <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-gray-600">
                                                <PiClock size={14} />
                                                <span>Time: {currentQuestion.timeTaken}s</span>
                                            </div>
                                        </div>

                                        {/* Question Metadata */}
                                        <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                                            <span className="flex items-center gap-1">
                                                <PiTarget size={14} />
                                                Difficulty: {currentQuestion.difficulty}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <PiBookOpenText size={14} />
                                                Topic: {currentQuestion.topic}
                                            </span>
                                            {currentQuestion.marks && (
                                                <span>Marks: {currentQuestion.marks}</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Question Component */}
                                    <TestQuestion
                                        question={{
                                            ...currentQuestion,
                                            _id: currentQuestion.questionId,
                                            text: currentQuestion.questionText,
                                            type: currentQuestion.questionType
                                        }}
                                        answer={
                                            // For MCQ/Multiple Select, use userAnswerRaw (array of IDs)
                                            // For text-based (Numerical, Subjective, Fill in Blank), use userAnswer (string)
                                            (currentQuestion.questionType === 'MCQ' ||
                                             currentQuestion.questionType === 'Multiple Select' ||
                                             currentQuestion.questionType === 'single-choice' ||
                                             currentQuestion.questionType === 'multiple-choice')
                                                ? currentQuestion.userAnswerRaw
                                                : currentQuestion.userAnswer
                                        }
                                        isReviewMode={true}
                                        isSubmitted={true}
                                    />

                                    {/* Your Answer vs Correct Answer */}
                                    <div className="mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                        <div className={`p-3 md:p-4 rounded-lg border-2 ${currentQuestion.isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                                            }`}>
                                            <h4 className="font-medium text-sm md:text-base mb-2 flex items-center gap-2">
                                                {currentQuestion.isCorrect ? (
                                                    <>
                                                        <PiCheckCircle className="text-green-600" size={18} />
                                                        Your Answer (Correct)
                                                    </>
                                                ) : (
                                                    <>
                                                        <PiXCircle className="text-red-600" size={18} />
                                                        Your Answer {isQuestionAttempted(currentQuestion) ? '(Incorrect)' : ''}
                                                    </>
                                                )}
                                            </h4>
                                            <p className="text-sm md:text-base text-gray-700">
                                                {formatUserAnswer(currentQuestion)}
                                            </p>
                                        </div>

                                        <div className="p-3 md:p-4 rounded-lg border-2 border-green-200 bg-green-50">
                                            <h4 className="font-medium text-sm md:text-base mb-2 flex items-center gap-2">
                                                <PiCheckCircle className="text-green-600" size={18} />
                                                Correct Answer
                                            </h4>
                                            <p className="text-sm md:text-base text-gray-700">
                                                {formatCorrectAnswer(currentQuestion)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Detailed Explanation */}
                                    {currentQuestion.explanation && (
                                        <div className="mt-4 md:mt-6 p-3 md:p-6 bg-blue-50 rounded-lg border border-blue-200">
                                            <h4 className="font-semibold text-sm md:text-base text-blue-900 mb-2 md:mb-3 flex items-center gap-2">
                                                <PiLightbulb size={18} />
                                                Detailed Explanation
                                            </h4>
                                            <div
                                                className="text-sm md:text-base text-blue-800 prose prose-sm max-w-none"
                                                dangerouslySetInnerHTML={{ __html: currentQuestion.explanation }}
                                            />
                                        </div>
                                    )}

                                    {/* Step-by-step Solution */}
                                    {currentQuestion.solution && (
                                        <div className="mt-4 md:mt-6 p-3 md:p-6 bg-gray-50 rounded-lg border border-gray-200">
                                            <h4 className="font-semibold text-sm md:text-base text-gray-900 mb-2 md:mb-3">
                                                Step-by-Step Solution
                                            </h4>
                                            <div
                                                className="text-sm md:text-base text-gray-700 prose prose-sm max-w-none"
                                                dangerouslySetInnerHTML={{ __html: currentQuestion.solution }}
                                            />
                                        </div>
                                    )}

                                    {/* Concepts Tested */}
                                    {currentQuestion.concepts && currentQuestion.concepts.length > 0 && (
                                        <div className="mt-4 md:mt-6">
                                            <h4 className="font-medium text-sm md:text-base text-gray-900 mb-2 md:mb-3">Concepts Tested</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {currentQuestion.concepts.map((concept, idx) => (
                                                    <span key={idx} className="px-2 md:px-3 py-1 bg-gray-100 rounded-full text-xs md:text-sm text-gray-700">
                                                        {concept}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Additional Resources */}
                                    {currentQuestion.resources && currentQuestion.resources.length > 0 && (
                                        <div className="mt-4 md:mt-6 p-3 md:p-4 bg-gray-50 rounded-lg">
                                            <h4 className="font-medium text-sm md:text-base text-gray-900 mb-2 md:mb-3">Learn More</h4>
                                            <div className="space-y-2">
                                                {currentQuestion.resources.map((resource, idx) => (
                                                    <a
                                                        key={idx}
                                                        href={resource.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 md:gap-3 p-2 hover:bg-white rounded-lg transition-colors"
                                                    >
                                                        {resource.type === 'video' ? (
                                                            <PiVideo className="text-red-600 flex-shrink-0" size={18} />
                                                        ) : (
                                                            <PiBookOpenText className="text-blue-600 flex-shrink-0" size={18} />
                                                        )}
                                                        <span className="text-sm md:text-base text-blue-600 hover:underline">
                                                            {resource.title}
                                                        </span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Navigation */}
                                    <div className="mt-6 md:mt-8 flex items-center justify-between gap-2">
                                        <button
                                            onClick={handlePrevious}
                                            disabled={currentQuestionIndex === 0}
                                            className="px-3 md:px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 md:gap-2"
                                        >
                                            <PiCaretLeft size={16} />
                                            <span className="hidden sm:inline">Previous</span>
                                            <span className="sm:hidden">Prev</span>
                                        </button>

                                        <span className="text-xs md:text-sm text-gray-600 whitespace-nowrap">
                                            {currentQuestionIndex + 1} / {filteredQuestions.length}
                                        </span>

                                        <button
                                            onClick={handleNext}
                                            disabled={currentQuestionIndex === filteredQuestions.length - 1}
                                            className="px-3 md:px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 md:gap-2"
                                        >
                                            Next
                                            <PiCaretRight size={16} />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center justify-center h-full">
                                    <div className="text-center">
                                        <PiInfo className="mx-auto text-gray-400 mb-4" size={48} />
                                        <p className="text-gray-500">No questions found matching your filter criteria</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Question Palette - Desktop */}
                        {showQuestionPalette && (
                            <div className="hidden lg:block w-80 bg-white border-l p-4 overflow-y-auto print:hidden">
                                <h3 className="font-semibold text-gray-900 mb-4">Question Navigator</h3>

                                {/* Quick Stats */}
                                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <span className="text-gray-600">Correct</span>
                                            <p className="font-semibold text-green-600">{stats.correct}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Incorrect</span>
                                            <p className="font-semibold text-red-600">{stats.incorrect}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Unattempted</span>
                                            <p className="font-semibold text-gray-600">{stats.unattempted}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Bookmarked</span>
                                            <p className="font-semibold text-yellow-600">{stats.bookmarked}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Question Grid */}
                                <div className="grid grid-cols-5 gap-2">
                                    {filteredQuestions.map((question, index) => {
                                        const status = getQuestionStatus(question);
                                        const isBookmarked = bookmarkedQuestions.includes(question.questionId);

                                        return (
                                            <button
                                                key={question.questionId}
                                                onClick={() => handleQuestionSelect(index)}
                                                className={`
                                            relative w-12 h-12 rounded-lg flex items-center justify-center text-sm font-medium
                                            transition-all hover:scale-105
                                            ${currentQuestionIndex === index
                                                        ? 'ring-2 ring-[#00906D] ring-offset-2'
                                                        : ''
                                                    }
                                            ${getStatusColor(status)}
                                        `}
                                                title={`Question ${index + 1}`}
                                            >
                                                {index + 1}
                                                {isBookmarked && (
                                                    <PiBookmark
                                                        className="absolute -top-1 -right-1 text-yellow-500"
                                                        size={14}
                                                    />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Legend */}
                                <div className="mt-6 space-y-2 text-xs">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center text-white">
                                            <PiCheckCircle size={14} />
                                        </div>
                                        <span>Correct Answer</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center text-white">
                                            <PiXCircle size={14} />
                                        </div>
                                        <span>Incorrect Answer</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
                                            <PiCircle size={14} />
                                        </div>
                                        <span>Not Attempted</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <PiBookmark className="text-yellow-500" size={20} />
                                        <span>Bookmarked</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Floating Buttons for Mobile */}
                    <button
                        onClick={() => setShowFilterModal(true)}
                        className="md:hidden fixed bottom-20 right-4 z-40 w-14 h-14 bg-[#00906D] text-white rounded-full flex items-center justify-center hover:bg-[#007a5c] transition-colors"
                        style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                        title="Filters"
                    >
                        <PiFunnel size={24} />
                    </button>

                    <button
                        onClick={() => setShowNavigatorModal(true)}
                        className="lg:hidden fixed bottom-4 right-4 z-40 w-14 h-14 bg-[#00906D] text-white rounded-full flex items-center justify-center hover:bg-[#007a5c] transition-colors"
                        style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                        title="Question Navigator"
                    >
                        <PiList size={24} />
                    </button>

                    {/* Filter Modal for Mobile */}
                    {showFilterModal && (
                        <>
                            <div className="md:hidden fixed inset-0 bg-black bg-opacity-30 z-50" onClick={() => setShowFilterModal(false)} />
                            <div className="md:hidden fixed inset-x-0 bottom-0 z-[60] bg-white rounded-t-2xl max-h-[80vh] overflow-y-auto animate-slide-up shadow-2xl">
                                <div className="sticky top-0 bg-white border-b px-4 py-3 flex items-center justify-between">
                                    <h3 className="font-semibold text-gray-900">Filters & Search</h3>
                                    <button onClick={() => setShowFilterModal(false)} className="text-gray-500">
                                        <PiX size={24} />
                                    </button>
                                </div>
                                <div className="p-4">
                                    {/* Search */}
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Search Questions</label>
                                        <div className="relative">
                                            <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="text"
                                                placeholder="Search questions..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    {/* Filter Buttons */}
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            <button
                                                onClick={() => setFilterType('all')}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterType === 'all'
                                                        ? 'bg-[#00906D] text-white'
                                                        : 'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                All ({stats.total})
                                            </button>
                                            <button
                                                onClick={() => setFilterType('correct')}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterType === 'correct'
                                                        ? 'bg-green-500 text-white'
                                                        : 'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                Correct ({stats.correct})
                                            </button>
                                            <button
                                                onClick={() => setFilterType('incorrect')}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterType === 'incorrect'
                                                        ? 'bg-red-500 text-white'
                                                        : 'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                Incorrect ({stats.incorrect})
                                            </button>
                                            <button
                                                onClick={() => setFilterType('unattempted')}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterType === 'unattempted'
                                                        ? 'bg-gray-500 text-white'
                                                        : 'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                Unattempted ({stats.unattempted})
                                            </button>
                                            <button
                                                onClick={() => setFilterType('bookmarked')}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors col-span-2 ${filterType === 'bookmarked'
                                                        ? 'bg-yellow-500 text-white'
                                                        : 'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                <PiBookmark size={16} className="inline mr-1" />
                                                Bookmarked ({stats.bookmarked})
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setShowFilterModal(false)}
                                        className="w-full px-4 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] font-medium"
                                    >
                                        Apply Filters
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Navigator Modal for Mobile */}
                    {showNavigatorModal && (
                        <>
                            <div className="lg:hidden fixed inset-0 bg-black bg-opacity-30 z-50" onClick={() => setShowNavigatorModal(false)} />
                            <div className="lg:hidden fixed inset-x-0 bottom-0 z-[60] bg-white rounded-t-2xl max-h-[80vh] overflow-y-auto animate-slide-up shadow-2xl">
                                <div className="sticky top-0 bg-white border-b px-4 py-3 flex items-center justify-between">
                                    <h3 className="font-semibold text-gray-900">Question Navigator</h3>
                                    <button onClick={() => setShowNavigatorModal(false)} className="text-gray-500">
                                        <PiX size={24} />
                                    </button>
                                </div>
                                <div className="p-4">
                                    {/* Quick Stats */}
                                    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                                        <div className="grid grid-cols-2 gap-3 text-sm">
                                            <div>
                                                <span className="text-gray-600">Correct</span>
                                                <p className="font-semibold text-green-600">{stats.correct}</p>
                                            </div>
                                            <div>
                                                <span className="text-gray-600">Incorrect</span>
                                                <p className="font-semibold text-red-600">{stats.incorrect}</p>
                                            </div>
                                            <div>
                                                <span className="text-gray-600">Unattempted</span>
                                                <p className="font-semibold text-gray-600">{stats.unattempted}</p>
                                            </div>
                                            <div>
                                                <span className="text-gray-600">Bookmarked</span>
                                                <p className="font-semibold text-yellow-600">{stats.bookmarked}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Question Grid */}
                                    <div className="grid grid-cols-5 gap-2 mb-6">
                                        {filteredQuestions.map((question, index) => {
                                            const status = getQuestionStatus(question);
                                            const isBookmarked = bookmarkedQuestions.includes(question.questionId);

                                            return (
                                                <button
                                                    key={question.questionId}
                                                    onClick={() => handleQuestionSelect(index)}
                                                    className={`
                                                relative w-12 h-12 rounded-lg flex items-center justify-center text-sm font-medium
                                                transition-all hover:scale-105
                                                ${currentQuestionIndex === index
                                                            ? 'ring-2 ring-[#00906D] ring-offset-2'
                                                            : ''
                                                        }
                                                ${getStatusColor(status)}
                                            `}
                                                    title={`Question ${index + 1}`}
                                                >
                                                    {index + 1}
                                                    {isBookmarked && (
                                                        <PiBookmark
                                                            className="absolute -top-1 -right-1 text-yellow-500"
                                                            size={14}
                                                        />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Legend */}
                                    <div className="space-y-2 text-xs">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center text-white">
                                                <PiCheckCircle size={14} />
                                            </div>
                                            <span>Correct Answer</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center text-white">
                                                <PiXCircle size={14} />
                                            </div>
                                            <span>Incorrect Answer</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
                                                <PiCircle size={14} />
                                            </div>
                                            <span>Not Attempted</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <PiBookmark className="text-yellow-500" size={20} />
                                            <span>Bookmarked</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
        </div>
    );
};

export default TestReviewPage;