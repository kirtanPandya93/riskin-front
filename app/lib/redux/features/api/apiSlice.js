import { getFromLocalStorage } from '@/utils/localStorageUtils'; // Adjust path if necessary
import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react';

export const baseUrl = process.env.NEXT_PUBLIC_APP_NODE_ENV === "DEVELOPMENT"
  ? process.env.NEXT_PUBLIC_APP_URL
  : process.env.NEXT_PUBLIC_API_BASE_URL;

// Create base query with retry logic
const baseQuery = fetchBaseQuery({
  baseUrl: baseUrl,
  prepareHeaders: (headers, { getState, endpoint }) => {
    const token = getFromLocalStorage('authToken');
    const superAdminToken = getFromLocalStorage('superAdminToken');

    let activeToken = null;

    if (superAdminToken) {
      activeToken = superAdminToken;
      // console.log(`Using SuperAdmin Token for endpoint: ${endpoint}`);
    } else if (token) {
      activeToken = token;
      // console.log(`Using general authToken for endpoint: ${endpoint}`);
    }

    if (activeToken) {
      headers.set('authorization', `Bearer ${activeToken}`);
    }

    return headers;
  },
  // Add timeout
  timeout: 30000, // 30 seconds
});

// Add retry logic with exponential backoff
const baseQueryWithRetry = retry(
  async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);

    // Don't retry on 4xx errors (client errors like 401, 404)
    if (result.error?.status >= 400 && result.error?.status < 500) {
      retry.fail(result.error);
    }

    return result;
  },
  {
    maxRetries: 2, // Retry up to 2 times (3 attempts total)
  }
);

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithRetry,
  // Add refetch configurations for better reliability
  refetchOnMountOrArgChange: 30, // Cache results for 30 seconds
  refetchOnFocus: true, // Refetch when window regains focus
  refetchOnReconnect: true, // Refetch when network reconnects
  keepUnusedDataFor: 60, // Keep unused data for 60 seconds
  tagTypes: [
    'Course',
    'User',
    'Wishlist',
    'Job',
    'Review',
    'Product',
    'TeamMember',
    'Podcast',
    'Profile',

    'CourseContactData',
    'CourseInquiry',    // Public form submissions
    'CorporateInquiry', // Corporate solutions form submissions
    'GuestMentor',
    'ResearchPaper',        // For public research papers
    'AdminResearchPaper',   // For research papers in admin panel
    'AdminUser',            // For user management in admin panel
    'AdminFormSubmission',
    'AdminResearchCategory',
    'ResearchCategory',
    'TestSeries',
    'EnrolledTestSeries',
    'TestSeriesDetail',
    'TestSeriesProgress',
    'TestAttempts',
    'Test',
    'TestSession',
    'Permission',
    'Role',
    'UserPermission',
    'CurrentUserPermissions',
    'TestSeriesStats'
  ],
  endpoints: (builder) => ({
  }),
});
