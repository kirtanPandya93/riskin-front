// app/lib/redux/features/profile/profileApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const profileApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Get complete profile
    getProfile: builder.query({
      query: () => 'users/me/profile',
      providesTags: ['Profile']
    }),

    // Update basic profile
    updateBasicProfile: builder.mutation({
      query: (data) => ({
        url: 'users/me/profile',
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Profile']
    }),

    // Upload avatar
    uploadAvatar: builder.mutation({
      query: (formData) => ({
        url: 'users/me/avatar',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['Profile']
    }),

    // Delete avatar
    deleteAvatar: builder.mutation({
      query: () => ({
        url: 'users/me/avatar',
        method: 'DELETE'
      }),
      invalidatesTags: ['Profile']
    }),

    // Update professional profile
    updateProfessionalProfile: builder.mutation({
      query: (data) => ({
        url: 'users/me/professional-profile',
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Profile']
    }),

    // Update student profile
    updateStudentProfile: builder.mutation({
      query: (data) => ({
        url: 'users/me/student-profile',
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Profile']
    }),

    // Update instructor profile (if needed)
    updateInstructorProfile: builder.mutation({
      query: (data) => ({
        url: 'users/me/instructor-profile',
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Profile']
    }),

    // Get instructor stats
    getInstructorStats: builder.query({
      query: () => 'instructor/my-stats',
      providesTags: ['Profile']
    }),

    // Get learning stats
    getLearningStats: builder.query({
      query: () => 'users/me/learning-stats',
      providesTags: ['Profile']
    }),

    // Get enrolled courses
    getEnrolledCourses: builder.query({
      query: (params = {}) => ({
        url: 'users/me/enrolled-courses',
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status,
          search: params.search,
          sortBy: params.sortBy
        }
      }),
      providesTags: ['EnrolledCourses']
    }),

    // Get wishlist
    getWishlist: builder.query({
      query: (params = {}) => ({
        url: 'users/me/wishlist',
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          category: params.category,
          sortBy: params.sortBy
        }
      }),
      providesTags: ['Wishlist']
    }),

    // Add to wishlist
    addToWishlist: builder.mutation({
      query: (courseId) => ({
        url: 'users/me/wishlist',
        method: 'POST',
        body: { courseId }
      }),
      invalidatesTags: ['Wishlist']
    }),

    // Remove from wishlist
    removeFromWishlist: builder.mutation({
      query: (courseId) => ({
        url: `users/me/wishlist/${courseId}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Wishlist']
    }),

    // Get quiz attempts
    getQuizAttempts: builder.query({
      query: (params = {}) => ({
        url: 'users/me/quiz-attempts',
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          courseId: params.courseId,
          status: params.status,
          timeRange: params.timeRange,
          sortBy: params.sortBy
        }
      }),
      providesTags: ['QuizAttempts']
    }),

    // Get order history
    getOrderHistory: builder.query({
      query: (params = {}) => ({
        url: 'users/me/orders',
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status,
          year: params.year
        }
      }),
      providesTags: ['Orders']
    }),

    // Update preferences
    updatePreferences: builder.mutation({
      query: (data) => ({
        url: 'users/me/preferences',
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Profile']
    }),

    // Update privacy settings
    updatePrivacySettings: builder.mutation({
      query: (data) => ({
        url: 'users/me/privacy-settings',
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Profile']
    }),

    // Change password
    changePassword: builder.mutation({
      query: (data) => ({
        url: 'auth/change-password',
        method: 'POST',
        body: data
      })
    }),

    // Change email
    changeEmail: builder.mutation({
      query: (data) => ({
        url: 'auth/change-email',
        method: 'POST',
        body: data
      })
    }),

    // Toggle subscription auto-renew
    toggleAutoRenew: builder.mutation({
      query: (autoRenew) => ({
        url: 'users/me/subscription/auto-renew',
        method: 'PUT',
        body: { autoRenew }
      }),
      invalidatesTags: ['Profile']
    }),

    // Connect/disconnect Google account
    connectGoogle: builder.mutation({
      query: () => ({
        url: 'auth/connect/google',
        method: 'POST'
      }),
      invalidatesTags: ['Profile']
    }),

    disconnectGoogle: builder.mutation({
      query: () => ({
        url: 'auth/disconnect/google',
        method: 'DELETE'
      }),
      invalidatesTags: ['Profile']
    }),

    // Export user data
    exportUserData: builder.mutation({
      query: () => ({
        url: 'users/me/export-data',
        method: 'POST'
      })
    }),

    // Deactivate account
    deactivateAccount: builder.mutation({
      query: (reason) => ({
        url: 'users/me/deactivate',
        method: 'POST',
        body: { reason }
      })
    }),

    // Delete account
    deleteAccount: builder.mutation({
      query: (data) => ({
        url: 'users/me',
        method: 'DELETE',
        body: data
      })
    }),

    // Get login history
    getLoginHistory: builder.query({
      query: (limit = 10) => ({
        url: 'users/me/login-history',
        params: { limit }
      }),
      providesTags: ['LoginHistory']
    }),

    // Get instructor courses
    getInstructorCourses: builder.query({
      query: (params = {}) => ({
        url: 'instructor/my-courses',
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status,
          search: params.search
        }
      }),
      providesTags: ['InstructorCourses']
    }),

    // Get instructor test series
    getInstructorTestSeries: builder.query({
      query: (params = {}) => ({
        url: 'instructor/my-test-series',
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status,
          search: params.search
        }
      }),
      providesTags: ['InstructorTestSeries']
    }),

    // Get instructor analytics
    getInstructorAnalytics: builder.query({
      query: (params = {}) => ({
        url: 'instructor/analytics',
        params: {
          timeRange: params.timeRange || 'month',
          metric: params.metric
        }
      }),
      providesTags: ['InstructorAnalytics']
    })
  })
});

export const {
  useGetProfileQuery,
  useUpdateBasicProfileMutation,
  useUploadAvatarMutation,
  useDeleteAvatarMutation,
  useUpdateProfessionalProfileMutation,
  useUpdateStudentProfileMutation,
  useUpdateInstructorProfileMutation,
  useGetInstructorStatsQuery,
  useGetLearningStatsQuery,
  useGetEnrolledCoursesQuery,
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useGetQuizAttemptsQuery,
  useGetOrderHistoryQuery,
  useUpdatePreferencesMutation,
  useUpdatePrivacySettingsMutation,
  useChangePasswordMutation,
  useChangeEmailMutation,
  useToggleAutoRenewMutation,
  useConnectGoogleMutation,
  useDisconnectGoogleMutation,
  useExportUserDataMutation,
  useDeactivateAccountMutation,
  useDeleteAccountMutation,
  useGetLoginHistoryQuery,
  useGetInstructorCoursesQuery,
  useGetInstructorTestSeriesQuery,
  useGetInstructorAnalyticsQuery
} = profileApiSlice;