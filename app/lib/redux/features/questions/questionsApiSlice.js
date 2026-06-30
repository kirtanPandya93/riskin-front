// app/lib/redux/features/questions/questionsApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const questionsApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // ============= QUESTION MANAGEMENT (ADMIN) =============
        // Get questions with filters
        getQuestions: builder.query({
            query: ({ 
                page = 1, 
                limit = 20, 
                subject, 
                topic, 
                difficulty, 
                questionType, 
                status = 'Approved', 
                search, 
                sortBy = 'createdAt', 
                sortOrder = 'desc' 
            } = {}) => {
                const params = new URLSearchParams({
                    page,
                    limit,
                    status,
                    sortBy,
                    sortOrder
                });
                
                if (subject) params.append('subject', subject);
                if (topic) params.append('topic', topic);
                if (difficulty) params.append('difficulty', difficulty);
                if (questionType) params.append('questionType', questionType);
                if (search) params.append('search', search);
                
                return `questions?${params.toString()}`;
            },
            providesTags: (result) =>
                result
                    ? [
                        ...result.questions.map(({ _id }) => ({ type: 'Question', id: _id })),
                        { type: 'Question', id: 'LIST' },
                    ]
                    : [{ type: 'Question', id: 'LIST' }],
        }),

        // Get question by ID
        getQuestionById: builder.query({
            query: (id) => `questions/${id}`,
            providesTags: (result, error, id) => [{ type: 'Question', id }],
        }),

        // Create question
        createQuestion: builder.mutation({
            query: (questionData) => ({
                url: 'questions',
                method: 'POST',
                body: questionData,
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Update question
        updateQuestion: builder.mutation({
            query: ({ id, ...questionData }) => ({
                url: `questions/${id}`,
                method: 'PUT',
                body: questionData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Question', id },
                { type: 'Question', id: 'LIST' },
            ],
        }),

        // Delete question
        deleteQuestion: builder.mutation({
            query: (id) => ({
                url: `questions/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Bulk import questions
        bulkImportQuestions: builder.mutation({
            query: (questions) => ({
                url: 'questions/bulk',
                method: 'POST',
                body: { questions },
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Import questions from CSV
        importQuestionsFromCSV: builder.mutation({
            query: (formData) => ({
                url: 'questions/import-csv',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Update question status
        updateQuestionStatus: builder.mutation({
            query: ({ id, status, reviewNotes }) => ({
                url: `questions/${id}/status`,
                method: 'PATCH',
                body: { status, reviewNotes },
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Question', id },
                { type: 'Question', id: 'LIST' },
            ],
        }),

        // Get question statistics
        getQuestionStatistics: builder.query({
            query: (id) => `questions/${id}/statistics`,
            providesTags: (result, error, id) => [{ type: 'QuestionStats', id }],
        }),

        // Clone question
        cloneQuestion: builder.mutation({
            query: (id) => ({
                url: `questions/${id}/clone`,
                method: 'POST',
            }),
            invalidatesTags: [{ type: 'Question', id: 'LIST' }],
        }),

        // Export questions
        exportQuestions: builder.mutation({
            query: ({ questionIds, format, filters }) => ({
                url: 'questions/export',
                method: 'POST',
                body: { questionIds, format, filters },
            }),
        }),

        // ============= TEST/QUIZ MANAGEMENT =============
        // Get test details
        getTestDetails: builder.query({
            query: (id) => `tests/${id}`,
            providesTags: (result, error, id) => [{ type: 'Test', id }],
        }),

        // Create test
        createTest: builder.mutation({
            query: (testData) => ({
                url: 'tests',
                method: 'POST',
                body: testData,
            }),
            invalidatesTags: [{ type: 'Test', id: 'LIST' }],
        }),

        // Update test
        updateTest: builder.mutation({
            query: ({ id, ...testData }) => ({
                url: `tests/${id}`,
                method: 'PUT',
                body: testData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Test', id },
                { type: 'Test', id: 'LIST' },
            ],
        }),

        // Get test statistics
        getTestStatistics: builder.query({
            query: (id) => `tests/${id}/statistics`,
            providesTags: (result, error, id) => [{ type: 'TestStats', id }],
        }),

        // ============= STUDENT TEST ENDPOINTS =============
        // Start test
        studentStartTest: builder.mutation({
            query: ({ quizId, testSeriesId }) => ({
                url: `student/test/${quizId}/start`,
                method: 'POST',
                body: testSeriesId ? { testSeriesId } : {},
            }),
            invalidatesTags: ['TestAttempts'],
        }),

        // Get test session
        studentGetTestSession: builder.query({
            query: (attemptId) => `student/test/session/${attemptId}`,
            providesTags: (result, error, attemptId) => [{ type: 'TestSession', id: attemptId }],
        }),

        // Save test answer
        studentSaveTestAnswer: builder.mutation({
            query: ({ attemptId, questionId, answer, timeTaken, flagged }) => ({
                url: `student/test/session/${attemptId}/answer`,
                method: 'POST',
                body: { questionId, answer, timeTaken, flagged },
            }),
            invalidatesTags: (result, error, { attemptId }) => [
                { type: 'TestSession', id: attemptId },
            ],
        }),

        // Submit test
        studentSubmitTest: builder.mutation({
            query: ({ attemptId, confirmSubmit }) => ({
                url: `student/test/session/${attemptId}/submit`,
                method: 'POST',
                body: { confirmSubmit },
            }),
            invalidatesTags: ['TestAttempts', 'TestSeriesProgress'],
        }),

        // Get test results
        studentGetTestResults: builder.query({
            query: (attemptId) => `student/test/results/${attemptId}`,
            providesTags: (result, error, attemptId) => [{ type: 'TestResults', id: attemptId }],
        }),

        // Get test review
        studentGetTestReview: builder.query({
            query: (attemptId) => `student/test/review/${attemptId}`,
            providesTags: (result, error, attemptId) => [{ type: 'TestReview', id: attemptId }],
        }),

        // Get test attempts history
        getTestAttemptsHistory: builder.query({
            query: ({ testId, status, fromDate, toDate, page = 1, limit = 10, sortBy = 'submittedAt', sortOrder = 'desc' }) => {
                const params = new URLSearchParams({
                    page,
                    limit,
                    sortBy,
                    sortOrder
                });
                
                if (testId) params.append('testId', testId);
                if (status) params.append('status', status);
                if (fromDate) params.append('fromDate', fromDate);
                if (toDate) params.append('toDate', toDate);
                
                return `users/me/test-attempts?${params.toString()}`;
            },
            providesTags: ['TestAttempts'],
        }),
    }),
});

export const {
    // Question management hooks
    useGetQuestionsQuery,
    useGetQuestionByIdQuery,
    useCreateQuestionMutation,
    useUpdateQuestionMutation,
    useDeleteQuestionMutation,
    useBulkImportQuestionsMutation,
    useImportQuestionsFromCSVMutation,
    useUpdateQuestionStatusMutation,
    useGetQuestionStatisticsQuery,
    useCloneQuestionMutation,
    useExportQuestionsMutation,
    
    // Test management hooks
    useGetTestDetailsQuery,
    useCreateTestMutation,
    useUpdateTestMutation,
    useGetTestStatisticsQuery,
    
    // Student test hooks
    useStudentStartTestMutation,
    useStudentGetTestSessionQuery,
    useStudentSaveTestAnswerMutation,
    useStudentSubmitTestMutation,
    useStudentGetTestResultsQuery,
    useStudentGetTestReviewQuery,
    useGetTestAttemptsHistoryQuery,
} = questionsApiSlice;