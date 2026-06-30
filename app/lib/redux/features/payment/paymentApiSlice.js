// app/lib/redux/features/payment/paymentApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const paymentApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Create payment order
        createPaymentOrder: builder.mutation({
            query: ({ productId, productType, couponCode }) => ({
                url: 'payment/create-order',
                method: 'POST',
                body: {
                    productId,
                    productType,
                    ...(couponCode && { couponCode }),
                },
            }),
            invalidatesTags: ['PaymentOrders'],
        }),

        // Verify payment
        verifyPayment: builder.mutation({
            query: ({ orderId, paymentId, signature }) => ({
                url: 'payment/verify',
                method: 'POST',
                body: { orderId, paymentId, signature },
            }),
            invalidatesTags: ['PaymentHistory', 'UserEnrollments'],
        }),

        // Validate coupon
        validateCoupon: builder.mutation({
            query: ({ couponCode, productId, productType }) => ({
                url: 'payment/coupon/validate',
                method: 'POST',
                body: { couponCode, productId, productType },
            }),
        }),

        // Payment webhook (called by server)
        processPaymentWebhook: builder.mutation({
            query: (webhookData) => ({
                url: 'payment/webhook',
                method: 'POST',
                body: webhookData,
            }),
        }),
    }),
});

export const {
    useCreatePaymentOrderMutation,
    useVerifyPaymentMutation,
    useValidateCouponMutation,
    useProcessPaymentWebhookMutation,
} = paymentApiSlice;