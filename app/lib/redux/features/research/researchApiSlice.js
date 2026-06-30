// app/lib/redux/features/research/researchApiSlice.js
import { apiSlice } from '../api/apiSlice'; // Import the main/empty apiSlice

export const researchApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Endpoint to get all published research papers (for PLP)
    getPublishedResearchPapers: builder.query({
      query: ({ page = 1, limit = 6, category = '', search = '' } = {}) => { // Changed category default to empty string
        let queryString = `research?page=${page}&limit=${limit}`;
        // If category is 'all' or empty, don't add category param, backend should return all
        if (category && category.toLowerCase() !== 'all') {
          queryString += `&category=${encodeURIComponent(category)}`;
        }
        if (search) {
          queryString += `&search=${encodeURIComponent(search)}`;
        }
        return queryString;
      },
      providesTags: (result, error, arg) =>
        result && result.papers
          ? [
              ...result.papers.map(({ slug }) => ({ type: 'ResearchPaper', id: slug })),
              { type: 'ResearchPaper', id: 'LIST' },
              { type: 'ResearchPaper', id: `LIST-${JSON.stringify(arg)}`},
            ]
          : [{ type: 'ResearchPaper', id: 'LIST' }],
    }),

    // Endpoint to get a single published research paper by slug
    getPublishedResearchPaperBySlug: builder.query({
      query: (slug) => `research/${slug}`,
      providesTags: (result, error, slug) => [{ type: 'ResearchPaper', id: slug }],
    }),

    // Endpoint to get related research papers
    getRelatedResearchPapers: builder.query({
      query: ({ slug, limit = 3 }) => `research/${slug}/related?limit=${limit}`,
      providesTags: (result, error, arg) =>
        result
          ? [
              ...result.map(({ slug: relatedSlug }) => ({ type: 'ResearchPaper', id: relatedSlug })),
              { type: 'ResearchPaper', id: `RELATED-${arg.slug}` },
            ]
          : [],
    }),

    // --- New Endpoint for Trending Categories ---
    getTrendingResearchCategories: builder.query({
      query: (limit = 15) => `research/categories/trending?limit=${limit}`,
      // Assuming the backend returns an array of category objects:
      // [{ name: 'AI & ML', slug: 'ai-ml', icon: 'PiLightbulbFilament', paperCount: 10 }, ...]
      providesTags: [{ type: 'ResearchCategory', id: 'TRENDING_LIST' }],
    }),


    // --- Superadmin Research Endpoints ---
    adminGetAllResearchPapers: builder.query({
      query: ({ page = 1, limit = 10, status = 'all', category = 'all', search = '' } = {}) => {
        let queryString = `superadmin/research?page=${page}&limit=${limit}`;
        if (status && status !== 'all') queryString += `&status=${encodeURIComponent(status)}`;
        if (category && category !== 'all') queryString += `&category=${encodeURIComponent(category)}`;
        if (search) queryString += `&search=${encodeURIComponent(search)}`;
        return queryString;
      },
      providesTags: (result, error, arg) =>
        result && result.papers
          ? [
              ...result.papers.map(({ _id }) => ({ type: 'AdminResearchPaper', id: _id })),
              { type: 'AdminResearchPaper', id: 'LIST' },
              { type: 'AdminResearchPaper', id: `LIST-${JSON.stringify(arg)}`},
            ]
          : [{ type: 'AdminResearchPaper', id: 'LIST' }],
    }),

    adminGetResearchPaperById: builder.query({
      query: (identifier) => `superadmin/research/${identifier}`,
      providesTags: (result, error, identifier) => [{ type: 'AdminResearchPaper', id: result?._id || identifier }],
    }),

    adminCreateResearchPaper: builder.mutation({
      query: (newPaperData) => ({
        url: 'superadmin/research',
        method: 'POST',
        body: newPaperData,
      }),
      invalidatesTags: [{ type: 'AdminResearchPaper', id: 'LIST' }, { type: 'ResearchCategory', id: 'TRENDING_LIST' }], // Invalidate trending if new paper affects counts
    }),

    adminUpdateResearchPaper: builder.mutation({
      query: ({ id, ...updatedData }) => ({
        url: `superadmin/research/${id}`,
        method: 'PUT',
        body: updatedData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'AdminResearchPaper', id },
        { type: 'AdminResearchPaper', id: 'LIST' },
        { type: 'ResearchPaper', id: result?.paper?.slug },
        { type: 'ResearchPaper', id: 'LIST' },
        { type: 'ResearchCategory', id: 'TRENDING_LIST' }, // Invalidate trending
      ],
    }),

    adminDeleteResearchPaper: builder.mutation({
      query: (id) => ({
        url: `superadmin/research/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'AdminResearchPaper', id },
        { type: 'AdminResearchPaper', id: 'LIST' },
        { type: 'ResearchPaper', id: 'LIST' },
        { type: 'ResearchCategory', id: 'TRENDING_LIST' }, // Invalidate trending
      ],
    }),

  }),
  overrideExisting: false,
});

// Export hooks for usage in UI components
export const {
  useGetPublishedResearchPapersQuery,
  useGetPublishedResearchPaperBySlugQuery,
  useGetRelatedResearchPapersQuery,
  useGetTrendingResearchCategoriesQuery, // <<< EXPORT NEW HOOK
  // Admin hooks
  useAdminGetAllResearchPapersQuery,
  useAdminGetResearchPaperByIdQuery,
  useAdminCreateResearchPaperMutation,
  useAdminUpdateResearchPaperMutation,
  useAdminDeleteResearchPaperMutation,
} = researchApiSlice;
