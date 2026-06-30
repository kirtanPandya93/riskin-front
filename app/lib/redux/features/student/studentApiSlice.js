// app/lib/redux/features/student/studentApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const studentApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // ============= ENROLLMENT MANAGEMENT =============
        // Get all enrollments
        getMyEnrollments: builder.query({
            query: ({ status, type, page = 1, limit = 10 }) => {
                const params = new URLSearchParams({ page, limit });
                if (status) params.append('status', status);
                if (type) params.append('type', type);
                
                return `student/enrollments?${params.toString()}`;
            },
            providesTags: ['StudentEnrollments'],
        }),

        // Get enrollment details
        getEnrollmentDetails: builder.query({
            query: (enrollmentId) => `student/enrollments/${enrollmentId}`,
            providesTags: (result, error, enrollmentId) => [
                { type: 'Enrollment', id: enrollmentId }
            ],
        }),

        // Cancel enrollment
        cancelEnrollment: builder.mutation({
            query: (enrollmentId) => ({
                url: `student/enrollments/${enrollmentId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['StudentEnrollments', 'UserEnrollments'],
        }),

        // ============= PROGRESS & ANALYTICS =============
        // Get overall progress
        getMyProgress: builder.query({
            query: () => 'student/progress',
            providesTags: ['StudentProgress'],
        }),

        // Get learning dashboard
        getLearningDashboard: builder.query({
            query: () => 'users/me/dashboard',
            providesTags: ['LearningDashboard'],
        }),

        // Get performance analytics
        getPerformanceAnalytics: builder.query({
            query: ({ period = '30days' }) => 
                `users/me/analytics?period=${period}`,
            providesTags: ['PerformanceAnalytics'],
        }),

        // Get learning stats
        getLearningStats: builder.query({
            query: () => 'student/stats',
            providesTags: ['LearningStats'],
        }),

        // ============= ACHIEVEMENTS & GAMIFICATION =============
        // Get achievements
        getAchievements: builder.query({
            query: () => 'student/achievements',
            providesTags: ['Achievements'],
        }),

        // Update study streak
        updateStudyStreak: builder.mutation({
            query: () => ({
                url: 'student/streak/update',
                method: 'POST',
            }),
            invalidatesTags: ['LearningStats', 'Achievements'],
        }),

        // ============= WISHLIST =============
        // Get wishlist
        getWishlist: builder.query({
            query: () => 'student/wishlist',
            providesTags: ['Wishlist'],
        }),

        // Add to wishlist
        addToWishlist: builder.mutation({
            query: (productId) => ({
                url: `student/wishlist/${productId}`,
                method: 'POST',
            }),
            invalidatesTags: ['Wishlist'],
        }),

        // Remove from wishlist
        removeFromWishlist: builder.mutation({
            query: (productId) => ({
                url: `student/wishlist/${productId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Wishlist'],
        }),

        // ============= USER PROFILE =============
        // Get current user profile
        getCurrentUser: builder.query({
            query: () => 'auth/me',
            providesTags: ['CurrentUser'],
        }),

        // Update user profile
        updateUserProfile: builder.mutation({
            query: (profileData) => ({
                url: 'users/me',
                method: 'PUT',
                body: profileData,
            }),
            invalidatesTags: ['CurrentUser'],
        }),

        // Update user password
        updatePassword: builder.mutation({
            query: ({ currentPassword, newPassword }) => ({
                url: 'users/me/password',
                method: 'PUT',
                body: { currentPassword, newPassword },
            }),
        }),

        // Upload profile picture
        uploadProfilePicture: builder.mutation({
            query: (formData) => ({
                url: 'users/me/avatar',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ['CurrentUser'],
        }),

        // ============= PAYMENT & BILLING =============
        // Get payment history
        getPaymentHistory: builder.query({
            query: ({ page = 1, limit = 10 }) => 
                `payment/history?page=${page}&limit=${limit}`,
            providesTags: ['PaymentHistory'],
        }),

        // Get payment details
        getPaymentDetails: builder.query({
            query: (paymentId) => `payment/history/${paymentId}`,
            providesTags: (result, error, paymentId) => [
                { type: 'Payment', id: paymentId }
            ],
        }),

        // Download invoice
        downloadInvoice: builder.query({
            query: (paymentId) => `payment/invoice/${paymentId}`,
        }),

        // Request refund
        requestRefund: builder.mutation({
            query: ({ paymentId, reason }) => ({
                url: `payment/refund/${paymentId}`,
                method: 'POST',
                body: { reason },
            }),
            invalidatesTags: ['PaymentHistory'],
        }),

        // ============= NOTIFICATIONS & PREFERENCES =============
        // Get notifications
        getNotifications: builder.query({
            query: ({ page = 1, limit = 20, unreadOnly = false }) => {
                const params = new URLSearchParams({ page, limit });
                if (unreadOnly) params.append('unreadOnly', 'true');
                
                return `users/me/notifications?${params.toString()}`;
            },
            providesTags: ['Notifications'],
        }),

        // Mark notification as read
        markNotificationAsRead: builder.mutation({
            query: (notificationId) => ({
                url: `users/me/notifications/${notificationId}/read`,
                method: 'PUT',
            }),
            invalidatesTags: ['Notifications'],
        }),

        // Update notification preferences
        updateNotificationPreferences: builder.mutation({
            query: (preferences) => ({
                url: 'users/me/preferences/notifications',
                method: 'PUT',
                body: preferences,
            }),
            invalidatesTags: ['CurrentUser'],
        }),
    }),
});

export const {
    // Enrollment hooks
    useGetMyEnrollmentsQuery,
    useGetEnrollmentDetailsQuery,
    useCancelEnrollmentMutation,
    
    // Progress & Analytics hooks
    useGetMyProgressQuery,
    useGetLearningDashboardQuery,
    useGetPerformanceAnalyticsQuery,
    useGetLearningStatsQuery,
    
    // Achievements hooks
    useGetAchievementsQuery,
    useUpdateStudyStreakMutation,
    
    // Wishlist hooks
    useGetWishlistQuery,
    useAddToWishlistMutation,
    useRemoveFromWishlistMutation,
    
    // Profile hooks
    useGetCurrentUserQuery,
    useUpdateUserProfileMutation,
    useUpdatePasswordMutation,
    useUploadProfilePictureMutation,
    
    // Payment hooks
    useGetPaymentHistoryQuery,
    useGetPaymentDetailsQuery,
    useDownloadInvoiceQuery,
    useRequestRefundMutation,
    
    // Notification hooks
    useGetNotificationsQuery,
    useMarkNotificationAsReadMutation,
    useUpdateNotificationPreferencesMutation,
} = studentApiSlice;