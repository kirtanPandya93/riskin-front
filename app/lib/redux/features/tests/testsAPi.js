// app/lib/redux/features/tests/testsApi.js
import { apiSlice } from '../api/apiSlice';

export const testsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Get all tests
        getTests: builder.query({
            query: (params) => ({
                url: '/tests',
                params
            }),
            providesTags: (result) =>
                result?.tests
                    ? [
                        ...result.tests.map(({ _id }) => ({ type: 'Test', id: _id })),
                        { type: 'Test', id: 'LIST' }
                    ]
                    : [{ type: 'Test', id: 'LIST' }]
        }),

        // Get single test with questions
        getTestById: builder.query({
            query: (id) => `/tests/${id}`,
            providesTags: (result, error, id) => [{ type: 'Test', id }]
        }),

        // Get single test with questions
        getTestByIdAdmin: builder.query({
            query: (id) => `/tests/${id}/admin?mode=edit`,
            providesTags: (result, error, id) => [{ type: 'Test', id }]
        }),

        // Create test
        createTest: builder.mutation({
            query: (testData) => ({
                url: '/tests',
                method: 'POST',
                body: testData
            }),
            invalidatesTags: [
                { type: 'Test', id: 'LIST' },
                { type: 'TestSeries', id: 'LIST' }
            ]
        }),

        // Update test
        updateTest: builder.mutation({
            query: ({ id, ...testData }) => ({
                url: `/tests/${id}`,
                method: 'PUT',
                body: testData
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Test', id },
                { type: 'Test', id: 'LIST' }
            ]
        }),

        // Delete test
        deleteTest: builder.mutation({
            query: (id) => ({
                url: `/tests/${id}`,
                method: 'DELETE'
            }),
            invalidatesTags: [{ type: 'Test', id: 'LIST' }]
        }),

        // Submit test (for students)
        submitTest: builder.mutation({
            query: ({ testId, answers }) => ({
                url: `/tests/${testId}/submit`,
                method: 'POST',
                body: { answers }
            }),
            invalidatesTags: [
                { type: 'TestAttempt', id: 'LIST' },
                { type: 'Test', id: 'LIST' }
            ]
        }),

        // Get test result
        getTestResult: builder.query({
            query: (attemptId) => `/tests/result/${attemptId}`,
            providesTags: (result, error, attemptId) => [
                { type: 'TestAttempt', id: attemptId }
            ]
        }),

        // Toggle test status
        toggleTestStatus: builder.mutation({
            query: (id) => ({
                url: `/tests/${id}/publish`,
                method: 'PATCH'
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'Test', id },
                { type: 'Test', id: 'LIST' }
            ]
        }),

        // Clone test
        cloneTest: builder.mutation({
            query: ({ id, title }) => ({
                url: `/tests/${id}/clone`,
                method: 'POST',
                body: { title }
            }),
            invalidatesTags: [{ type: 'Test', id: 'LIST' }]
        }),
    })
});

export const {
    useGetTestsQuery,
    useGetTestByIdQuery,
    useCreateTestMutation,
    useUpdateTestMutation,
    useDeleteTestMutation,
    useSubmitTestMutation,
    useGetTestResultQuery,
    useToggleTestStatusMutation,
    useCloneTestMutation,
    useGetTestByIdAdminQuery
} = testsApi;