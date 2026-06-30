// app/payment/success/page.js
'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { PiSpinnerGap } from 'react-icons/pi';

// Loading component
const LoadingState = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
            <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
            <p className="text-gray-600">Loading payment details...</p>
        </div>
    </div>
);

// Dynamically import the content component with no SSR
const PaymentSuccessContent = dynamic(
    () => import('@/components/custom/payment/success/PaymentSuccessContent'),
    {
        ssr: false,
        loading: () => <LoadingState />
    }
);

// Main page component
export default function PaymentSuccessPage() {
    return (
        <Suspense fallback={<LoadingState />}>
            <PaymentSuccessContent />
        </Suspense>
    );
}