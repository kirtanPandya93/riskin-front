'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { 
    PiArrowLeft, 
    PiFloppyDisk,
    PiEye,
    PiInfo,
    PiCurrencyDollar,
    PiGear,
    PiBookOpen,
    PiCheckCircle,
    PiSpinnerGap,
    PiWarning
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { 
    useGetCourseByIdQuery,
    useCreateCourseMutation,
    useUpdateCourseMutation 
} from '@/app/lib/redux/features/courses/coursesApi';
import { resetCourseForm } from '@/app/lib/redux/features/courses/coursesSlice';
import { validateCourseData, transformCourseDataForAPI } from '@/app/lib/utils/courseUtils';
import CourseBasicInfo from '@/components/custom/superAdmin/courses/CourseBasicInfo';
import CoursePricing from '@/components/custom/superAdmin/courses/CoursePricing';
import CourseSettings from '@/components/custom/superAdmin/courses/CourseSettings';
import CourseReview from '@/components/custom/superAdmin/courses/CourseReview';

const CourseFormPage = () => {
    const router = useRouter();
    const params = useParams();
    const dispatch = useDispatch();
    
    // Determine mode and courseId
    const isEditMode = params.mode && params.mode[0] !== 'create';
    const courseId = isEditMode ? params.mode[0] : null;
    
    const [activeTab, setActiveTab] = useState(isEditMode ? 'basic' : 'basic');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    // API hooks
    const { data: courseData, isLoading: isFetchingCourse } = useGetCourseByIdQuery(courseId, {
        skip: !isEditMode || !courseId
    });
    const [createCourse, { isLoading: isCreating }] = useCreateCourseMutation();
    const [updateCourse, { isLoading: isUpdating }] = useUpdateCourseMutation();
    
    // Initialize form
    const methods = useForm({
        defaultValues: {
            // Basic Info
            title: '',
            slug: '',
            description: '',
            shortDescription: '',
            categories: [],
            tags: [],
            level: 'Beginner',
            language: 'English',
            productType: 'Self-Paced Course',
            thumbnail: '',
            previewVideo: '',
            instructors: [],
            features: [],
            learningOutcomes: [],
            prerequisites: [],
            targetAudience: [],
            
            // Pricing
            pricing: {
                isFree: true,
                price: 0,
                discountedPrice: 0,
                currency: 'INR'
            },
            
            // Settings
            settings: {
                status: 'Draft',
                enrollmentLimit: null,
                enrollmentStartDate: null,
                enrollmentEndDate: null,
                certificateEnabled: false,
                certificateTemplate: 'default',
                passingScore: 70,
                validityPeriod: {
                    value: 12,
                    unit: 'months'
                },
                accessType: 'lifetime'
            },
            
            // SEO
            seo: {
                metaTitle: '',
                metaDescription: '',
                metaKeywords: ''
            }
        },
        mode: 'onChange'
    });
    
    const { handleSubmit, reset, watch, formState: { errors, isValid } } = methods;
    
    // Load course data for edit mode
    useEffect(() => {
        if (isEditMode && courseData?.course) {
            const course = courseData.course;
            
            // Transform API data to form structure
            const formData = {
                // Basic Info
                title: course.title || '',
                slug: course.slug || '',
                description: course.description || '',
                shortDescription: course.shortDescription || '',
                categories: course.categories || [],
                tags: course.tags || [],
                level: course.level || 'Beginner',
                language: course.language || 'English',
                productType: course.productType || 'Self-Paced Course',
                thumbnail: course.thumbnail || '',
                previewVideo: course.previewVideo || '',
                instructors: course.instructors || [],
                features: course.features || [],
                learningOutcomes: course.learningOutcomes || [],
                prerequisites: course.prerequisites || [],
                targetAudience: course.targetAudience || [],
                
                // Pricing
                pricing: {
                    isFree: course.price?.priceType === 'Free',
                    price: course.price?.original || 0,
                    discountedPrice: course.price?.current || 0,
                    currency: course.price?.currency || 'INR'
                },
                
                // Settings
                settings: {
                    status: course.status || 'Draft',
                    enrollmentLimit: course.enrollmentLimit || null,
                    enrollmentStartDate: course.enrollmentStartDate || null,
                    enrollmentEndDate: course.enrollmentEndDate || null,
                    certificateEnabled: course.certificateEnabled || false,
                    certificateTemplate: course.certificateTemplate || 'default',
                    passingScore: course.passingScore || 70,
                    validityPeriod: course.validityPeriod || {
                        value: 12,
                        unit: 'months'
                    },
                    accessType: course.accessType || 'lifetime'
                },
                
                // SEO
                seo: {
                    metaTitle: course.seo?.metaTitle || '',
                    metaDescription: course.seo?.metaDescription || '',
                    metaKeywords: course.seo?.metaKeywords || ''
                }
            };
            
            reset(formData);
        }
    }, [courseData, reset, isEditMode]);
    
    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (!isEditMode) {
                dispatch(resetCourseForm());
            }
        };
    }, [dispatch, isEditMode]);
    
    // Tab configuration
    const tabs = isEditMode ? [
        {
            id: 'basic',
            label: 'Basic Information',
            icon: PiInfo,
            component: CourseBasicInfo
        },
        {
            id: 'curriculum',
            label: 'Curriculum',
            icon: PiBookOpen,
            component: null // Will redirect to curriculum builder
        },
        {
            id: 'pricing',
            label: 'Pricing',
            icon: PiCurrencyDollar,
            component: CoursePricing
        },
        {
            id: 'settings',
            label: 'Settings',
            icon: PiGear,
            component: CourseSettings
        }
    ] : [
        {
            id: 'basic',
            label: 'Basic Information',
            icon: PiInfo,
            component: CourseBasicInfo
        },
        {
            id: 'pricing',
            label: 'Pricing',
            icon: PiCurrencyDollar,
            component: CoursePricing
        },
        {
            id: 'settings',
            label: 'Settings',
            icon: PiGear,
            component: CourseSettings
        },
        {
            id: 'review',
            label: 'Review & Create',
            icon: PiCheckCircle,
            component: CourseReview
        }
    ];
    
    // Get current tab component
    const CurrentTabComponent = tabs.find(tab => tab.id === activeTab)?.component;
    
    // Handle tab navigation
    const handleTabChange = (tabId) => {
        if (tabId === 'curriculum' && isEditMode) {
            router.push(`/superadmin/courses/${courseId}/curriculum`);
            return;
        }
        setActiveTab(tabId);
    };
    
    // Handle next button
    const handleNext = () => {
        const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
        if (currentIndex < tabs.length - 1) {
            const nextTab = tabs[currentIndex + 1];
            if (nextTab.id === 'curriculum' && isEditMode) {
                router.push(`/superadmin/courses/${courseId}/curriculum`);
            } else {
                setActiveTab(nextTab.id);
            }
        }
    };
    
    // Handle previous button
    const handlePrevious = () => {
        const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
        if (currentIndex > 0) {
            setActiveTab(tabs[currentIndex - 1].id);
        }
    };
    
    // Check if tab is completed (basic validation)
    const isTabCompleted = (tabId) => {
        const formData = watch();
        
        switch (tabId) {
            case 'basic':
                return formData.title && formData.description && formData.categories.length > 0;
            case 'pricing':
                return true; // Pricing is optional
            case 'settings':
                return true; // Settings have defaults
            case 'review':
                return false; // Review tab is never "completed"
            default:
                return false;
        }
    };
    
    // Handle form submission
    const onSubmit = async (data) => {
        setIsSubmitting(true);
        
        try {
            // Validate data
            const validation = validateCourseData(data);
            if (!validation.isValid) {
                Object.entries(validation.errors).forEach(([field, error]) => {
                    toast.error(error);
                });
                setIsSubmitting(false);
                return;
            }
            
            // Transform data for API
            const courseData = transformCourseDataForAPI({
                basicInfo: {
                    title: data.title,
                    slug: data.slug,
                    description: data.description,
                    shortDescription: data.shortDescription,
                    categories: data.categories,
                    tags: data.tags,
                    level: data.level,
                    language: data.language,
                    productType: data.productType,
                    thumbnail: data.thumbnail,
                    previewVideo: data.previewVideo,
                    instructors: data.instructors,
                    features: data.features,
                    learningOutcomes: data.learningOutcomes,
                    prerequisites: data.prerequisites,
                    targetAudience: data.targetAudience
                },
                curriculum: [], // Will be handled separately
                pricing: data.pricing,
                settings: data.settings,
                seo: data.seo
            });
            
            let result;
            if (isEditMode) {
                // Update existing course
                result = await updateCourse({ id: courseId, ...courseData }).unwrap();
                toast.success('Course updated successfully!');
            } else {
                // Create new course
                result = await createCourse(courseData).unwrap();
                toast.success('Course created successfully! Now add curriculum content.');
                // Redirect to curriculum builder for new courses
                router.push(`/superadmin/courses/${result.course._id}/curriculum`);
            }
            
        } catch (error) {
            console.error('Failed to save course:', error);
            toast.error(error?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} course`);
        } finally {
            setIsSubmitting(false);
        }
    };
    
    // Handle save as draft
    const handleSaveAsDraft = async () => {
        const data = methods.getValues();
        data.settings.status = 'Draft';
        await onSubmit(data);
    };
    
    // Loading state for edit mode
    if (isEditMode && isFetchingCourse) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading course data...</p>
                </div>
            </div>
        );
    }
    
    return (
        <FormProvider {...methods}>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="py-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Link
                                        href="/superadmin/courses"
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        <PiArrowLeft size={20} />
                                    </Link>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900">
                                            {isEditMode ? 'Edit Course' : 'Create New Course'}
                                        </h1>
                                        <p className="text-sm text-gray-600 mt-1">
                                            {isEditMode 
                                                ? `Editing: ${courseData?.course?.title || 'Loading...'}` 
                                                : `Step ${tabs.findIndex(t => t.id === activeTab) + 1} of ${tabs.length}`
                                            }
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={handleSaveAsDraft}
                                        disabled={isSubmitting || isCreating || isUpdating}
                                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                                    >
                                        Save as Draft
                                    </button>
                                    <button
                                        type="button"
                                        className="flex items-center gap-2 px-4 py-2 border border-[#00906D] text-[#00906D] rounded-lg hover:bg-green-50"
                                    >
                                        <PiEye size={18} />
                                        Preview
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Progress Bar */}
                <div className="bg-white border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                            <div className="relative flex justify-between">
                                {tabs.map((tab, index) => {
                                    const Icon = tab.icon;
                                    const isActive = tab.id === activeTab;
                                    const isCompleted = isTabCompleted(tab.id);
                                    const isPast = tabs.findIndex(t => t.id === activeTab) > index;
                                    
                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            onClick={() => handleTabChange(tab.id)}
                                            className={`flex items-center gap-2 px-4 py-4 bg-white ${
                                                isActive ? 'text-[#00906D]' : 
                                                isPast || isCompleted ? 'text-gray-900' : 
                                                'text-gray-500'
                                            }`}
                                        >
                                            <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                                                isActive ? 'border-[#00906D] bg-[#00906D]' :
                                                isPast || isCompleted ? 'border-[#00906D] bg-white' :
                                                'border-gray-300 bg-white'
                                            }`}>
                                                {isCompleted && !isActive ? (
                                                    <PiCheckCircle className="text-[#00906D]" size={20} />
                                                ) : (
                                                    <Icon className={isActive ? 'text-white' : ''} size={16} />
                                                )}
                                            </div>
                                            <span className={`font-medium ${
                                                isActive ? 'block' : 'hidden lg:block'
                                            }`}>
                                                {tab.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Form Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {CurrentTabComponent && <CurrentTabComponent />}
                        
                        {/* Navigation Buttons */}
                        <div className="flex justify-between items-center mt-8">
                            <div>
                                {activeTab !== tabs[0].id && (
                                    <button
                                        type="button"
                                        onClick={handlePrevious}
                                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                    >
                                        Previous
                                    </button>
                                )}
                            </div>
                            
                            <div className="flex gap-3">
                                {(activeTab === 'review' || (isEditMode && activeTab === tabs[tabs.length - 1].id)) ? (
                                    <button
                                        type="submit"
                                        disabled={isSubmitting || isCreating || isUpdating}
                                        className="flex items-center gap-2 px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50"
                                    >
                                        {(isSubmitting || isCreating || isUpdating) ? (
                                            <>
                                                <PiSpinnerGap className="animate-spin" size={18} />
                                                {isEditMode ? 'Updating...' : 'Creating...'}
                                            </>
                                        ) : (
                                            <>
                                                <PiFloppyDisk size={18} />
                                                {isEditMode ? 'Update Course' : 'Create Course'}
                                            </>
                                        )}
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        className="px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                    >
                                        Next
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
                
                {/* Help Text */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                            <PiInfo className="text-blue-600 mt-0.5" size={20} />
                            <div className="text-sm text-blue-800">
                                <p className="font-medium">
                                    {isEditMode ? 'Tips for updating your course:' : 'Tips for creating a great course:'}
                                </p>
                                <ul className="mt-1 space-y-1">
                                    <li>• Use a clear, descriptive title that includes key keywords</li>
                                    <li>• Write a compelling description that highlights the value proposition</li>
                                    <li>• Add relevant categories and tags to improve discoverability</li>
                                    <li>• Set competitive pricing based on market research</li>
                                    <li>• Enable certificates to increase course completion rates</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </FormProvider>
    );
};

export default CourseFormPage;