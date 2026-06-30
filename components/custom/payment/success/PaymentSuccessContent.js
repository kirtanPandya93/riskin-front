// app/payment/success/PaymentSuccessContent.js
'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
    PiCheckCircle, 
    PiSpinnerGap,
    PiArrowRight,
    PiBookOpenText,
    PiDownloadSimple
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useVerifyPaymentStatusQuery } from '@/app/lib/redux/features/orders/orderApiSlice';

const PaymentSuccessContent = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [paymentDetails, setPaymentDetails] = useState(null);
    
    // Get payment details from URL params (sent by PayU)
    const txnid = searchParams.get('txnid');
    const orderId = searchParams.get('orderId');
    
    const { data: paymentStatus, isLoading } = useVerifyPaymentStatusQuery(txnid, {
        skip: !txnid
    });
    
    useEffect(() => {
        if (!txnid) {
            toast.error('Invalid payment reference');
            router.push('/test-series');
        }
    }, [txnid, router]);
    
    useEffect(() => {
        if (paymentStatus) {
            if (paymentStatus.status === 'success') {
                setPaymentDetails(paymentStatus);
            } else {
                toast.error('Payment verification failed');
                router.push('/payment/failure');
            }
        }
    }, [paymentStatus, router]);
    
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Verifying payment...</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-lg shadow-lg p-8">
                    {/* Success Icon */}
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                            <PiCheckCircle className="text-green-600" size={48} />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Payment Successful!
                        </h1>
                        <p className="text-gray-600">
                            Your enrollment has been confirmed
                        </p>
                    </div>
                    
                    {/* Payment Details */}
                    {paymentDetails && (
                        <div className="bg-gray-50 rounded-lg p-4 mb-6">
                            <h3 className="font-medium text-gray-900 mb-3">Transaction Details</h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Transaction ID</span>
                                    <span className="font-medium">{paymentDetails.transactionId}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Amount Paid</span>
                                    <span className="font-medium">₹{paymentDetails.amount}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Payment Method</span>
                                    <span className="font-medium capitalize">{paymentDetails.paymentMethod}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Date</span>
                                    <span className="font-medium">
                                        {new Date(paymentDetails.paidAt).toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {/* Actions */}
                    <div className="space-y-3">
                        <Link
                            href="/test-series/enrolled"
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                        >
                            <PiBookOpenText size={20} />
                            Go to My Test Series
                            <PiArrowRight size={20} />
                        </Link>
                        
                        <button
                            onClick={() => window.print()}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                            <PiDownloadSimple size={20} />
                            Download Receipt
                        </button>
                    </div>
                    
                    {/* Info */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500">
                            A confirmation email has been sent to your registered email address
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccessContent;