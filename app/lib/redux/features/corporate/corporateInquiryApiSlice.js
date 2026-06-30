import { apiSlice } from '../api/apiSlice';

export const corporateInquiryApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Submit corporate inquiry (public endpoint)
    submitCorporateInquiry: builder.mutation({
      query: (inquiryData) => ({
        url: '/corporate-inquiry/submit',
        method: 'POST',
        body: {
          ...inquiryData,
          source: inquiryData.source || 'corporate-solutions-page',
          timestamp: new Date().toISOString()
        }
      }),
      invalidatesTags: ['CorporateInquiry'],
      transformResponse: (response) => {
        // Ensure we have a consistent response structure
        return response;
      },
      transformErrorResponse: (response) => {
        // Handle different error formats
        return {
          status: response.status,
          data: response.data
        };
      }
    }),

    // Get all corporate inquiries (admin endpoint)
    getCorporateInquiries: builder.query({
      query: ({ page = 1, limit = 20, status, sortBy = 'createdAt', sortOrder = 'desc' } = {}) => {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
          sortBy,
          sortOrder,
        });
        
        if (status) {
          params.append('status', status);
        }

        return {
          url: `/corporate-inquiry?${params.toString()}`,
          method: 'GET',
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({ type: 'CorporateInquiry', id: _id })),
              { type: 'CorporateInquiry', id: 'LIST' }
            ]
          : [{ type: 'CorporateInquiry', id: 'LIST' }],
    }),

    // Get single corporate inquiry (admin endpoint)
    getCorporateInquiry: builder.query({
      query: (id) => ({
        url: `/corporate-inquiry/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'CorporateInquiry', id }],
    }),

    // Update corporate inquiry status (admin endpoint)
    updateCorporateInquiry: builder.mutation({
      query: ({ id, ...updateData }) => ({
        url: `/corporate-inquiry/${id}`,
        method: 'PUT',
        body: updateData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'CorporateInquiry', id },
        { type: 'CorporateInquiry', id: 'LIST' }
      ],
    }),

    // Delete corporate inquiry (admin endpoint)
    deleteCorporateInquiry: builder.mutation({
      query: (id) => ({
        url: `/corporate-inquiry/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'CorporateInquiry', id },
        { type: 'CorporateInquiry', id: 'LIST' }
      ],
    }),
  }),
});

export const {
  useSubmitCorporateInquiryMutation,
  useGetCorporateInquiriesQuery,
  useGetCorporateInquiryQuery,
  useUpdateCorporateInquiryMutation,
  useDeleteCorporateInquiryMutation,
} = corporateInquiryApiSlice;