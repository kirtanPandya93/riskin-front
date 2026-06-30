// app/lib/redux/features/test-series/testSeriesApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const testSeriesApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // ============= PUBLIC ENDPOINTS =============
        // Get all test series (public)
        getTestSeries: builder.query({
            query: ({ 
                page = 1, 
                limit = 10, 
                category, 
                difficulty, 
                priceType, 
                search, 
                sortBy = 'createdAt', 
                sortOrder = 'desc', 
                targetExam, 
                status = 'Active' 
            } = {}) => {
                const params = new URLSearchParams({
                    page,
                    limit,
                    sortBy,
                    sortOrder,
                    status
                });
                
                if (category) params.append('category', category);
                if (difficulty) params.append('difficulty', difficulty);
                if (priceType) params.append('priceType', priceType);
                if (search) params.append('search', search);
                if (targetExam) params.append('targetExam', targetExam);
                
                return `test-series?${params.toString()}`;
            },
            providesTags: (result) =>
                result
                    ? [
                        ...result.testSeries.map(({ _id }) => ({ type: 'TestSeries', id: _id })),
                        { type: 'TestSeries', id: 'LIST' },
                    ]
                    : [{ type: 'TestSeries', id: 'LIST' }],
        }),

        // Get test series by slug (public)
        getTestSeriesBySlug: builder.query({
            query: (slug) => `test-series/${slug}`,
            providesTags: (result, error, slug) => [{ type: 'TestSeries', id: slug }],
        }),

        // Get test series by ID (admin)
        getTestSeriesById: builder.query({
            query: (id) => `test-series/${id}`,
            providesTags: (result, error, id) => [{ type: 'TestSeries', id }],
            transformResponse: (response) => {
                // Transform the response to match frontend expectations
                if (response?.testSeries) {
                    const testSeries = response.testSeries;
                    // Ensure tests array exists
                    if (!testSeries.tests) {
                        testSeries.tests = [];
                    }
                    // Transform pricing structure if needed
                    if (testSeries.pricing) {
                        testSeries.isFree = testSeries.pricing.isFree || false;
                        testSeries.price = testSeries.pricing.price || 0;
                        testSeries.discountedPrice = testSeries.pricing.discountedPrice || 0;
                    }
                }
                return response;
            },
        }),

        // ============= ADMIN ENDPOINTS =============
        // Create test series (Admin)
        createTestSeries: builder.mutation({
            query: (testSeriesData) => {
                // Transform data to match backend expectations
                const transformedData = {
                    title: testSeriesData.title,
                    description: testSeriesData.description,
                    category: testSeriesData.category,
                    subcategory: testSeriesData.subcategory,
                    thumbnail: testSeriesData.thumbnail,
                    difficulty: testSeriesData.difficulty,
                    targetExam: testSeriesData.targetExam,
                    features: testSeriesData.features,
                    metaTitle: testSeriesData.metaTitle,
                    metaDescription: testSeriesData.metaDescription,
                    metaKeywords: testSeriesData.metaKeywords,
                    slug: testSeriesData.slug,
                    tests: testSeriesData?.tests,
                    
                    // Transform pricing
                    pricing: testSeriesData.pricing,
                    
                    // Transform access
                    access: testSeriesData.access,
                    
                    // Transform settings
                    settings: testSeriesData.settings,
                    
                    // Status and enrollment
                    status: testSeriesData.status,
                    enrollmentStartDate: testSeriesData.enrollmentStartDate,
                    enrollmentEndDate: testSeriesData.enrollmentEndDate,
                    enrollmentLimit: testSeriesData.enrollmentLimit,
                    
                    // Tests will be added separately
                };
                
                return {
                    url: 'test-series',
                    method: 'POST',
                    body: transformedData,
                };
            },
            invalidatesTags: [{ type: 'TestSeries', id: 'LIST' }, 'TestSeriesStats'],
        }),

        // Update test series (Admin)
        updateTestSeries: builder.mutation({
            query: ({ id, ...testSeriesData }) => ({
                url: `test-series/${id}`,
                method: 'PUT',
                body: testSeriesData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'TestSeries', id },
                { type: 'TestSeries', id: 'LIST' },
            ],
        }),

        // Delete test series (Admin)
        deleteTestSeries: builder.mutation({
            query: (id) => ({
                url: `test-series/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'TestSeries', id: 'LIST' }, 'TestSeriesStats'],
        }),

        // Get tests in a series (Admin)
        getTestsInSeries: builder.query({
            query: (seriesId) => `test-series/${seriesId}/tests`,
            providesTags: (result, error, seriesId) => [
                { type: 'TestSeriesTests', id: seriesId }
            ],
        }),

        // Add test to series (Admin)
        addTestToSeries: builder.mutation({
            query: ({ seriesId, testId, order = 1 }) => ({
                url: `test-series/${seriesId}/tests`,
                method: 'POST',
                body: { testId, order },
            }),
            invalidatesTags: (result, error, { seriesId }) => [
                { type: 'TestSeries', id: seriesId },
                { type: 'TestSeriesTests', id: seriesId },
            ],
        }),

        // Remove test from series (Admin)
        removeTestFromSeries: builder.mutation({
            query: ({ seriesId, testId }) => ({
                url: `test-series/${seriesId}/tests/${testId}`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, { seriesId }) => [
                { type: 'TestSeries', id: seriesId },
                { type: 'TestSeriesTests', id: seriesId },
            ],
        }),

        // Reorder tests in series (Admin)
        reorderTestsInSeries: builder.mutation({
            query: ({ seriesId, testOrder }) => ({
                url: `test-series/${seriesId}/tests/reorder`,
                method: 'PUT',
                body: { testOrder },
            }),
            invalidatesTags: (result, error, { seriesId }) => [
                { type: 'TestSeries', id: seriesId },
                { type: 'TestSeriesTests', id: seriesId },
            ],
        }),

        // Toggle test series status (Admin)
        toggleTestSeriesStatus: builder.mutation({
            query: (id) => ({
                url: `test-series/${id}/publish`,
                method: 'PATCH',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'TestSeries', id },
                { type: 'TestSeries', id: 'LIST' },
            ],
        }),

        // Get test series leaderboard
        getTestSeriesLeaderboard: builder.query({
            query: (slug) => `test-series/${slug}/leaderboard`,
            providesTags: (result, error, slug) => [{ type: 'Leaderboard', id: slug }],
        }),

        // Get my attempts for a test series
        getMyTestSeriesAttempts: builder.query({
            query: (slug) => `test-series/${slug}/my-attempts`,
            providesTags: ['MyAttempts'],
        }),

        // ============= STUDENT ENDPOINTS =============
        // Enroll in test series (Student)
        enrollInTestSeries: builder.mutation({
            query: (slug) => ({
                url: `test-series/${slug}/enroll`,
                method: 'POST',
            }),
            invalidatesTags: ['MyEnrollments', 'TestSeries'],
        }),

        // Get test series analytics (Admin)
        getTestSeriesAnalytics: builder.query({
            query: (id) => `test-series/${id}/analytics`,
            providesTags: (result, error, id) => [{ type: 'TestSeriesAnalytics', id }],
        }),
    }),
});

export const {
    // Public hooks
    useGetTestSeriesQuery,
    useGetTestSeriesBySlugQuery,
    useGetTestSeriesByIdQuery,
    
    // Admin hooks
    useCreateTestSeriesMutation,
    useUpdateTestSeriesMutation,
    useDeleteTestSeriesMutation,
    useAddTestToSeriesMutation,
    useRemoveTestFromSeriesMutation,
    useReorderTestsInSeriesMutation,
    useGetTestsInSeriesQuery,
    useToggleTestSeriesStatusMutation,
    useGetTestSeriesAnalyticsQuery,
    
    // Student hooks
    useEnrollInTestSeriesMutation,
    useGetTestSeriesLeaderboardQuery,
    useGetMyTestSeriesAttemptsQuery,
} = testSeriesApiSlice;