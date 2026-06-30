// app/lib/redux/features/student/studentTestSeriesApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const studentTestSeriesApiSlice = apiSlice.injectEndpoints({
    overrideExisting: true, // Override duplicate endpoints from testSeriesApiSlice
    endpoints: (builder) => ({
        // Get all test series (student endpoint)
        getStudentTestSeries: builder.query({
            query: ({
                page = 1,
                limit = 12,
                category,
                difficulty,
                priceType,
                search,
                sortBy = 'createdAt',
                sortOrder = 'desc'
            } = {}) => {
                const params = new URLSearchParams({
                    page,
                    limit,
                    sortBy,
                    sortOrder
                });

                if (category) params.append('category', category);
                if (difficulty) params.append('difficulty', difficulty);
                if (priceType) params.append('priceType', priceType);
                if (search) params.append('search', search);

                return `student/test-series?${params.toString()}`;
            },
            providesTags: ['TestSeries']
        }),

        // Get enrolled test series (from enrollments endpoint)
        getEnrolledTestSeries: builder.query({
            query: ({ page = 1, limit = 10 } = {}) => ({
                url: 'student/enrollments',
                params: { page, limit, type: 'test-series' }
            }),
            providesTags: ['EnrolledTestSeries']
        }),

        // Get test series details by ID (student endpoint)
        getTestSeriesDetailsBySlug: builder.query({
            query: (seriesId) => `student/test-series/${seriesId}`,
            providesTags: (result, error, seriesId) => [{ type: 'TestSeriesDetail', id: seriesId }]
        }),

        // Get my progress in a test series
        getMyTestSeriesProgress: builder.query({
            query: (seriesId) => `student/progress/test-series/${seriesId}`,
            providesTags: (result, error, seriesId) => [{ type: 'TestSeriesProgress', id: seriesId }]
        }),


        // Enroll in test series
        enrollInTestSeries: builder.mutation({
            query: (slug) => ({
                url: `test-series/${slug}/enroll`,
                method: 'POST'
            }),
            invalidatesTags: ['EnrolledTestSeries', 'TestSeriesDetail', 'TestSeriesProgress']
        }),

        // Start a test
        startTest: builder.mutation({
            query: (testId) => ({
                url: `tests/${testId}/start`,
                method: 'POST'
            }),
            invalidatesTags: ['TestAttempts', 'TestSeriesProgress']
        }),

        // Get test session (active test)
        getTestSession: builder.query({
            query: ({ testId, attemptId }) => `student/test/${testId}/session/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'TestSession', id: attemptId }]
        }),

        // Save test answer
        saveTestAnswer: builder.mutation({
            query: ({ testId, attemptId, questionId, answer, timeTaken }) => ({
                url: `student/test/${testId}/session/${attemptId}/answer`,
                method: 'POST',
                body: { questionId, answer, timeTaken }
            }),
            // Don't invalidate to avoid refetch during test
            async onQueryStarted({ testId, attemptId, questionId, answer }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                    // Update cache optimistically
                    dispatch(
                        studentTestSeriesApiSlice.util.updateQueryData(
                            'getTestSession',
                            { testId, attemptId },
                            (draft) => {
                                const question = draft.questions?.find(q => q._id === questionId);
                                if (question) {
                                    question.userAnswer = answer;
                                    question.isAnswered = true;
                                }
                            }
                        )
                    );
                } catch { }
            }
        }),

        // Mark question for review
        markQuestionForReview: builder.mutation({
            query: ({ testId, attemptId, questionId, isMarked }) => ({
                url: `tests/${testId}/session/${attemptId}/mark-review`,
                method: 'POST',
                body: { questionId, isMarked }
            })
        }),

        // Submit test
        submitTest: builder.mutation({
            query: ({ testId, attemptId, answers, timeSpent, confirmSubmit }) => ({
                url: `student/test/session/${attemptId}/submit`,
                method: 'POST',
                body: { attemptId, answers, timeSpent, confirmSubmit }
            }),
            invalidatesTags: ['TestAttempts', 'TestSeriesProgress', 'TestSession']
        }),

        // Get test result
        getTestResult: builder.query({
            query: ({ testId, attemptId }) => `student/test/${testId}/results/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'TestResult', id: attemptId }]
        }),

        // Get test review (with solutions)
        getTestReview: builder.query({
            query: ({ testId, attemptId }) => `tests/${testId}/review/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'TestReview', id: attemptId }]
        }),

        // Remove pause and resume endpoints as they don't exist in the API
        // The session management is handled differently

        // Get test series leaderboard
        // getTestSeriesLeaderboard: builder.query({
        //     query: ({ seriesId, page = 1, limit = 50 }) => ({
        //         url: `student/test-series/${seriesId}/leaderboard`,
        //         params: { page, limit }
        //     }),
        //     providesTags: ['Leaderboard']
        // }),

        // Get overall student progress
        getStudentOverallProgress: builder.query({
            query: () => 'student/progress',
            providesTags: ['StudentProgress']
        }),

        // Get student stats
        getStudentStats: builder.query({
            query: () => 'student/stats',
            providesTags: ['StudentStats']
        }),
        getTestAnalytics: builder.query({
            query: ({ testId, attemptId }) => `student/test/${testId}/analytics/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'TestAnalytics', id: attemptId }]
        }),

        // Get test comparison with other students
        getTestComparison: builder.query({
            query: ({ testId, attemptId }) => `student/test/${testId}/comparison/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'TestComparison', id: attemptId }]
        }),

        // Get personalized recommendations
        getTestRecommendations: builder.query({
            query: ({ testId, attemptId, testSeriesId }) => `student/test/${testSeriesId}/${testId}/recommendations/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'TestRecommendations', id: attemptId }]
        }),

        // Enhanced test review with solutions
        getTestReviewWithSolutions: builder.query({
            query: ({ testId, attemptId }) => `student/test/${testId}/review/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'TestReview', id: attemptId }]
        }),

        // Download test report as PDF
        downloadTestReport: builder.mutation({
            query: ({ testId, attemptId }) => ({
                url: `student/test/${testId}/report/${attemptId}`,
                method: 'GET',
                responseHandler: (response) => response.blob(),
            }),
        }),

        // Bookmark question for later review
        bookmarkQuestion: builder.mutation({
            query: ({ questionId, attemptId }) => ({
                url: `student/test/bookmark`,
                method: 'POST',
                body: { questionId, attemptId }
            }),
            invalidatesTags: ['TestReview']
        }),

        // Get certificate if eligible
        getTestCertificate: builder.query({
            query: ({ testId, attemptId }) => `student/test/${testId}/certificate/${attemptId}`,
            providesTags: (result, error, { attemptId }) => [{ type: 'Certificate', id: attemptId }]
        }),
        // Get test series leaderboard
        getTestSeriesLeaderboard: builder.query({
            query: ({ seriesId, page = 1, limit = 50 }) => ({
                url: `student/test-series/${seriesId}/leaderboard`,
                params: { page, limit }
            }),
            providesTags: ['Leaderboard']
        }),
        
        // Get my attempts for a test series
        getMyTestSeriesAttemptsNew: builder.query({
            query: ({ testSeriesId, page = 1, limit = 10 }) => ({
                url: `student/test-series/${testSeriesId}/attempts`,
                params: { page, limit }
            }),
            providesTags: (result, error, { testSeriesId }) => [
                { type: 'TestSeriesAttempts', id: testSeriesId }
            ]
        }),
    })
});

export const {
    useGetStudentTestSeriesQuery,
    useGetMyTestSeriesAttemptsNewQuery,
    useGetEnrolledTestSeriesQuery,
    useGetTestSeriesDetailsBySlugQuery,
    useGetMyTestSeriesProgressQuery,
    useEnrollInTestSeriesMutation,
    useStartTestMutation,
    useGetTestSessionQuery,
    useSaveTestAnswerMutation,
    useMarkQuestionForReviewMutation,
    useSubmitTestMutation,
    useGetTestResultQuery,
    useGetTestReviewQuery,
    useGetTestSeriesLeaderboardQuery,
    useGetStudentOverallProgressQuery,
    useGetStudentStatsQuery,
    useGetTestAnalyticsQuery,
    useGetTestComparisonQuery,
    useGetTestRecommendationsQuery,
    useGetTestReviewWithSolutionsQuery,
    useDownloadTestReportMutation,
    useBookmarkQuestionMutation,
    useGetTestCertificateQuery,
} = studentTestSeriesApiSlice;