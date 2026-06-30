// app/api/payment/callback/route.js
// This is a Next.js API route to handle PayU callbacks locally if needed

import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const formData = await request.formData();
        const paymentData = Object.fromEntries(formData);
        
        // Extract payment details
        const {
            mihpayid,
            mode,
            status,
            txnid,
            amount,
            productinfo,
            firstname,
            email,
            phone,
            udf1: orderId,
            udf2: testSeriesId,
            hash
        } = paymentData;
        
        // Forward to backend API
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/success`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams(paymentData)
        });
        
        const result = await backendResponse.json();
        
        if (result.success) {
            // Redirect to success page
            return NextResponse.redirect(
                new URL(`/payment/success?txnid=${txnid}&orderId=${orderId}`, request.url)
            );
        } else {
            // Redirect to failure page
            return NextResponse.redirect(
                new URL(`/payment/failure?orderId=${orderId}&error=${result.message}`, request.url)
            );
        }
    } catch (error) {
        console.error('Payment callback error:', error);
        return NextResponse.redirect(
            new URL('/payment/failure?error=Processing error', request.url)
        );
    }
}

// Handle PayU failure callback
export async function handleFailureCallback(request) {
    try {
        const formData = await request.formData();
        const paymentData = Object.fromEntries(formData);
        
        const {
            txnid,
            udf1: orderId,
            error_Message
        } = paymentData;
        
        // Forward to backend API
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/failure`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams(paymentData)
        });
        
        // Redirect to failure page
        return NextResponse.redirect(
            new URL(`/payment/failure?orderId=${orderId}&txnid=${txnid}&error=${error_Message || 'Transaction failed'}`, request.url)
        );
    } catch (error) {
        console.error('Payment failure callback error:', error);
        return NextResponse.redirect(
            new URL('/payment/failure?error=Processing error', request.url)
        );
    }
}