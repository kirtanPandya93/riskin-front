import { apiSlice } from '../api/apiSlice'; 

export const adminFormApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        adminGetAllFormSubmissions: builder.query({
            query: ({ page = 1, limit = 9, search = '', formName = 'all', status = 'all' } = {}) => {
                let queryString = `superadmin/forms?page=${page}&limit=${limit}`;
                if (search) queryString += `&search=${encodeURIComponent(search)}`;
                if (formName && formName !== 'all') queryString += `&formName=${encodeURIComponent(formName)}`;
                if (status && status !== 'all') queryString += `&status=${encodeURIComponent(status)}`;
                return queryString;
            },
            providesTags: (result) =>
                result && result.submissions
                    ? [
                        ...result.submissions.map(({ id }) => ({ type: 'AdminFormSubmission', id })),
                        { type: 'AdminFormSubmission', id: 'LIST' },
                      ]
                    : [{ type: 'AdminFormSubmission', id: 'LIST' }],
        }),
        adminGetSingleFormSubmission: builder.query({ 
            query: (submissionId) => `superadmin/forms/${submissionId}`,
            providesTags: (result, error, id) => [{ type: 'AdminFormSubmission', id }],
        }),
        adminUpdateFormSubmissionStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `superadmin/forms/${id}/status`,
                method: 'PUT',
                body: { status },
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'AdminFormSubmission', id },
                { type: 'AdminFormSubmission', id: 'LIST' }
            ],
        }),
    }),
});

export const {
    useAdminGetAllFormSubmissionsQuery,
    useAdminGetSingleFormSubmissionQuery, // For the view page
    useAdminUpdateFormSubmissionStatusMutation,
} = adminFormApiSlice;