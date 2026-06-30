// Module Test Service Utility
// Provides helper functions for module test functionality

/**
 * Get device information for test session
 * @returns {Object} Device info including browser, OS, and screen resolution
 */
export const getDeviceInfo = () => {
    return {
        browser: navigator.userAgent,
        os: navigator.platform,
        screenResolution: `${window.screen.width}x${window.screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        language: navigator.language
    };
};

/**
 * Format answer for API submission based on question type
 * @param {String} questionType - Type of question
 * @param {Any} answer - User's answer
 * @returns {Object} Formatted answer object
 */
export const formatAnswer = (questionType, answer) => {
    const formattedAnswer = {
        selectedOptions: null,
        textAnswer: null,
        fileUpload: null
    };

    switch (questionType) {
        case 'single_select':
        case 'MCQ':
        case 'Single Select':
            formattedAnswer.selectedOptions = Array.isArray(answer) ? answer : [answer];
            break;
            
        case 'multiple_select':
        case 'Multiple Select':
            formattedAnswer.selectedOptions = Array.isArray(answer) ? answer : [];
            break;
            
        case 'true_false':
        case 'True/False':
            formattedAnswer.selectedOptions = [answer ? 'true' : 'false'];
            break;
            
        case 'short_answer':
        case 'essay':
        case 'descriptive':
            formattedAnswer.textAnswer = answer;
            break;
            
        case 'fill_blanks':
            formattedAnswer.textAnswer = Array.isArray(answer) ? answer.join('|||') : answer;
            break;
            
        default:
            formattedAnswer.selectedOptions = Array.isArray(answer) ? answer : [answer];
    }

    return formattedAnswer;
};

/**
 * Format answers array for final submission
 * @param {Object} answers - Object with questionId as key and answer as value
 * @param {Array} questions - Array of question objects
 * @param {Object} timeTracking - Object tracking time spent per question
 * @returns {Array} Formatted answers array
 */
export const formatAnswersForSubmission = (answers, questions, timeTracking = {}) => {
    return Object.entries(answers).map(([questionId, answer]) => {
        const question = questions.find(q => q._id === questionId);
        const questionType = question?.questionType || question?.type || 'single_select';
        
        return {
            questionId,
            ...formatAnswer(questionType, answer),
            timeSpent: timeTracking[questionId] || 0
        };
    }).filter(answer => 
        answer.selectedOptions !== null || 
        answer.textAnswer !== null || 
        answer.fileUpload !== null
    );
};

/**
 * Calculate test statistics
 * @param {Array} questions - All questions
 * @param {Object} answers - User answers
 * @param {Array} markedForReview - Questions marked for review
 * @returns {Object} Test statistics
 */
export const calculateTestStats = (questions, answers, markedForReview = []) => {
    const total = questions.length;
    const answered = Object.keys(answers).filter(key => answers[key] !== null && answers[key] !== undefined).length;
    const notAnswered = total - answered;
    const markedCount = markedForReview.length;
    
    return {
        total,
        answered,
        notAnswered,
        markedForReview: markedCount,
        percentComplete: Math.round((answered / total) * 100)
    };
};

/**
 * Check if test can be submitted
 * @param {Object} stats - Test statistics
 * @param {Number} minAnswered - Minimum questions to answer
 * @returns {Object} Submission eligibility
 */
export const canSubmitTest = (stats, minAnswered = 1) => {
    const canSubmit = stats.answered >= minAnswered;
    const warnings = [];
    
    if (stats.notAnswered > 0) {
        warnings.push(`You have ${stats.notAnswered} unanswered questions.`);
    }
    
    if (stats.markedForReview > 0) {
        warnings.push(`You have ${stats.markedForReview} questions marked for review.`);
    }
    
    return {
        canSubmit,
        warnings,
        confirmMessage: warnings.length > 0 
            ? `${warnings.join(' ')} Are you sure you want to submit?`
            : 'Are you sure you want to submit the test?'
    };
};

/**
 * Format time display
 * @param {Number} seconds - Time in seconds
 * @returns {String} Formatted time string
 */
export const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Calculate percentage score
 * @param {Number} score - Achieved score
 * @param {Number} total - Total marks
 * @returns {Number} Percentage
 */
export const calculatePercentage = (score, total) => {
    if (total === 0) return 0;
    return Math.round((score / total) * 100);
};

/**
 * Get question status for palette
 * @param {String} questionId - Question ID
 * @param {Object} answers - Answers object
 * @param {Array} markedForReview - Marked questions
 * @param {Array} visitedQuestions - Visited questions
 * @returns {String} Status class name
 */
export const getQuestionStatus = (questionId, answers, markedForReview, visitedQuestions) => {
    const isAnswered = answers[questionId] !== undefined && answers[questionId] !== null;
    const isMarked = markedForReview.includes(questionId);
    const isVisited = visitedQuestions.includes(questionId);
    
    if (isAnswered && isMarked) return 'answered-marked';
    if (isAnswered) return 'answered';
    if (isMarked) return 'marked';
    if (isVisited) return 'visited';
    return 'not-visited';
};

/**
 * Handle test activity tracking (for anti-cheating)
 * @param {String} attemptId - Test attempt ID
 * @param {String} activityType - Type of activity
 * @param {Object} details - Activity details
 * @returns {Object} Activity data
 */
export const trackTestActivity = (attemptId, activityType, details = {}) => {
    return {
        attemptId,
        activityType,
        timestamp: new Date().toISOString(),
        details
    };
};

/**
 * Parse test error response
 * @param {Error} error - API error
 * @returns {String} User-friendly error message
 */
export const parseTestError = (error) => {
    if (error?.data?.message) return error.data.message;
    if (error?.data?.error) return error.data.error;
    
    const status = error?.status;
    switch (status) {
        case 401:
            return 'Please login to continue';
        case 403:
            return 'You are not enrolled in this course';
        case 404:
            return 'Test not found';
        case 400:
            if (error?.data?.error?.includes('attempts')) {
                return 'Maximum attempts exceeded';
            }
            return 'Invalid request';
        case 500:
            return 'Server error. Please try again later';
        default:
            return 'An error occurred. Please try again';
    }
};

/**
 * Storage keys for test session
 */
export const TEST_STORAGE_KEYS = {
    CURRENT_ATTEMPT: 'current_test_attempt',
    SAVED_ANSWERS: 'test_saved_answers',
    TIME_TRACKING: 'test_time_tracking',
    MARKED_QUESTIONS: 'test_marked_questions'
};

/**
 * Save test session to localStorage
 * @param {String} attemptId - Attempt ID
 * @param {Object} data - Session data
 */
export const saveTestSession = (attemptId, data) => {
    try {
        const sessionData = {
            attemptId,
            timestamp: Date.now(),
            ...data
        };
        localStorage.setItem(`test_session_${attemptId}`, JSON.stringify(sessionData));
    } catch (error) {
        console.error('Failed to save test session:', error);
    }
};

/**
 * Load test session from localStorage
 * @param {String} attemptId - Attempt ID
 * @returns {Object|null} Session data
 */
export const loadTestSession = (attemptId) => {
    try {
        const data = localStorage.getItem(`test_session_${attemptId}`);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Failed to load test session:', error);
        return null;
    }
};

/**
 * Clear test session from localStorage
 * @param {String} attemptId - Attempt ID
 */
export const clearTestSession = (attemptId) => {
    try {
        localStorage.removeItem(`test_session_${attemptId}`);
        localStorage.removeItem(TEST_STORAGE_KEYS.CURRENT_ATTEMPT);
        localStorage.removeItem(TEST_STORAGE_KEYS.SAVED_ANSWERS);
        localStorage.removeItem(TEST_STORAGE_KEYS.TIME_TRACKING);
        localStorage.removeItem(TEST_STORAGE_KEYS.MARKED_QUESTIONS);
    } catch (error) {
        console.error('Failed to clear test session:', error);
    }
};

export default {
    getDeviceInfo,
    formatAnswer,
    formatAnswersForSubmission,
    calculateTestStats,
    canSubmitTest,
    formatTime,
    calculatePercentage,
    getQuestionStatus,
    trackTestActivity,
    parseTestError,
    saveTestSession,
    loadTestSession,
    clearTestSession,
    TEST_STORAGE_KEYS
};