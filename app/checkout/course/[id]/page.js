// app/checkout/course/[id]/page.js
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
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
    PiBookOpenText,
    PiGraduationCap,
    PiUsers,
    PiCertificate
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { 
    useGetCourseBySlugQuery,
    useCheckEnrollmentStatusQuery
} from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import {
    useCreatePaymentOrderMutation,
    useValidateCouponMutation,
    useVerifyPaymentMutation
} from '@/app/lib/redux/features/payment/paymentApiSlice';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const CourseCheckoutPage = () => {
    const params = useParams();
    const router = useRouter();
    const searchParams = useSearchParams();
    const { id } = params;
    const orderId = searchParams.get('orderId');
    
    const user = getFromLocalStorage('authToken');
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    
    // API Hooks
    const { data: courseData, isLoading: isLoadingCourse } = useGetCourseBySlugQuery(id);
    const { data: enrollmentStatus } = useCheckEnrollmentStatusQuery(
        courseData?._id,
        { skip: !courseData?._id || !user }
    );
    const [createOrder, { isLoading: isCreatingOrder }] = useCreatePaymentOrderMutation();
    const [validateCoupon] = useValidateCouponMutation();
    const [verifyPayment, { isLoading: isVerifyingPayment }] = useVerifyPaymentMutation();
    
    // Check if user is logged in
    useEffect(() => {
        if (!user) {
            toast.error('Please login to continue');
            router.push(`/login?redirect=/checkout/course/${id}`);
        }
    }, [user, router, id]);
    
    // Check enrollment status
    useEffect(() => {
        if (enrollmentStatus?.isEnrolled) {
            toast.success('You are already enrolled in this course');
            router.push(`/courses/learn/${id}`);
        }
    }, [enrollmentStatus, router, id]);
    
    // Handle free course redirect
    useEffect(() => {
        if (courseData?.pricing?.isFree) {
            toast.info('This is a free course. Redirecting to course page...');
            router.push(`/courses/${id}`);
        }
    }, [courseData, router, id]);

    // Initialize order if orderId provided
    useEffect(() => {
        if (orderId && !orderDetails) {
            setOrderDetails({
                orderId,
                amount: courseData?.pricing?.discountedPrice?.INR || courseData?.pricing?.price?.INR,
                currency: 'INR'
            });
        }
    }, [orderId, courseData, orderDetails]);
    
    // Calculate pricing
    const calculatePricing = () => {
        if (!courseData) return { basePrice: 0, discountedPrice: 0, couponDiscount: 0, finalAmount: 0 };
        
        const basePrice = courseData.pricing?.price?.INR || 0;
        const discountedPrice = courseData.pricing?.discountedPrice?.INR || basePrice;
        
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
            const result = await validateCoupon({
                couponCode: couponCode.trim(),
                productId: courseData._id,
                productType: 'course'
            }).unwrap();
            
            setAppliedCoupon(result);
            toast.success(`Coupon applied! You saved ₹${result.discountValue}`);
        } catch (error) {
            toast.error(error?.data?.message || 'Invalid coupon code');
            setAppliedCoupon(null);
        } finally {
            setIsApplyingCoupon(false);
        }
    };
    
    // Remove applied coupon
    const removeCoupon = () => {
        setAppliedCoupon(null);
        setCouponCode('');
        toast.success('Coupon removed');
    };
    
    // Handle payment initiation
    const handleProceedToPayment = async () => {
        try {
            const pricing = calculatePricing();
            
            const orderData = await createOrder({
                productId: courseData._id,
                productType: 'course',
                ...(appliedCoupon && { couponCode: appliedCoupon.code })
            }).unwrap();
            
            // Initialize Razorpay payment
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: orderData.finalAmount * 100, // Amount in paise
                currency: orderData.currency,
                name: 'RiskInn',
                description: `Course: ${courseData.title}`,
                order_id: orderData.razorpayOrderId,
                handler: async (response) => {
                    try {
                        // Verify payment on server
                        await verifyPayment({
                            orderId: orderData.orderId,
                            paymentId: response.razorpay_payment_id,
                            signature: response.razorpay_signature
                        }).unwrap();
                        
                        toast.success('Payment successful! You are now enrolled in the course.');
                        router.push(`/courses/learn/${id}`);
                    } catch (error) {
                        toast.error('Payment verification failed. Please contact support.');
                    }
                },
                prefill: {
                    name: user?.name || '',
                    email: user?.email || '',
                },
                theme: {
                    color: '#00906D'
                }
            };
            
            const rzp = new window.Razorpay(options);
            rzp.open();
            
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to initiate payment');
        }
    };
    
    // Loading state
    if (isLoadingCourse) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading course details...</p>
                </div>
            </div>
        );
    }
    
    // Error state
    if (!courseData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Course not found</p>
                    <Link
                        href="/courses"
                        className="text-[#00906D] hover:underline"
                    >
                        Back to Courses
                    </Link>
                </div>
            </div>
        );
    }
    
    const pricing = calculatePricing();
    
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-6">
                    <Link
                        href={`/courses/${id}`}
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                    >
                        <PiArrowLeft size={20} />
                        <span>Back to Course</span>
                    </Link>
                    
                    <div className="flex items-center gap-3">
                        <PiShoppingCart size={24} className="text-[#00906D]" />
                        <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
                    </div>
                </div>
            </div>
            
            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Course Details */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-semibold mb-6">Course Details</h2>
                            
                            <div className="flex gap-4 mb-6 p-4 border rounded-lg">
                                <img 
                                    src={getImageWithCacheBuster(courseData.thumbnail)} 
                                    alt={courseData.title}
                                    className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                                />
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg mb-2">{courseData.title}</h3>
                                    <p className="text-gray-600 text-sm mb-3">{courseData.shortDescription}</p>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                        <span className="flex items-center gap-1">
                                            <PiBookOpenText size={16} />
                                            {courseData.stats?.totalModules} Modules
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <PiListNumbers size={16} />
                                            {courseData.stats?.totalLessons} Lessons
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <PiClock size={16} />
                                            {Math.round((courseData.stats?.totalDuration || 0) / 60)}h Duration
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <PiUsers size={16} />
                                            {courseData.stats?.totalEnrollments} Students
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Course Features */}
                            {courseData.features && courseData.features.length > 0 && (
                                <div className="mb-6">
                                    <h4 className="font-medium mb-3">What you&apos;ll get:</h4>
                                    <ul className="space-y-2">
                                        {courseData.features.map((feature, index) => (
                                            <li key={index} className="flex items-center gap-2">
                                                <PiCheckCircle size={18} className="text-green-600 flex-shrink-0" />
                                                <span className="text-sm text-gray-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            
                            {/* Instructors */}
                            {courseData.instructors && courseData.instructors.length > 0 && (
                                <div>
                                    <h4 className="font-medium mb-3">Instructor(s):</h4>
                                    <div className="space-y-3">
                                        {courseData.instructors.map((instructor, index) => (
                                            <div key={index} className="flex items-center gap-3">
                                                <img 
                                                    src={getImageWithCacheBuster(instructor.photo)} 
                                                    alt={instructor.name}
                                                    className="w-12 h-12 rounded-full object-cover"
                                                />
                                                <div>
                                                    <p className="font-medium text-gray-900">{instructor.name}</p>
                                                    <p className="text-sm text-gray-600">{instructor.designation}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    {/* Payment Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
                            <h3 className="text-lg font-semibold mb-4">Payment Summary</h3>
                            
                            {/* Price Breakdown */}
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span>Course Price</span>
                                    <span>₹{pricing.basePrice.toLocaleString()}</span>
                                </div>
                                
                                {pricing.discountedPrice < pricing.basePrice && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Course Discount</span>
                                        <span>-₹{(pricing.basePrice - pricing.discountedPrice).toLocaleString()}</span>
                                    </div>
                                )}
                                
                                {appliedCoupon && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Coupon Discount ({appliedCoupon.code})</span>
                                        <span>-₹{pricing.couponDiscount.toLocaleString()}</span>
                                    </div>
                                )}
                                
                                <div className="border-t pt-3">
                                    <div className="flex justify-between text-lg font-semibold">
                                        <span>Total Amount</span>
                                        <span className="text-[#00906D]">₹{pricing.finalAmount.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Coupon Code */}
                            {!appliedCoupon ? (
                                <div className="mb-6">
                                    <label className="block text-sm font-medium mb-2">Have a coupon code?</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            placeholder="Enter coupon code"
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                                        />
                                        <button
                                            onClick={handleApplyCoupon}
                                            disabled={isApplyingCoupon}
                                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm disabled:opacity-50"
                                        >
                                            {isApplyingCoupon ? <PiSpinnerGap className="animate-spin" size={16} /> : 'Apply'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <PiTag className="text-green-600" size={16} />
                                            <span className="text-sm font-medium text-green-700">
                                                {appliedCoupon.code} Applied
                                            </span>
                                        </div>
                                        <button
                                            onClick={removeCoupon}
                                            className="text-green-600 hover:text-green-800"
                                        >
                                            <PiXCircle size={18} />
                                        </button>
                                    </div>
                                    <p className="text-sm text-green-600 mt-1">
                                        You saved ₹{pricing.couponDiscount.toLocaleString()}
                                    </p>
                                </div>
                            )}
                            
                            {/* Payment Button */}
                            <button
                                onClick={handleProceedToPayment}
                                disabled={isCreatingOrder || isVerifyingPayment}
                                className="w-full py-3 bg-[#00906D] text-white font-semibold rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isCreatingOrder || isVerifyingPayment ? (
                                    <>
                                        <PiSpinnerGap className="animate-spin" size={20} />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <PiCurrencyInr size={20} />
                                        Proceed to Payment
                                    </>
                                )}
                            </button>
                            
                            {/* Security Notice */}
                            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                    <PiCheckCircle className="text-green-600" size={16} />
                                    <span className="text-sm font-medium">Secure Payment</span>
                                </div>
                                <p className="text-xs text-gray-600">
                                    Your payment information is encrypted and secure. We use industry-standard security measures.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Load Razorpay Script */}
            <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
        </div>
    );
};

export default CourseCheckoutPage;