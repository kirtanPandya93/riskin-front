'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    PiArrowLeft,
    PiBookOpenText,
    PiClock,
    PiUsers,
    PiStar,
    PiStarFill,
    PiCheckCircle,
    PiInfo,
    PiPlay,
    PiVideo,
    PiFile,
    PiCertificate,
    PiGraduationCap,
    PiDevices,
    PiInfinity,
    PiCaretDown,
    PiSpinnerGap,
    PiLockSimple,
    PiTestTube,
    PiGlobe,
    PiTag,
    PiTarget,
    PiDownloadSimple
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import LexicalDisplay from '@/components/custom/base/fields/LexicalDisplay';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';
import {
    useGetCourseBySlugQuery,
    useCheckEnrollmentStatusQuery,
    useEnrollInFreeCourseMutation,
    useGetCourseReviewsQuery
} from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import { useCreatePaymentOrderMutation } from '@/app/lib/redux/features/payment/paymentApiSlice';

const CourseDetailPage = () => {
    const params = useParams();
    const router = useRouter();
    const courseSlug = params.id; // URL param is 'id' but it's actually a slug
    const user = getFromLocalStorage('authToken');

    const [activeTab, setActiveTab] = useState('overview');
    const [showEnrollModal, setShowEnrollModal] = useState(false);
    const [expandedModules, setExpandedModules] = useState({});

    // API Hooks
    const { data: courseData, isLoading: isLoadingCourse, error: courseError } = useGetCourseBySlugQuery(courseSlug, {
        skip: !courseSlug
    });
    const courseId = courseData?._id; // Get actual ID from course data
    
    // Log for debugging
    useEffect(() => {
        if (courseSlug) {
            console.log('Fetching course with slug/id:', courseSlug);
        }
        if (courseData) {
            console.log('Course data received:', courseData);
        }
        if (courseError) {
            console.error('Error fetching course:', courseError);
        }
    }, [courseSlug, courseData, courseError]);
    
    const { data: enrollmentData, isLoading: isLoadingEnrollment } = useCheckEnrollmentStatusQuery(
        courseId,
        { skip: !courseId || !user }
    );
    const { data: reviewsData, isLoading: isLoadingReviews } = useGetCourseReviewsQuery(
        { courseId, page: 1, limit: 10 },
        { skip: !courseId }
    );
    const [enrollInFreeCourse, { isLoading: isEnrollingFree }] = useEnrollInFreeCourseMutation();
    const [createPaymentOrder, { isLoading: isCreatingOrder }] = useCreatePaymentOrderMutation();
    
    const isEnrolled = enrollmentData?.isEnrolled || false;
    const isEnrolling = isEnrollingFree || isCreatingOrder;

    const handleEnroll = async () => {
        if (!user) {
            toast.error('Please login to enroll');
            router.push(`/login?redirect=/courses/details/${courseSlug}`);
            return;
        }

        try {
            if (courseData.pricing.isFree) {
                // Free enrollment
                const result = await enrollInFreeCourse(courseId).unwrap();
                toast.success('Successfully enrolled in the course!');
                setShowEnrollModal(false);
                // Redirect to content page
                setTimeout(() => {
                    router.push(`/courses/details/${courseSlug}/content`);
                }, 1000);
            } else {
                // Create payment order for paid course
                const orderData = await createPaymentOrder({
                    productId: courseId,
                    productType: 'course'
                }).unwrap();
                
                // Handle payment integration
                if (orderData.razorpayOrderId) {
                    // Initialize Razorpay payment
                    const options = {
                        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
                        amount: orderData.amount,
                        currency: orderData.currency,
                        name: 'RiskInn',
                        description: courseData.title,
                        order_id: orderData.razorpayOrderId,
                        handler: async function (response) {
                            // Verify payment on backend
                            toast.success('Payment successful! Enrolling you in the course...');
                            router.push(`/courses/details/${courseSlug}/content`);
                        },
                        prefill: {
                            name: user.name,
                            email: user.email,
                            contact: user.phone
                        },
                        theme: {
                            color: '#00906D'
                        }
                    };
                    
                    if (typeof window !== 'undefined' && window.Razorpay) {
                        const razorpay = new window.Razorpay(options);
                        razorpay.open();
                    } else {
                        toast.error('Payment gateway not loaded. Please try again.');
                    }
                } else {
                    // Fallback to checkout page
                    router.push(`/checkout/course/${courseSlug}?orderId=${orderData.orderId}`);
                }
            }
        } catch (error) {
            console.error('Enrollment error:', error);
            toast.error(error?.data?.message || 'Failed to enroll. Please try again.');
        }
    };

    const toggleModule = (moduleId) => {
        setExpandedModules(prev => ({
            ...prev,
            [moduleId]: !prev[moduleId]
        }));
    };

    const formatDuration = (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours > 0) {
            return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
        }
        return `${mins}m`;
    };

    const formatPrice = (price) => {
        if (!price) return 'Free';
        if (typeof price === 'object') {
            return `₹${(price.INR || 0).toLocaleString('en-IN')}`;
        }
        return `₹${price.toLocaleString('en-IN')}`;
    };

    const RatingStars = ({ rating, size = 16 }) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        return (
            <div className="flex items-center gap-0.5">
                {[...Array(fullStars)].map((_, i) => (
                    <PiStarFill key={`full-${i}`} size={size} className="text-yellow-400" />
                ))}
                {hasHalfStar && <PiStarFill size={size} className="text-yellow-400 opacity-50" />}
                {[...Array(emptyStars)].map((_, i) => (
                    <PiStar key={`empty-${i}`} size={size} className="text-gray-300" />
                ))}
            </div>
        );
    };

    const tabs = [
        { id: 'overview', label: 'Overview', icon: PiInfo },
        { id: 'curriculum', label: 'Curriculum', icon: PiBookOpenText },
        { id: 'instructor', label: 'Instructor', icon: PiGraduationCap },
        { id: 'reviews', label: 'Reviews', icon: PiStar }
    ];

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
    if (courseError || (!isLoadingCourse && !courseData)) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">
                        {courseError?.data?.message || `Course not found (ID: ${courseSlug})`}
                    </p>
                    <p className="text-gray-600 mb-4">
                        The course you&apos;re looking for might have been removed or the link is incorrect.
                    </p>
                    <Link
                        href="/courses/browse"
                        className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00a67e] transition-colors inline-block"
                    >
                        Browse All Courses
                    </Link>
                </div>
            </div>
        );
    }

    const isDiscounted = courseData.pricing?.discountedPrice?.INR < courseData.pricing?.price?.INR;
    const discountPercentage = isDiscounted 
        ? Math.round((1 - courseData.pricing.discountedPrice.INR / courseData.pricing.price.INR) * 100)
        : 0;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-[#00906D] to-[#00a67e] text-white">
                <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
                    {/* Breadcrumb - Hidden on mobile */}
                    <div className="hidden sm:flex items-center gap-2 text-sm mb-6">
                        <Link href="/courses/browse" className="hover:text-white/80 transition-colors">
                            Browse Courses
                        </Link>
                        <span>/</span>
                        <span className="text-white/80">
                            {courseData.categories?.[0] || 'Course'}
                        </span>
                    </div>

                    {/* Mobile Back Button */}
                    <div className="sm:hidden mb-4">
                        <Link href="/courses/browse" className="flex items-center gap-2 text-white/90">
                            <PiArrowLeft size={20} />
                            <span>Back to Courses</span>
                        </Link>
                    </div>

                    {/* Course Title and Meta */}
                    <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
                        <div className="lg:col-span-2">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
                                {courseData.title}
                            </h1>
                            <p className="text-base sm:text-lg text-white/90 mb-4 md:mb-6">
                                {courseData.shortDescription}
                            </p>

                            {/* Meta Info - Responsive */}
                            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4 md:mb-6">
                                {courseData.stats?.averageRating > 0 && (
                                    <div className="flex items-center gap-1 sm:gap-2">
                                        <RatingStars rating={courseData.stats.averageRating} size={14} />
                                        <span className="font-semibold text-sm sm:text-base">{courseData.stats.averageRating}</span>
                                        <span className="text-white/80 text-sm sm:text-base">({courseData.stats.totalReviews})</span>
                                    </div>
                                )}
                                {courseData.stats?.totalEnrollments > 0 && (
                                    <div className="flex items-center gap-1 sm:gap-2">
                                        <PiUsers size={16} className="sm:w-[18px] sm:h-[18px]" />
                                        <span className="text-sm sm:text-base">{courseData.stats.totalEnrollments} students</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-1 sm:gap-2">
                                    <PiGlobe size={16} className="sm:w-[18px] sm:h-[18px]" />
                                    <span className="text-sm sm:text-base">{courseData.language || 'English'}</span>
                                </div>
                            </div>

                            {/* Instructor Info */}
                            {courseData.instructors?.length > 0 && (
                                <div className="flex items-center gap-3">
                                    <span className="text-white/80">Created by</span>
                                    {courseData.instructors.map((instructor) => (
                                        <div key={instructor._id} className="flex items-center gap-2">
                                            <img
                                                src={getImageWithCacheBuster(instructor.photo) || '/team/team_placeholder.jpg'}
                                                alt={instructor.name}
                                                className="w-8 h-8 rounded-full object-cover"
                                            />
                                            <span className="font-medium">{instructor.name}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Badges */}
                            <div className="flex flex-wrap gap-2 mt-4">
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                                    {courseData.level || 'All Levels'}
                                </span>
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                                    {courseData.productType || 'Self-Paced'}
                                </span>
                                {courseData.settings?.certificateEnabled && (
                                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm flex items-center gap-1">
                                        <PiCertificate size={16} />
                                        Certificate Included
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Course Thumbnail - Mobile visible too */}
                        <div className="mt-4 lg:mt-0">
                            <div className="relative">
                                <img
                                    src={getImageWithCacheBuster(courseData.thumbnail) || 'https://via.placeholder.com/400x225'}
                                    alt={courseData.title}
                                    className="w-full h-40 sm:h-48 object-cover rounded-lg shadow-lg"
                                />
                                {courseData.previewVideo && (
                                    <button className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg group hover:bg-black/60 transition-colors">
                                        <PiPlay className="text-white group-hover:scale-110 transition-transform" size={48} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
                <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
                    {/* Left Content */}
                    <div className="lg:col-span-2 order-2 lg:order-1">
                        {/* Tabs - Scrollable on mobile */}
                        <div className="bg-white rounded-lg shadow-sm mb-4 md:mb-6">
                            <div className="flex border-b overflow-x-auto scrollbar-hide">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-medium transition-colors whitespace-nowrap ${
                                                activeTab === tab.id
                                                    ? 'text-[#00906D] border-b-2 border-[#00906D]'
                                                    : 'text-gray-600 hover:text-gray-900'
                                            }`}
                                        >
                                            <Icon size={18} className="sm:w-5 sm:h-5" />
                                            <span className="hidden sm:inline">{tab.label}</span>
                                            <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
                            {/* Overview Tab */}
                            {activeTab === 'overview' && (
                                <div className="space-y-6 sm:space-y-8">
                                    {/* What you'll learn */}
                                    {courseData.learningOutcomes?.length > 0 && (
                                        <div>
                                            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">What you&apos;ll learn</h2>
                                            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                                                {courseData.learningOutcomes.map((outcome, index) => (
                                                    <div key={index} className="flex items-start gap-2 sm:gap-3">
                                                        <PiCheckCircle className="text-[#00906D] mt-0.5 sm:mt-1 flex-shrink-0" size={18} />
                                                        <span className="text-sm sm:text-base text-gray-700">{outcome}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Course Description */}
                                    <div>
                                        <h2 className="text-2xl font-bold mb-4">Course Description</h2>
                                        {courseData.description ? (
                                            <div className="prose prose-gray max-w-none">
                                                <LexicalDisplay contentJsonString={courseData.description} />
                                            </div>
                                        ) : (
                                            <p className="text-gray-700">{courseData.shortDescription}</p>
                                        )}
                                    </div>

                                    {/* Prerequisites */}
                                    {courseData.prerequisites?.length > 0 && (
                                        <div>
                                            <h2 className="text-2xl font-bold mb-4">Prerequisites</h2>
                                            <ul className="space-y-2">
                                                {courseData.prerequisites.map((prereq, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <PiInfo className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                                                        <span className="text-gray-700">{prereq}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Target Audience */}
                                    {courseData.targetAudience?.length > 0 && (
                                        <div>
                                            <h2 className="text-2xl font-bold mb-4">Who this course is for</h2>
                                            <ul className="space-y-2">
                                                {courseData.targetAudience.map((audience, index) => (
                                                    <li key={index} className="flex items-start gap-3">
                                                        <PiTarget className="text-[#00906D] mt-1 flex-shrink-0" size={20} />
                                                        <span className="text-gray-700">{audience}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Curriculum Tab */}
                            {activeTab === 'curriculum' && (
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-2xl font-bold">Course Curriculum</h2>
                                        <div className="text-sm text-gray-600">
                                            {courseData.stats?.totalModules || 0} modules • {courseData.stats?.totalLessons || 0} lessons • {formatDuration(courseData.stats?.totalDuration || 0)} total length
                                        </div>
                                    </div>

                                    {courseData.modules?.length > 0 ? (
                                        courseData.modules.map((module) => (
                                            <div key={module.id || module._id} className="border rounded-lg overflow-hidden">
                                                <button
                                                    onClick={() => toggleModule(module.id || module._id)}
                                                    className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <PiCaretDown
                                                            className={`transition-transform ${
                                                                expandedModules[module.id || module._id] ? 'rotate-180' : ''
                                                            }`}
                                                            size={20}
                                                        />
                                                        <div className="text-left">
                                                            <h3 className="font-semibold text-gray-900">{module.title}</h3>
                                                            <p className="text-sm text-gray-600 mt-1">{module.description}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-sm text-gray-600">
                                                        <span>{module.lessonCount || 0} lessons</span>
                                                        <span>{formatDuration(module.duration || 0)}</span>
                                                        {module.isFree && (
                                                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                                                Free Preview
                                                            </span>
                                                        )}
                                                    </div>
                                                </button>

                                                {expandedModules[module.id || module._id] && (
                                                    <div className="border-t">
                                                        <div className="p-4 space-y-3">
                                                            {/* Sample lesson structure */}
                                                            <div className="flex items-center justify-between py-2">
                                                                <div className="flex items-center gap-3">
                                                                    <PiVideo className="text-gray-400" size={20} />
                                                                    <span className="text-gray-700">Introduction to {module.title}</span>
                                                                </div>
                                                                <div className="flex items-center gap-3">
                                                                    <span className="text-sm text-gray-500">Preview</span>
                                                                    {module.isFree || isEnrolled ? (
                                                                        <PiPlay className="text-[#00906D] cursor-pointer" size={20} />
                                                                    ) : (
                                                                        <PiLockSimple className="text-gray-400" size={20} />
                                                                    )}
                                                                </div>
                                                            </div>
                                                            {module.hasTest && (
                                                                <div className="flex items-center justify-between py-2">
                                                                    <div className="flex items-center gap-3">
                                                                        <PiTestTube className="text-gray-400" size={20} />
                                                                        <span className="text-gray-700">Module Assessment</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-3">
                                                                        <span className="text-sm text-gray-500">20 questions</span>
                                                                        {isEnrolled ? (
                                                                            <PiPlay className="text-[#00906D] cursor-pointer" size={20} />
                                                                        ) : (
                                                                            <PiLockSimple className="text-gray-400" size={20} />
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-gray-500 text-center py-8">Curriculum details will be available soon</p>
                                    )}
                                </div>
                            )}

                            {/* Instructor Tab */}
                            {activeTab === 'instructor' && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold mb-6">Course Instructors</h2>
                                    {courseData.instructors?.length > 0 ? (
                                        courseData.instructors.map((instructor) => (
                                            <div key={instructor._id} className="flex gap-6 p-6 bg-gray-50 rounded-lg">
                                                <img
                                                    src={getImageWithCacheBuster(instructor.photo) || '/team/team_placeholder.jpg'}
                                                    alt={instructor.name}
                                                    className="w-24 h-24 rounded-full object-cover"
                                                />
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-semibold mb-2">{instructor.name}</h3>
                                                    <p className="text-[#00906D] font-medium mb-3">{instructor.designation}</p>
                                                    <p className="text-gray-700 mb-4">{instructor.bio}</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-gray-500 text-center py-8">Instructor information will be available soon</p>
                                    )}
                                </div>
                            )}

                            {/* Reviews Tab */}
                            {activeTab === 'reviews' && (
                                <div className="space-y-6">
                                    {/* Reviews Summary */}
                                    {courseData.reviews?.summary || courseData.stats ? (
                                        <div className="bg-gray-50 rounded-lg p-6">
                                            <h2 className="text-2xl font-bold mb-6">Student Reviews</h2>
                                            <div className="grid md:grid-cols-2 gap-8">
                                                <div className="text-center">
                                                    <div className="text-5xl font-bold text-[#00906D] mb-2">
                                                        {courseData.reviews?.summary?.averageRating || courseData.stats?.averageRating || 0}
                                                    </div>
                                                    <RatingStars rating={courseData.reviews?.summary?.averageRating || courseData.stats?.averageRating || 0} size={24} />
                                                    <p className="text-gray-600 mt-2">
                                                        {courseData.reviews?.summary?.totalReviews || courseData.stats?.totalReviews || 0} reviews
                                                    </p>
                                                </div>
                                                {courseData.reviews?.summary?.ratingDistribution && (
                                                    <div className="space-y-2">
                                                        {[5, 4, 3, 2, 1].map((rating) => (
                                                            <div key={rating} className="flex items-center gap-3">
                                                                <span className="text-sm w-3">{rating}</span>
                                                                <PiStarFill className="text-yellow-400" size={16} />
                                                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                                                    <div
                                                                        className="bg-yellow-400 h-2 rounded-full"
                                                                        style={{
                                                                            width: `${(courseData.reviews.summary.ratingDistribution[rating] / courseData.reviews.summary.totalReviews) * 100}%`
                                                                        }}
                                                                    />
                                                                </div>
                                                                <span className="text-sm text-gray-600 w-12 text-right">
                                                                    {courseData.reviews.summary.ratingDistribution[rating]}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ) : null}

                                    {/* Featured Reviews */}
                                    {reviewsData?.reviews?.length > 0 ? (
                                        <div className="space-y-4">
                                            {reviewsData.reviews.map((review) => (
                                                <div key={review._id} className="border-b pb-6">
                                                    <div className="flex items-start gap-4">
                                                        <img
                                                            src={getImageWithCacheBuster(review.user?.photo) || '/team/team_placeholder.jpg'}
                                                            alt={review.user?.name}
                                                            className="w-12 h-12 rounded-full object-cover"
                                                        />
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <h4 className="font-semibold">{review.user?.name}</h4>
                                                                <RatingStars rating={review.rating} />
                                                                <span className="text-sm text-gray-500">
                                                                    {new Date(review.createdAt).toLocaleDateString()}
                                                                </span>
                                                            </div>
                                                            <p className="text-gray-700">{review.comment}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar - Sticky Enrollment Card */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <div className="bg-white rounded-lg shadow-lg p-6">
                                {/* Price */}
                                <div className="mb-6">
                                    {courseData.pricing?.isFree ? (
                                        <div className="text-3xl font-bold text-[#00906D]">Free</div>
                                    ) : (
                                        <div>
                                            <div className="flex items-baseline gap-3">
                                                <span className="text-3xl font-bold text-gray-900">
                                                    {formatPrice(courseData.pricing?.discountedPrice || courseData.pricing?.price)}
                                                </span>
                                                {isDiscounted && (
                                                    <span className="text-xl text-gray-500 line-through">
                                                        {formatPrice(courseData.pricing?.price)}
                                                    </span>
                                                )}
                                            </div>
                                            {isDiscounted && (
                                                <div className="text-sm text-green-600 mt-1">
                                                    {discountPercentage}% off
                                                    {courseData.pricing?.discountValidTill && (
                                                        <span className="text-xs text-gray-500 ml-2">
                                                            (Valid till {new Date(courseData.pricing.discountValidTill).toLocaleDateString()})
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Enroll/Access Button */}
                                {!isEnrolled ? (
                                    <button
                                        onClick={() => setShowEnrollModal(true)}
                                        className="w-full py-3 bg-[#00906D] text-white font-semibold rounded-lg hover:bg-[#00a67e] transition-colors"
                                    >
                                        {courseData.pricing?.isFree ? 'Enroll Now - It\'s Free' : 'Buy Now'}
                                    </button>
                                ) : (
                                    <div className="space-y-3">
                                        <Link
                                            href={`/courses/details/${courseSlug}/content`}
                                            className="block w-full py-3 bg-[#00906D] text-white font-semibold rounded-lg hover:bg-[#00a67e] transition-colors text-center"
                                        >
                                            Go to Course
                                        </Link>
                                        {enrollmentData?.progress && (
                                            <div className="text-center">
                                                <div className="text-sm text-gray-600 mb-2">Your Progress</div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className="bg-[#00906D] h-2 rounded-full"
                                                        style={{ width: `${enrollmentData.progress.percentComplete}%` }}
                                                    />
                                                </div>
                                                <div className="text-xs text-gray-500 mt-1">
                                                    {enrollmentData.progress.percentComplete}% Complete
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Course Includes */}
                                <div className="mt-6 space-y-3">
                                    <h3 className="font-semibold text-gray-900 mb-3">This course includes:</h3>
                                    <div className="space-y-2">
                                        {courseData.stats?.totalDuration && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <PiVideo className="text-gray-400" size={20} />
                                                <span>{formatDuration(courseData.stats.totalDuration)} on-demand video</span>
                                            </div>
                                        )}
                                        {courseData.stats?.totalLessons && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <PiBookOpenText className="text-gray-400" size={20} />
                                                <span>{courseData.stats.totalLessons} lessons</span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-3 text-sm">
                                            <PiFile className="text-gray-400" size={20} />
                                            <span>Downloadable resources</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm">
                                            <PiDevices className="text-gray-400" size={20} />
                                            <span>Access on mobile and desktop</span>
                                        </div>
                                        {courseData.settings?.accessType === 'lifetime' && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <PiInfinity className="text-gray-400" size={20} />
                                                <span>Full lifetime access</span>
                                            </div>
                                        )}
                                        {courseData.settings?.certificateEnabled && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <PiCertificate className="text-gray-400" size={20} />
                                                <span>Certificate of completion</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Course Features */}
                                {courseData.features?.length > 0 && (
                                    <div className="mt-6 pt-6 border-t">
                                        <h3 className="font-semibold text-gray-900 mb-3">Features</h3>
                                        <div className="space-y-2">
                                            {courseData.features.slice(0, 5).map((feature, index) => (
                                                <div key={index} className="flex items-start gap-2">
                                                    <PiCheckCircle className="text-[#00906D] mt-0.5 flex-shrink-0" size={16} />
                                                    <span className="text-sm text-gray-700">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enrollment Confirmation Modal */}
            {showEnrollModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-6">
                        <h3 className="text-xl font-bold mb-4">Confirm Enrollment</h3>
                        <p className="text-gray-600 mb-6">
                            {courseData.pricing?.isFree 
                                ? `You are about to enroll in "${courseData.title}". This course is free and you'll get ${courseData.settings?.accessType || 'lifetime'} access.`
                                : `You are about to purchase "${courseData.title}" for ${formatPrice(courseData.pricing?.discountedPrice || courseData.pricing?.price)}.`
                            }
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowEnrollModal(false)}
                                className="flex-1 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                                disabled={isEnrolling}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleEnroll}
                                className="flex-1 py-2 bg-[#00906D] text-white rounded-lg font-medium hover:bg-[#00a67e] transition-colors disabled:opacity-50"
                                disabled={isEnrolling}
                            >
                                {isEnrolling ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <PiSpinnerGap className="animate-spin" size={20} />
                                        Processing...
                                    </span>
                                ) : (
                                    courseData.pricing?.isFree ? 'Enroll Now' : 'Proceed to Payment'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseDetailPage;