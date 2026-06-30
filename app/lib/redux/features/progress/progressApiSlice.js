// app/lib/redux/features/progress/progressApiSlice.js
import { apiSlice } from '../api/apiSlice';

const progressApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Get Test Series Progress Overview
        getTestSeriesProgress: builder.query({
            query: (testSeriesId) => ({
                url: `/progress/test-series/${testSeriesId}`,
                method: 'GET'
            }),
            providesTags: (result, error, testSeriesId) => [
                { type: 'Progress', id: testSeriesId }
            ]
        }),

        // Get Test Attempt Analysis
        getTestAttemptAnalysis: builder.query({
            query: (attemptId) => ({
                url: `/progress/test-attempt/${attemptId}`,
                method: 'GET'
            }),
            providesTags: (result, error, attemptId) => [
                { type: 'TestAttempt', id: attemptId }
            ]
        }),

        // Get Comparative Analysis
        getComparativeAnalysis: builder.query({
            query: (testSeriesId) => ({
                url: `/progress/test-series/${testSeriesId}/comparative`,
                method: 'GET'
            }),
            providesTags: (result, error, testSeriesId) => [
                { type: 'Comparative', id: testSeriesId }
            ]
        }),

        // Get Progress Timeline
        getProgressTimeline: builder.query({
            query: (testSeriesId) => ({
                url: `/progress/test-series/${testSeriesId}/timeline`,
                method: 'GET'
            }),
            providesTags: (result, error, testSeriesId) => [
                { type: 'Timeline', id: testSeriesId }
            ]
        }),

        // Get Study Recommendations
        getStudyRecommendations: builder.query({
            query: (testSeriesId) => ({
                url: `/progress/test-series/${testSeriesId}/recommendations`,
                method: 'GET'
            }),
            providesTags: (result, error, testSeriesId) => [
                { type: 'Recommendations', id: testSeriesId }
            ]
        })
    })
});

export const {
    useGetTestSeriesProgressQuery,
    useGetTestAttemptAnalysisQuery,
    useGetComparativeAnalysisQuery,
    useGetProgressTimelineQuery,
    useGetStudyRecommendationsQuery
} = progressApiSlice;

export default progressApiSlice;