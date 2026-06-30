// app/payment/failure/PaymentFailureContent.js
'use client';

import React, { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
    PiXCircle, 
    PiArrowLeft,
    PiWarning,
    PiPhone
} from 'react-icons/pi';
import { IoIosRefresh } from 'react-icons/io';

const PaymentFailureContent = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    
    // Get error details from URL params
    const orderId = searchParams.get('orderId');
    const error = searchParams.get('error') || 'Transaction failed';
    const txnid = searchParams.get('txnid');
    
    const [showSupport, setShowSupport] = useState(false);
    
    const commonReasons = [
        'Insufficient funds in your account',
        'Card details entered incorrectly',
        'Transaction timeout',
        'Network connectivity issues',
        'Payment cancelled by user',
        'Card/Bank declined the transaction'
    ];
    
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-lg shadow-lg p-8">
                    {/* Failure Icon */}
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
                            <PiXCircle className="text-red-600" size={48} />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Payment Failed
                        </h1>
                        <p className="text-gray-600">
                            Your transaction could not be completed
                        </p>
                    </div>
                    
                    {/* Error Details */}
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <div className="flex items-start gap-3">
                            <PiWarning className="text-red-600 mt-1" size={20} />
                            <div className="flex-1">
                                <p className="text-red-800 font-medium mb-1">Transaction Failed</p>
                                <p className="text-red-700 text-sm">{error}</p>
                                {txnid && (
                                    <p className="text-red-600 text-xs mt-2">
                                        Reference: {txnid}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* Common Reasons */}
                    <div className="mb-6">
                        <h3 className="font-medium text-gray-900 mb-3">Common reasons for failure:</h3>
                        <ul className="space-y-2">
                            {commonReasons.map((reason, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                    <span className="text-gray-400 mt-1">•</span>
                                    <span>{reason}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    {/* Actions */}
                    <div className="space-y-3">
                        {orderId && (
                            <Link
                                href={`/checkout/test-series/${orderId}`}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                            >
                                <IoIosRefresh size={20} />
                                Try Again
                            </Link>
                        )}
                        
                        <Link
                            href="/test-series"
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                            <PiArrowLeft size={20} />
                            Back to Test Series
                        </Link>
                        
                        <button
                            onClick={() => setShowSupport(!showSupport)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-[#00906D] hover:underline"
                        >
                            <PiPhone size={20} />
                            Contact Support
                        </button>
                    </div>
                    
                    {/* Support Info */}
                    {showSupport && (
                        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-medium text-blue-900 mb-2">Need Help?</h4>
                            <div className="space-y-2 text-sm text-blue-800">
                                <p>Email: ripul.dutt@riskinn.com</p>
                                <p>Phone: +91-885-970-2673</p>
                                <p>Available: Mon-Fri, 9 AM - 6 PM</p>
                            </div>
                            <p className="text-xs text-blue-700 mt-3">
                                Please keep your transaction reference number ready when contacting support
                            </p>
                        </div>
                    )}
                    
                    {/* Tips */}
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">
                            <strong>Tips for successful payment:</strong>
                        </p>
                        <ul className="mt-2 space-y-1 text-sm text-gray-500">
                            <li>• Ensure stable internet connection</li>
                            <li>• Double-check card details</li>
                            <li>• Try a different payment method</li>
                            <li>• Contact your bank if the issue persists</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailureContent;