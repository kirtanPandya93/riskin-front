// app/lib/redux/features/student/testSessionSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    // Test info
    testId: null,
    attemptId: null,
    testTitle: '',
    
    // Timer
    startTime: null,
    duration: 0, // in seconds
    timeRemaining: 0, // in seconds
    isPaused: false,
    
    // Questions
    currentQuestionIndex: 0,
    currentSectionIndex: 0,
    questions: [],
    sections: [],
    
    // User progress
    answers: {}, // { questionId: answer }
    markedForReview: [], // array of questionIds
    visitedQuestions: [], // array of questionIds
    
    // Settings
    allowNavigation: true,
    shuffleQuestions: false,
    shuffleOptions: false,
    showQuestionPalette: true,
    
    // Status
    isLoading: false,
    isSaving: false,
    lastSavedAt: null,
    warnings: [],
    tabSwitchCount: 0,
    
    // Submission
    isSubmitting: false,
    hasSubmitted: false,
};

const testSessionSlice = createSlice({
    name: 'testSession',
    initialState,
    reducers: {
        // Initialize test session
        initializeSession: (state, action) => {
            const { test, attemptId, startTime } = action.payload;
            
            state.testId = test._id;
            state.attemptId = attemptId;
            state.testTitle = test.title;
            state.startTime = startTime;
            state.duration = test.duration * 60; // Convert to seconds
            state.timeRemaining = test.duration * 60;
            
            // Initialize sections and questions
            state.sections = test.sections || [];
            state.questions = test.sections?.flatMap(section => 
                section.questions.map(q => ({
                    ...q,
                    sectionId: section._id,
                    sectionName: section.name
                }))
            ) || [];
            
            // Initialize settings
            state.allowNavigation = test.allowQuestionNavigation !== false;
            state.shuffleQuestions = test.shuffleQuestions || false;
            state.shuffleOptions = test.shuffleOptions || false;
            state.showQuestionPalette = test.showQuestionPalette !== false;
            
            // Mark first question as visited
            if (state.questions.length > 0) {
                state.visitedQuestions.push(state.questions[0]._id);
            }
        },
        
        // Update time remaining
        updateTimeRemaining: (state, action) => {
            state.timeRemaining = action.payload;
        },
        
        // Pause/Resume timer
        pauseTimer: (state) => {
            state.isPaused = true;
        },
        
        resumeTimer: (state) => {
            state.isPaused = false;
        },
        
        // Navigate questions
        goToQuestion: (state, action) => {
            const { questionIndex } = action.payload;
            if (questionIndex >= 0 && questionIndex < state.questions.length) {
                state.currentQuestionIndex = questionIndex;
                
                // Mark as visited
                const questionId = state.questions[questionIndex]._id;
                if (!state.visitedQuestions.includes(questionId)) {
                    state.visitedQuestions.push(questionId);
                }
                
                // Update section index
                const question = state.questions[questionIndex];
                const sectionIndex = state.sections.findIndex(s => s._id === question.sectionId);
                if (sectionIndex !== -1) {
                    state.currentSectionIndex = sectionIndex;
                }
            }
        },
        
        goToNextQuestion: (state) => {
            if (state.currentQuestionIndex < state.questions.length - 1) {
                const nextIndex = state.currentQuestionIndex + 1;
                state.currentQuestionIndex = nextIndex;
                
                // Mark as visited
                const questionId = state.questions[nextIndex]._id;
                if (!state.visitedQuestions.includes(questionId)) {
                    state.visitedQuestions.push(questionId);
                }
            }
        },
        
        goToPreviousQuestion: (state) => {
            if (state.currentQuestionIndex > 0) {
                state.currentQuestionIndex -= 1;
            }
        },
        
        // Save answer
        saveAnswer: (state, action) => {
            const { questionId, answer } = action.payload;
            state.answers[questionId] = answer;
            state.lastSavedAt = new Date().toISOString();
        },
        
        // Clear answer
        clearAnswer: (state, action) => {
            const { questionId } = action.payload;
            delete state.answers[questionId];
        },
        
        // Mark for review
        toggleMarkForReview: (state, action) => {
            const { questionId } = action.payload;
            const index = state.markedForReview.indexOf(questionId);
            
            if (index > -1) {
                state.markedForReview.splice(index, 1);
            } else {
                state.markedForReview.push(questionId);
            }
        },
        
        // Add warning (tab switch, etc.)
        addWarning: (state, action) => {
            state.warnings.push({
                type: action.payload.type,
                message: action.payload.message,
                timestamp: new Date().toISOString()
            });
            
            if (action.payload.type === 'TAB_SWITCH') {
                state.tabSwitchCount += 1;
            }
        },
        
        // Update submission status
        setSubmitting: (state, action) => {
            state.isSubmitting = action.payload;
        },
        
        setSubmitted: (state) => {
            state.hasSubmitted = true;
            state.isSubmitting = false;
        },
        
        // Clear session
        clearSession: () => initialState,
        
        // Restore session from saved data
        restoreSession: (state, action) => {
            return { ...state, ...action.payload };
        }
    }
});

export const {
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
    restoreSession
} = testSessionSlice.actions;

export default testSessionSlice.reducer;

// Selectors with safety checks
export const selectCurrentQuestion = (state) => {
    if (!state.testSession) return null;
    const { currentQuestionIndex, questions } = state.testSession;
    return questions?.[currentQuestionIndex] || null;
};

export const selectQuestionStats = (state) => {
    if (!state.testSession) {
        return {
            total: 0,
            answered: 0,
            notAnswered: 0,
            markedForReview: 0,
            notVisited: 0
        };
    }
    
    const { questions = [], answers = {}, markedForReview = [], visitedQuestions = [] } = state.testSession;
    
    const stats = {
        total: questions.length,
        answered: Object.keys(answers).length,
        notAnswered: questions.length - Object.keys(answers).length,
        markedForReview: markedForReview.length,
        notVisited: questions.filter(q => !visitedQuestions.includes(q._id)).length
    };
    
    return stats;
};

export const selectSectionStats = (state) => {
    if (!state.testSession) return [];
    
    const { sections = [], questions = [], answers = {} } = state.testSession;
    
    return sections.map(section => {
        const sectionQuestions = questions.filter(q => q.sectionId === section._id);
        const answeredInSection = sectionQuestions.filter(q => answers[q._id]).length;
        
        return {
            ...section,
            totalQuestions: sectionQuestions.length,
            answered: answeredInSection,
            notAnswered: sectionQuestions.length - answeredInSection
        };
    });
};