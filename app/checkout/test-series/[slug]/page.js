// app/checkout/test-series/[slug]/page.js
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
    PiArrowLeft, 
    PiShoppingCart, 
    PiTag, 
    PiCheckCircle, 
    PiXCircle,
    PiSpinnerGap,
    PiCurrencyInr,
    PiPercent,
    PiClock,
    PiListNumbers,
    PiBookOpenText
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { 
    useGetTestSeriesDetailsBySlugQuery 
} from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';
import {
    useCreateOrderMutation,
    useApplyCouponMutation,
    useInitializePaymentMutation,
    useCheckTestSeriesEnrollmentStatusQuery,
    useEnrollInFreeTestSeriesMutation
} from '@/app/lib/redux/features/orders/orderApiSlice';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const CheckoutPage = () => {
    const params = useParams();
    const router = useRouter();
    const { slug } = params;
    
    const user = getFromLocalStorage('authToken');
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    
    // API Hooks
    const { data: seriesData, isLoading: isLoadingSeries } = useGetTestSeriesDetailsBySlugQuery(slug);
    const { data: enrollmentStatus } = useCheckTestSeriesEnrollmentStatusQuery(
        seriesData?._id || seriesData?.testSeries?._id,
        { skip: !seriesData }
    );
    const [createOrder, { isLoading: isCreatingOrder }] = useCreateOrderMutation();
    const [applyCoupon] = useApplyCouponMutation();
    const [initializePayment, { isLoading: isInitializingPayment }] = useInitializePaymentMutation();
    const [enrollInFree] = useEnrollInFreeTestSeriesMutation();
    
    const testSeries = seriesData?.testSeries || seriesData;
    
    // Check if user is logged in
    useEffect(() => {
        if (!user) {
            toast.error('Please login to continue');
            router.push(`/login?redirect=/checkout/test-series/${slug}`);
        }
    }, [user, router, slug]);
    
    // Check enrollment status
    useEffect(() => {
        if (enrollmentStatus?.isEnrolled) {
            toast.success('You are already enrolled in this test series');
            router.push(`/test-series/${slug}`);
        }
    }, [enrollmentStatus, router, slug]);
    
    // Calculate pricing
    const calculatePricing = () => {
        const basePrice = testSeries?.pricing?.price || 0;
        const discountedPrice = testSeries?.pricing?.discountedPrice || basePrice;
        
        let finalAmount = discountedPrice;
        let couponDiscount = 0;
        
        if (appliedCoupon) {
            if (appliedCoupon.discountType === 'percentage') {
                couponDiscount = (discountedPrice * appliedCoupon.discountValue) / 100;
            } else {
                couponDiscount = appliedCoupon.discountValue;
            }
            finalAmount = discountedPrice - couponDiscount;
        }
        
        return {
            basePrice,
            discountedPrice,
            couponDiscount,
            finalAmount: Math.max(0, finalAmount)
        };
    };
    
    // Handle coupon application
    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) {
            toast.error('Please enter a coupon code');
            return;
        }
        
        setIsApplyingCoupon(true);
        try {
            const result = await applyCoupon({
                couponCode: couponCode.trim(),
                productType: 'test-series',
                productId: testSeries._id
            }).unwrap();
            
            if (result.valid) {
                setAppliedCoupon(result);
                toast.success('Coupon applied successfully!');
            } else {
                toast.error('Invalid or expired coupon');
            }
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to apply coupon');
        } finally {
            setIsApplyingCoupon(false);
        }
    };
    
    // Remove coupon
    const handleRemoveCoupon = () => {
        setAppliedCoupon(null);
        setCouponCode('');
        toast.success('Coupon removed');
    };
    
    // Handle payment process
    const handleProceedToPayment = async () => {
        try {
            // For free test series
            if (testSeries?.pricing?.isFree) {
                const result = await enrollInFree(testSeries._id).unwrap();
                toast.success('Successfully enrolled in free test series!');
                router.push(`/test-series/${slug}`);
                return;
            }
            
            // Disable button to prevent multiple clicks
            const submitButton = document.querySelector('[data-payment-button]');
            if (submitButton) submitButton.disabled = true;
            
            // Create order
            const orderResult = await createOrder({
                productType: 'test-series',
                productId: testSeries._id,
                couponCode: appliedCoupon?.couponCode
            }).unwrap();
            
            setOrderDetails(orderResult);
            
            // Initialize payment
            const paymentResult = await initializePayment({
                orderId: orderResult.orderId,
                paymentMethod: 'payu'
            }).unwrap();
            
            console.log('Payment initialized:', paymentResult.txnid);
            
            // Small delay to avoid rapid submissions
            await new Promise(resolve => setTimeout(resolve, 500));
            
            // Create and submit PayU form
            createAndSubmitPayUForm(paymentResult);
            
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to process payment');
            // Re-enable button on error
            const submitButton = document.querySelector('[data-payment-button]');
            if (submitButton) submitButton.disabled = false;
        }
    };
    
    // Create and submit PayU form
    const createAndSubmitPayUForm = (paymentData) => {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = paymentData.payuUrl || 'https://test.payu.in/_payment';
        
        const fields = {
            key: paymentData.key || paymentData.merchantKey,
            txnid: paymentData.txnid,
            amount: paymentData.amount,
            productinfo: paymentData.productinfo,
            firstname: paymentData.firstname,
            email: paymentData.email,
            phone: paymentData.phone,
            surl: paymentData.surl,
            furl: paymentData.furl,
            hash: paymentData.hash,
            udf1: paymentData.udf1 || paymentData.orderId,
            udf2: paymentData.udf2 || testSeries._id,
            udf3: paymentData.udf3 || '',
            udf4: paymentData.udf4 || '',
            udf5: paymentData.udf5 || ''
        };
        
        Object.keys(fields).forEach(key => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = fields[key];
            form.appendChild(input);
        });
        
        document.body.appendChild(form);
        form.submit();
    };
    
    if (isLoadingSeries) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading checkout details...</p>
                </div>
            </div>
        );
    }
    
    if (!testSeries) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Test series not found</p>
                    <Link href="/test-series" className="text-[#00906D] hover:underline">
                        Browse Test Series
                    </Link>
                </div>
            </div>
        );
    }
    
    const pricing = calculatePricing();
    
    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href={`/test-series/${slug}`}
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                    >
                        <PiArrowLeft size={20} />
                        <span>Back to Test Series</span>
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <PiShoppingCart size={28} />
                        Checkout
                    </h1>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Order Summary */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                            
                            {/* Test Series Details */}
                            <div className="border rounded-lg p-4 mb-6">
                                <div className="flex gap-4">
                                    {testSeries.thumbnailUrl ? (
                                        <img 
                                            src={getImageWithCacheBuster(testSeries.thumbnailUrl)} 
                                            alt={testSeries.title}
                                            className="w-24 h-24 rounded-lg object-cover"
                                        />
                                    ) : (
                                        <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                                            <PiBookOpenText size={40} className="text-gray-400" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-900 mb-2">{testSeries.title}</h3>
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <PiListNumbers size={16} />
                                                {testSeries.features?.totalTests || 0} Tests
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <PiClock size={16} />
                                                {Math.round((testSeries.features?.totalDuration || 0) / 60)}h Duration
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <PiBookOpenText size={16} />
                                                {testSeries.features?.totalQuestions || 0} Questions
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Coupon Section */}
                            <div className="mb-6">
                                <h3 className="font-medium text-gray-900 mb-3">Have a coupon?</h3>
                                {!appliedCoupon ? (
                                    <div className="flex gap-3">
                                        <input
                                            type="text"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                            placeholder="Enter coupon code"
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        />
                                        <button
                                            onClick={handleApplyCoupon}
                                            disabled={isApplyingCoupon}
                                            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isApplyingCoupon ? (
                                                <PiSpinnerGap className="animate-spin" size={20} />
                                            ) : (
                                                'Apply'
                                            )}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                                        <div className="flex items-center gap-2">
                                            <PiCheckCircle className="text-green-600" size={20} />
                                            <span className="font-medium text-green-800">
                                                {appliedCoupon.couponCode}
                                            </span>
                                            <span className="text-green-600">
                                                ({appliedCoupon.discountType === 'percentage' 
                                                    ? `${appliedCoupon.discountValue}% off` 
                                                    : `₹${appliedCoupon.discountValue} off`})
                                            </span>
                                        </div>
                                        <button
                                            onClick={handleRemoveCoupon}
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            <PiXCircle size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>
                            
                            {/* User Details */}
                            <div>
                                <h3 className="font-medium text-gray-900 mb-3">Billing Details</h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Name:</span>
                                        <span className="font-medium">{user?.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Email:</span>
                                        <span className="font-medium">{user?.email}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Phone:</span>
                                        <span className="font-medium">{user?.phoneNumber || 'Not provided'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Price Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                            <h2 className="text-lg font-semibold mb-4">Price Details</h2>
                            
                            <div className="space-y-3 mb-6">
                                {pricing.basePrice !== pricing.discountedPrice && (
                                    <>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Original Price</span>
                                            <span className="line-through text-gray-500">₹{pricing.basePrice}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Discount</span>
                                            <span className="text-green-600">
                                                -₹{pricing.basePrice - pricing.discountedPrice}
                                            </span>
                                        </div>
                                    </>
                                )}
                                
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Price</span>
                                    <span className="font-medium">₹{pricing.discountedPrice}</span>
                                </div>
                                
                                {appliedCoupon && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Coupon Discount</span>
                                        <span className="text-green-600">-₹{pricing.couponDiscount}</span>
                                    </div>
                                )}
                                
                                <div className="pt-3 border-t">
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-gray-900">Total Amount</span>
                                        <span className="font-bold text-xl text-gray-900">
                                            {testSeries.pricing?.isFree ? 'FREE' : `₹${pricing.finalAmount}`}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Access Info */}
                            <div className="mb-6 p-3 bg-blue-50 rounded-lg">
                                <p className="text-sm text-blue-800">
                                    <strong>Access:</strong> {testSeries.access?.type === 'lifetime' 
                                        ? 'Lifetime access' 
                                        : `${testSeries.access?.durationValue} ${testSeries.access?.durationUnit} access`}
                                </p>
                            </div>
                            
                            {/* Payment Button */}
                            <button
                                data-payment-button
                                onClick={handleProceedToPayment}
                                disabled={isCreatingOrder || isInitializingPayment}
                                className="w-full py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isCreatingOrder || isInitializingPayment ? (
                                    <>
                                        <PiSpinnerGap className="animate-spin" size={20} />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        {testSeries.pricing?.isFree ? 'Enroll Now' : 'Proceed to Payment'}
                                    </>
                                )}
                            </button>
                            
                            {/* Security Info */}
                            <div className="mt-4 text-center">
                                <p className="text-xs text-gray-500">
                                    🔒 Secure payment powered by PayU
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;