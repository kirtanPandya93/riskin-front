'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import {
    PiArrowLeft,
    PiFloppyDisk,
    PiEye,
    PiSpinnerGap,
    PiInfo,
    PiBookOpen,
    PiListBullets,
    PiVideo,
    PiTestTube,
    PiGear,
    PiCheckCircle,
    PiWarning,
    PiPlus
} from 'react-icons/pi';

// Import components
import CourseBuilderBasicInfo from '@/components/custom/superAdmin/course-builder/CourseBuilderBasicInfo';
import ModuleManager from '@/components/custom/superAdmin/course-builder/ModuleManager';
import CourseBuilderSettings from '@/components/custom/superAdmin/course-builder/CourseBuilderSettings';
import CourseBuilderReview from '@/components/custom/superAdmin/course-builder/CourseBuilderReview';

// Import API hooks
import { 
    useCreateCourseMutation,
    useUpdateCourseMutation,
    useGetCourseByIdQuery
} from '@/app/lib/redux/features/courses/coursesApi';

const CourseBuilderPage = () => {
    const router = useRouter();
    const params = useParams();
    const mode = params?.mode?.[0] || 'create';
    const courseId = params?.mode?.[1];
    const isEditMode = mode === 'edit' && courseId;

    const [activeTab, setActiveTab] = useState('basic');
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');
    const [previewMode, setPreviewMode] = useState(false);

    // API hooks
    const [createCourse, { isLoading: isCreating }] = useCreateCourseMutation();
    const [updateCourse, { isLoading: isUpdating }] = useUpdateCourseMutation();
    
    // Fetch course data if in edit mode
    const { 
        data: existingCourse, 
        isLoading: isLoadingCourse 
    } = useGetCourseByIdQuery(courseId, { 
        skip: !isEditMode 
    });

    // Initialize form with comprehensive structure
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
            thumbnail: '',
            previewVideo: '',
            instructors: [],
            features: [],
            learningOutcomes: [],
            prerequisites: [],
            
            // Modules with lessons and tests
            modules: [],
            
            // Pricing
            pricing: {
                isFree: false,
                price: {
                    INR: 0,
                    USD: 0
                },
                discountedPrice: {
                    INR: 0,
                    USD: 0
                }
            },
            
            // Settings
            settings: {
                status: 'draft',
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

    const { handleSubmit, watch, reset, formState: { errors, isDirty } } = methods;
    const watchedModules = watch('modules');

    // Load existing course data in edit mode
    useEffect(() => {
        if (isEditMode && existingCourse) {
            reset(existingCourse.data);
        }
    }, [isEditMode, existingCourse, reset]);

    // Auto-save functionality
    useEffect(() => {
        if (isDirty && !isSaving) {
            const autoSaveTimer = setTimeout(() => {
                handleAutoSave();
            }, 5000); // Auto-save after 5 seconds of inactivity

            return () => clearTimeout(autoSaveTimer);
        }
    }, [isDirty, watch()]);

    const handleAutoSave = async () => {
        if (isEditMode) {
            setIsSaving(true);
            setSaveMessage('Auto-saving...');
            
            try {
                const formData = methods.getValues();
                await updateCourse({ id: courseId, data: formData }).unwrap();
                setSaveMessage('Auto-saved');
                setTimeout(() => setSaveMessage(''), 3000);
            } catch (error) {
                console.error('Auto-save failed:', error);
            } finally {
                setIsSaving(false);
            }
        }
    };

    const onSubmit = async (data) => {
        try {
            // Validate modules have at least one lesson
            const invalidModules = data.modules.filter(module => 
                !module.lessons || module.lessons.length === 0
            );
            
            if (invalidModules.length > 0) {
                toast.error('Each module must have at least one lesson');
                return;
            }

            setIsSaving(true);
            
            if (isEditMode) {
                await updateCourse({ id: courseId, data }).unwrap();
                toast.success('Course updated successfully!');
            } else {
                const result = await createCourse(data).unwrap();
                toast.success('Course created successfully!');
                router.push(`/superadmin/courses/builder/edit/${result.data.id}`);
            }
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to save course');
        } finally {
            setIsSaving(false);
        }
    };

    const handlePublish = async () => {
        const formData = methods.getValues();
        formData.settings.status = 'published';
        await onSubmit(formData);
    };

    const handlePreview = () => {
        setPreviewMode(!previewMode);
    };

    // Tab configuration
    const tabs = [
        { 
            id: 'basic', 
            label: 'Basic Info', 
            icon: PiInfo,
            description: 'Course details and metadata'
        },
        { 
            id: 'modules', 
            label: 'Modules & Content', 
            icon: PiListBullets,
            description: 'Organize lessons and tests',
            badge: watchedModules?.length || 0
        },
        { 
            id: 'settings', 
            label: 'Settings', 
            icon: PiGear,
            description: 'Access and enrollment settings'
        },
        { 
            id: 'review', 
            label: 'Review & Publish', 
            icon: PiCheckCircle,
            description: 'Preview and publish course'
        }
    ];

    // Calculate course statistics
    const courseStats = {
        totalModules: watchedModules?.length || 0,
        totalLessons: watchedModules?.reduce((acc, module) => 
            acc + (module.lessons?.length || 0), 0) || 0,
        totalTests: watchedModules?.filter(module => module.test)?.length || 0,
        totalDuration: watchedModules?.reduce((acc, module) => 
            acc + (module.lessons?.reduce((lessonAcc, lesson) => 
                lessonAcc + (lesson.duration || 0), 0) || 0), 0) || 0
    };

    if (isLoadingCourse) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <PiSpinnerGap className="w-8 h-8 animate-spin text-[#00906D]" />
            </div>
        );
    }

    return (
        <FormProvider {...methods}>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b sticky top-0 z-40">
                    <div className="px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Link
                                    href="/superadmin/courses"
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    <PiArrowLeft className="w-5 h-5" />
                                </Link>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">
                                        {isEditMode ? 'Edit Course' : 'Create New Course'}
                                    </h1>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Build comprehensive courses with modules, lessons, and tests
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                {saveMessage && (
                                    <span className="text-sm text-green-600 flex items-center">
                                        <PiCheckCircle className="w-4 h-4 mr-1" />
                                        {saveMessage}
                                    </span>
                                )}
                                
                                <button
                                    onClick={handlePreview}
                                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex items-center"
                                >
                                    <PiEye className="w-4 h-4 mr-2" />
                                    Preview
                                </button>
                                
                                <button
                                    onClick={handleSubmit(onSubmit)}
                                    disabled={isCreating || isUpdating || isSaving}
                                    className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors flex items-center disabled:opacity-50"
                                >
                                    {(isCreating || isUpdating || isSaving) ? (
                                        <PiSpinnerGap className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <PiFloppyDisk className="w-4 h-4 mr-2" />
                                    )}
                                    Save Draft
                                </button>
                                
                                <button
                                    onClick={handlePublish}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                >
                                    Publish Course
                                </button>
                            </div>
                        </div>

                        {/* Course Stats Bar */}
                        <div className="mt-4 flex items-center space-x-6 text-sm">
                            <div className="flex items-center">
                                <PiListBullets className="w-4 h-4 mr-1 text-gray-500" />
                                <span className="text-gray-600">
                                    {courseStats.totalModules} Modules
                                </span>
                            </div>
                            <div className="flex items-center">
                                <PiVideo className="w-4 h-4 mr-1 text-gray-500" />
                                <span className="text-gray-600">
                                    {courseStats.totalLessons} Lessons
                                </span>
                            </div>
                            <div className="flex items-center">
                                <PiTestTube className="w-4 h-4 mr-1 text-gray-500" />
                                <span className="text-gray-600">
                                    {courseStats.totalTests} Tests
                                </span>
                            </div>
                            <div className="flex items-center">
                                <span className="text-gray-600">
                                    {Math.floor(courseStats.totalDuration / 60)}h {courseStats.totalDuration % 60}m Total
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="px-6">
                        <div className="flex space-x-8 border-b">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`pb-3 px-1 border-b-2 transition-colors flex items-center space-x-2 ${
                                        activeTab === tab.id
                                            ? 'border-[#00906D] text-[#00906D]'
                                            : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    <span className="font-medium">{tab.label}</span>
                                    {tab.badge > 0 && (
                                        <span className="ml-2 px-2 py-0.5 text-xs bg-[#00906D]/10 text-[#00906D] rounded-full">
                                            {tab.badge}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="max-w-7xl mx-auto">
                        {activeTab === 'basic' && (
                            <CourseBuilderBasicInfo />
                        )}
                        
                        {activeTab === 'modules' && (
                            <ModuleManager />
                        )}
                        
                        {activeTab === 'settings' && (
                            <CourseBuilderSettings />
                        )}
                        
                        {activeTab === 'review' && (
                            <CourseBuilderReview 
                                courseStats={courseStats}
                                onPublish={handlePublish}
                            />
                        )}
                    </div>
                </div>
            </div>
        </FormProvider>
    );
};

export default CourseBuilderPage;