'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import {
    PiArrowLeft,
    PiInfo,
    PiListBullets,
    PiCurrencyDollar,
    PiGear,
    PiCheckCircle,
    PiWarningCircle
} from 'react-icons/pi';
import { useGetCourseByIdQuery, useUpdateCourseMutation } from '@/app/lib/redux/features/courses/coursesApi';
import CourseBasicInfo from '@/components/custom/superAdmin/courses/CourseBasicInfo';
import ModuleManager from '@/components/custom/superAdmin/course-builder/ModuleManager';
import CoursePricing from '@/components/custom/superAdmin/courses/CoursePricing';
import CourseSettings from '@/components/custom/superAdmin/courses/CourseSettings';
import CourseReview from '@/components/custom/superAdmin/courses/CourseReview';

const CourseEditPage = () => {
    const params = useParams();
    const router = useRouter();
    const courseId = params.id;
    const [activeTab, setActiveTab] = useState('basic');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { data: course, isLoading, error } = useGetCourseByIdQuery(courseId);
    const [updateCourse] = useUpdateCourseMutation();

    const methods = useForm({
        defaultValues: {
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
            modules: [],
            pricing: {
                isFree: false,
                price: { INR: 0, USD: 0 },
                discountedPrice: { INR: 0, USD: 0 },
                discountValidTill: null
            },
            settings: {
                status: 'draft',
                accessType: 'lifetime',
                enrollmentLimit: null,
                enrollmentStartDate: null,
                enrollmentEndDate: null,
                courseStartDate: null,
                courseEndDate: null,
                validityPeriod: { value: 12, unit: 'months' },
                certificateEnabled: false,
                certificateTemplate: 'default',
                passingScore: 70,
                enableDiscussion: true,
                enableQA: true,
                enableProgress: true,
                enableDownloads: true,
                enableCompletionBadge: false,
                sequentialLearning: false
            },
            seo: {
                metaTitle: '',
                metaDescription: '',
                metaKeywords: []
            }
        }
    });

    // Load course data into form
    useEffect(() => {
        if (course) {
            methods.reset({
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
                modules: course.modules || [],
                pricing: course.pricing || {
                    isFree: false,
                    price: { INR: 0, USD: 0 },
                    discountedPrice: { INR: 0, USD: 0 },
                    discountValidTill: null
                },
                settings: course.settings || {
                    status: 'draft',
                    accessType: 'lifetime',
                    enrollmentLimit: null,
                    enrollmentStartDate: null,
                    enrollmentEndDate: null,
                    courseStartDate: null,
                    courseEndDate: null,
                    validityPeriod: { value: 12, unit: 'months' },
                    certificateEnabled: false,
                    certificateTemplate: 'default',
                    passingScore: 70,
                    enableDiscussion: true,
                    enableQA: true,
                    enableProgress: true,
                    enableDownloads: true,
                    enableCompletionBadge: false,
                    sequentialLearning: false
                },
                seo: course.seo || {
                    metaTitle: '',
                    metaDescription: '',
                    metaKeywords: []
                }
            });
        }
    }, [course, methods]);

    const tabs = [
        { id: 'basic', label: 'Basic Information', icon: PiInfo, component: CourseBasicInfo },
        { id: 'modules', label: 'Modules & Content', icon: PiListBullets, component: ModuleManager },
        { id: 'pricing', label: 'Pricing', icon: PiCurrencyDollar, component: CoursePricing },
        { id: 'settings', label: 'Settings', icon: PiGear, component: CourseSettings },
        { id: 'review', label: 'Review & Update', icon: PiCheckCircle, component: CourseReview }
    ];

    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
    };

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            // Prepare the data according to API specification
            const courseData = {
                ...data,
                // Ensure modules have proper structure
                modules: data.modules?.map((module, index) => ({
                    ...module,
                    order: index,
                    lessons: module.lessons?.map((lesson, lessonIndex) => ({
                        ...lesson,
                        order: lessonIndex
                    }))
                }))
            };

            await updateCourse({ id: courseId, ...courseData }).unwrap();
            toast.success('Course updated successfully!');
            router.push('/superadmin/courses');
        } catch (error) {
            console.error('Failed to update course:', error);
            toast.error(error?.data?.message || 'Failed to update course. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="p-6">
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00906D]"></div>
                </div>
            </div>
        );
    }

    if (error || !course) {
        return (
            <div className="p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <PiWarningCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                    <h3 className="text-lg font-medium text-red-900 mb-2">Course not found</h3>
                    <p className="text-sm text-red-700 mb-4">The course you&apos;re trying to edit doesn&apos;t exist or has been removed.</p>
                    <Link
                        href="/superadmin/courses"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                        <PiArrowLeft className="w-4 h-4" />
                        Back to Courses
                    </Link>
                </div>
            </div>
        );
    }

    const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="min-h-screen bg-gray-50">
                <div className="p-6">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center gap-4 mb-4">
                            <Link
                                href="/superadmin/courses"
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <PiArrowLeft className="w-5 h-5" />
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Edit Course</h1>
                                <p className="text-gray-600">Update course information and content</p>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
                        <div className="flex overflow-x-auto">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => handleTabChange(tab.id)}
                                        className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                                            activeTab === tab.id
                                                ? 'border-[#00906D] text-[#00906D] bg-[#00906D]/5'
                                                : 'border-transparent text-gray-600 hover:text-gray-900'
                                        }`}
                                    >
                                        <Icon size={20} />
                                        <span className="font-medium">{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        {ActiveComponent && <ActiveComponent />}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex justify-between items-center">
                        <button
                            type="button"
                            onClick={() => {
                                const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
                                if (currentIndex > 0) {
                                    setActiveTab(tabs[currentIndex - 1].id);
                                }
                            }}
                            className={`px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                                activeTab === 'basic' ? 'invisible' : ''
                            }`}
                        >
                            Previous
                        </button>

                        <div className="flex gap-3">
                            <Link
                                href="/superadmin/courses"
                                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </Link>
                            {activeTab === 'review' ? (
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Updating...' : 'Update Course'}
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => {
                                        const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
                                        if (currentIndex < tabs.length - 1) {
                                            setActiveTab(tabs[currentIndex + 1].id);
                                        }
                                    }}
                                    className="px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors"
                                >
                                    Next
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </form>
        </FormProvider>
    );
};

export default CourseEditPage;