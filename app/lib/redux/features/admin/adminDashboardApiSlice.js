import { apiSlice } from '../api/apiSlice'; 
    
export const adminDashboardApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getSuperAdminDashboardStats: builder.query({
            query: () => 'superadmin/dashboard/stats', // Matches the backend route
            // The backend is expected to return an object like:
            // { totalUsers, totalResearchPapers, publishedResearchPapers, newFormSubmissions, ... }
            providesTags: ['DashboardStats'], // Tag for caching
        }),
        // Add other dashboard-related endpoints here if needed in the future
    }),
});

export const {
    useGetSuperAdminDashboardStatsQuery,
} = adminDashboardApiSlice;
