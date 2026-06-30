// app/lib/redux/features/orders/orderApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const orderApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Create order for test series or course
        createOrder: builder.mutation({
            query: (orderData) => ({
                url: '/orders/create',
                method: 'POST',
                body: orderData,
            }),
            invalidatesTags: ['Orders'],
        }),

        // Apply coupon
        applyCoupon: builder.mutation({
            query: (couponData) => ({
                url: '/orders/coupons/apply',
                method: 'POST',
                body: couponData,
            }),
        }),

        // Get order details
        getOrderById: builder.query({
            query: (orderId) => `/orders/${orderId}`,
            providesTags: (result, error, orderId) => [{ type: 'Order', id: orderId }],
        }),

        // Initialize payment
        initializePayment: builder.mutation({
            query: (paymentData) => ({
                url: '/payments/initialize',
                method: 'POST',
                body: paymentData,
            }),
            invalidatesTags: ['Payments'],
        }),

        // Verify payment status
        verifyPaymentStatus: builder.query({
            query: (paymentId) => `/payments/${paymentId}/status`,
            providesTags: (result, error, paymentId) => [{ type: 'Payment', id: paymentId }],
        }),

        // Check test series enrollment status
        checkTestSeriesEnrollmentStatus: builder.query({
            query: (testSeriesId) => `enrollment/test-series/${testSeriesId}/enrollment-status`,
            providesTags: (result, error, testSeriesId) => [
                { type: 'EnrollmentStatus', id: testSeriesId }
            ],
        }),

        // Enroll in free test series
        enrollInFreeTestSeries: builder.mutation({
            query: (testSeriesId) => ({
                url: `/enrollment/test-series/${testSeriesId}/enroll`,
                method: 'POST',
            }),
            invalidatesTags: ['EnrolledTestSeries', 'TestSeriesDetail', 'EnrollmentStatus'],
        }),

        // Get user's enrolled test series (updated)
        getUserEnrolledTestSeries: builder.query({
            query: () => '/users/enrolled-test-series',
            providesTags: ['UserEnrolledTestSeries'],
        }),
    }),
});

export const {
    useCreateOrderMutation,
    useApplyCouponMutation,
    useGetOrderByIdQuery,
    useInitializePaymentMutation,
    useVerifyPaymentStatusQuery,
    useCheckTestSeriesEnrollmentStatusQuery,
    useEnrollInFreeTestSeriesMutation,
    useGetUserEnrolledTestSeriesQuery,
} = orderApiSlice;