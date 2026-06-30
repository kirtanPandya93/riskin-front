// app/lib/redux/features/admin/adminResearchCategoryApiSlice.js
import { apiSlice } from '../api/apiSlice'; // Adjust path to your main apiSlice

export const adminResearchCategoryApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        adminGetAllResearchCategories: builder.query({
            query: ({ page = 1, limit = 100, search = '' } = {}) => { // Default limit high to get all for dropdown
                let queryString = `superadmin/research-categories?page=${page}&limit=${limit}`;
                if (search) queryString += `&search=${encodeURIComponent(search)}`;
                return queryString;
            },
            // Provides a list tag. When a category is created, updated, or deleted, this list is invalidated.
            providesTags: (result) =>
                result && result.categories
                    ? [
                        ...result.categories.map(({ _id }) => ({ type: 'AdminResearchCategory', id: _id })),
                        { type: 'AdminResearchCategory', id: 'LIST' },
                      ]
                    : [{ type: 'AdminResearchCategory', id: 'LIST' }],
            transformResponse: (response) => {
                // Assuming backend returns { categories: [], totalPages, ... }
                // We might just want the array of categories for a dropdown/chip input
                return response.categories || [];
            }
        }),
        adminGetResearchCategoryById: builder.query({
            query: (id) => `superadmin/research-categories/${id}`,
            providesTags: (result, error, id) => [{ type: 'AdminResearchCategory', id }],
        }),
        adminCreateResearchCategory: builder.mutation({
            query: (newCategoryData) => ({
                url: 'superadmin/research-categories',
                method: 'POST',
                body: newCategoryData,
            }),
            invalidatesTags: [{ type: 'AdminResearchCategory', id: 'LIST' }],
        }),
        adminUpdateResearchCategory: builder.mutation({
            query: ({ id, ...updatedData }) => ({
                url: `superadmin/research-categories/${id}`,
                method: 'PUT',
                body: updatedData,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'AdminResearchCategory', id },
                { type: 'AdminResearchCategory', id: 'LIST' }
            ],
        }),
        adminDeleteResearchCategory: builder.mutation({
            query: (id) => ({
                url: `superadmin/research-categories/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'AdminResearchCategory', id: 'LIST' }],
        }),
    }),
});

export const {
    useAdminGetAllResearchCategoriesQuery,
    useAdminGetResearchCategoryByIdQuery,
    useAdminCreateResearchCategoryMutation,
    useAdminUpdateResearchCategoryMutation,
    useAdminDeleteResearchCategoryMutation,
} = adminResearchCategoryApiSlice;
