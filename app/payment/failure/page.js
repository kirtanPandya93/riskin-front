// app/payment/failure/page.js
'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';

// Create a loading component
const LoadingState = () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="max-w-md w-full">
            <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="text-center">
                    <div className="animate-pulse">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 rounded-full mb-4"></div>
                        <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-64 mx-auto"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// Move the main component to a separate file or define it here
const PaymentFailureContent = dynamic(
    () => import('@/components/custom/payment/failure/PaymentFailureContent'),
    {
        ssr: false,
        loading: () => <LoadingState />
    }
);

// Main page component
export default function PaymentFailurePage() {
    return (
        <Suspense fallback={<LoadingState />}>
            <PaymentFailureContent />
        </Suspense>
    );
}