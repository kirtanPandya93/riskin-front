'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
    PiWarning,
    PiListBullets
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { useCreateCourseMutation } from '@/app/lib/redux/features/courses/coursesApi';
import { resetCourseForm } from '@/app/lib/redux/features/courses/coursesSlice';
// import { validateCourseData, transformCourseDataForAPI } from '@/app/lib/utils/courseUtils';
import CourseBasicInfo from '@/components/custom/superAdmin/courses/CourseBasicInfo';
import ModuleManager from '@/components/custom/superAdmin/course-builder/ModuleManager';
import CoursePricing from '@/components/custom/superAdmin/courses/CoursePricing';
import CourseSettings from '@/components/custom/superAdmin/courses/CourseSettings';
import CourseReview from '@/components/custom/superAdmin/courses/CourseReview';

const CreateCoursePage = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('basic');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [createCourse, { isLoading: isCreating }] = useCreateCourseMutation();
    
    // Initialize form with default values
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
            
            // Modules & Content
            modules: [],
            
            // Pricing
            pricing: {
                isFree: true,
                price: { INR: 0, USD: 0 },
                discountedPrice: { INR: 0, USD: 0 },
                discountValidTill: null
            },
            
            // Settings
            settings: {
                status: 'draft',
                enrollmentLimit: null,
                enrollmentStartDate: null,
                enrollmentEndDate: null,
                courseStartDate: null,
                courseEndDate: null,
                certificateEnabled: false,
                certificateTemplate: 'default',
                passingScore: 70,
                validityPeriod: {
                    value: 12,
                    unit: 'months'
                },
                accessType: 'lifetime',
                enableDiscussion: true,
                enableQA: true,
                enableProgress: true,
                enableDownloads: true,
                enableCompletionBadge: false,
                sequentialLearning: false
            },
            
            // SEO
            seo: {
                metaTitle: '',
                metaDescription: '',
                metaKeywords: []
            }
        },
        mode: 'onChange'
    });
    
    const { handleSubmit, watch, formState: { errors, isValid } } = methods;
    
    // Cleanup on unmount
    useEffect(() => {
        return () => {
            dispatch(resetCourseForm());
        };
    }, [dispatch]);
    
    // Tab configuration
    const tabs = [
        {
            id: 'basic',
            label: 'Basic Information',
            icon: PiInfo,
            component: CourseBasicInfo
        },
        {
            id: 'modules',
            label: 'Modules & Content',
            icon: PiListBullets,
            component: ModuleManager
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
        // Validate current tab before moving
        if (tabId !== activeTab) {
            setActiveTab(tabId);
        }
    };
    
    // Handle next button
    const handleNext = () => {
        const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
        if (currentIndex < tabs.length - 1) {
            setActiveTab(tabs[currentIndex + 1].id);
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
            case 'modules':
                return formData.modules?.length > 0 && 
                       formData.modules.every(m => m.title && m.lessons?.length > 0);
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
            // Basic validation
            if (!data.title) {
                toast.error('Course title is required');
                setIsSubmitting(false);
                return;
            }
            if (!data.description) {
                toast.error('Course description is required');
                setIsSubmitting(false);
                return;
            }
            if (!data.categories || data.categories.length === 0) {
                toast.error('At least one category is required');
                setIsSubmitting(false);
                return;
            }
            
            // Prepare data for API - extract values from objects if needed
            const courseData = {
                title: data.title,
                slug: data.slug || '',
                description: data.description,
                shortDescription: data.shortDescription || '',
                categories: data.categories?.map(cat => typeof cat === 'object' ? cat.value : cat) || [],
                tags: data.tags?.map(tag => typeof tag === 'object' ? tag.value : tag) || [],
                level: typeof data.level === 'object' ? data.level.value : data.level,
                language: typeof data.language === 'object' ? data.language.value : data.language,
                productType: typeof data.productType === 'object' ? data.productType.value : data.productType,
                thumbnail: data.thumbnail || '',
                previewVideo: data.previewVideo || '',
                instructors: data.instructors || [],
                features: data.features?.filter(f => f) || [],
                learningOutcomes: data.learningOutcomes?.filter(lo => lo) || [],
                prerequisites: data.prerequisites?.filter(p => p) || [],
                targetAudience: data.targetAudience?.filter(ta => ta) || [],
                modules: data.modules?.map((module, index) => ({
                    ...module,
                    id: module.id || `module-${index}`,
                    order: index,
                    lessons: module.lessons?.map((lesson, lessonIndex) => ({
                        ...lesson,
                        id: lesson.id || `lesson-${index}-${lessonIndex}`,
                        order: lessonIndex,
                        videoType: typeof lesson.videoType === 'object' ? lesson.videoType.value : lesson.videoType
                    })) || []
                })) || [],
                pricing: {
                    ...data.pricing,
                    price: typeof data.pricing?.price === 'object' ? data.pricing.price : { INR: data.pricing?.price || 0, USD: 0 },
                    discountedPrice: typeof data.pricing?.discountedPrice === 'object' ? data.pricing.discountedPrice : { INR: data.pricing?.discountedPrice || 0, USD: 0 }
                },
                settings: {
                    ...data.settings,
                    status: typeof data.settings?.status === 'object' ? data.settings.status.value : (data.settings?.status || 'draft'),
                    accessType: typeof data.settings?.accessType === 'object' ? data.settings.accessType.value : (data.settings?.accessType || 'lifetime')
                },
                seo: {
                    ...data.seo,
                    metaKeywords: Array.isArray(data.seo?.metaKeywords) ? data.seo.metaKeywords : []
                }
            };
            
            // Log the data being sent
            console.log('Submitting course data:', courseData);
            
            // Create course
            const result = await createCourse(courseData).unwrap();
            
            console.log('Course created successfully:', result);
            toast.success('Course created successfully!');
            
            // Redirect to courses listing
            router.push('/superadmin/courses');
            
        } catch (error) {
            console.error('Failed to create course:', error);
            console.error('Error details:', error?.data);
            
            // Show more detailed error message
            if (error?.data?.error?.details) {
                error.data.error.details.forEach(detail => {
                    toast.error(`${detail.field}: ${detail.message}`);
                });
            } else if (error?.data?.error?.message) {
                toast.error(error.data.error.message);
            } else if (error?.data?.message) {
                toast.error(error.data.message);
            } else {
                toast.error('Failed to create course. Please check the console for details.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };
    
    // Handle save as draft
    const handleSaveAsDraft = async () => {
        const data = methods.getValues();
        data.settings.status = 'draft';
        await onSubmit(data);
    };
    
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
                                        <h1 className="text-2xl font-bold text-gray-900">Create New Course</h1>
                                        <p className="text-sm text-gray-600 mt-1">
                                            Step {tabs.findIndex(t => t.id === activeTab) + 1} of {tabs.length}
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={handleSaveAsDraft}
                                        disabled={isSubmitting || isCreating}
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
                                {activeTab !== 'basic' && (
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
                                {activeTab === 'review' ? (
                                    <button
                                        type="submit"
                                        disabled={isSubmitting || isCreating}
                                        className="flex items-center gap-2 px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50"
                                    >
                                        {(isSubmitting || isCreating) ? (
                                            <>
                                                <PiSpinnerGap className="animate-spin" size={18} />
                                                Creating...
                                            </>
                                        ) : (
                                            <>
                                                <PiFloppyDisk size={18} />
                                                Create Course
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
                                <p className="font-medium">Tips for creating a great course:</p>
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

export default CreateCoursePage;