// app/superadmin/test-series/create/page.js
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import {
    PiArrowLeft,
    PiFloppyDisk,
    PiSpinnerGap,
    PiListChecks,
    PiGear,
    PiCurrencyDollar,
    PiInfo,
    PiCheckCircle,
    PiWarning
} from 'react-icons/pi';

// Import section components
import TestSeriesBasicInfo from '@/components/custom/superAdmin/test-series/TestSeriesInfoSection';
import TestSeriesTests from '@/components/custom/superAdmin/test-series/TestSeriesTests';
import TestSeriesPricing from '@/components/custom/superAdmin/test-series/TestSeriesPricingSection';
import TestSeriesSettings from '@/components/custom/superAdmin/test-series/TestSeriesSettings';

// Import API hooks - make sure the path is correct
import { 
    useCreateTestSeriesMutation, 
    useUpdateTestSeriesMutation,
    useGetTestSeriesByIdQuery,
    useAddTestToSeriesMutation 
} from '@/app/lib/redux/features/test-series/testSeriesApiSlice';

// Form component that handles both create and edit modes
export const TestSeriesFormPage = ({ mode = 'create' }) => {
    const router = useRouter();
    // Extract params properly
    const params = useParams();
    const testSeriesId = params?.id;
    const isEditMode = mode === 'edit' && !!testSeriesId;
    
    const [activeTab, setActiveTab] = useState('basic');
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const testsRef = useRef(null);
    
    // API hooks
    const [createTestSeries, { isLoading: isCreating }] = useCreateTestSeriesMutation();
    const [updateTestSeries, { isLoading: isUpdating }] = useUpdateTestSeriesMutation();
    const [addTestToSeries] = useAddTestToSeriesMutation();
    
    // Fetch test series data - ensure skip is false when in edit mode
    const { 
        data: existingData, 
        isLoading: isLoadingData, 
        error: loadError,
        isError,
        isFetching 
    } = useGetTestSeriesByIdQuery(
        testSeriesId,
        { 
            skip: !isEditMode || !testSeriesId,
            refetchOnMountOrArgChange: true 
        }
    );
    
    // Form setup with comprehensive default values
    const methods = useForm({
        defaultValues: {
            // Basic Info
            title: '',
            slug: '',
            description: '',
            detailedDescription: '',
            category: '',
            subcategory: '',
            thumbnail: '',
            difficulty: 'Intermediate',
            targetExam: '',
            features: [{ text: '' }],
            tags: '',
            metaTitle: '',
            metaDescription: '',
            metaKeywords: '',
            
            // Tests
            tests: [],
            
            // Pricing
            isFree: true,
            price: 0,
            discountedPrice: 0,
            currency: { value: 'INR', label: '₹ INR (Indian Rupee)' },
            
            // Access Settings
            access: {
                type: 'lifetime',
                durationValue: 0,
                durationUnit: 'months',
                expiryDate: null
            },
            
            // Settings
            status: 'draft',
            enrollmentStartDate: null,
            enrollmentEndDate: null,
            enrollmentLimit: 0,
            
            // Test settings defaults
            settings: {
                attemptLimits: {
                    perTest: 1,
                    total: -1
                },
                validityPeriod: {
                    value: 365,
                    unit: 'days'
                },
                certificateEnabled: false,
                certificateTemplate: '',
                passingCriteria: {
                    type: 'percentage',
                    value: 60
                },
                features: {
                    detailedAnalytics: true,
                    compareWithToppers: true,
                    solutionAccess: 'after_attempt',
                    discussionForum: false,
                    leaderboard: true
                }
            }
        },
    });
    
    const { handleSubmit, watch, reset, setValue, formState: { errors, isDirty } } = methods;
    
    // Helper function for currency label
    const getCurrencyLabel = (value) => {
        const currencyMap = {
            'INR': '₹ INR (Indian Rupee)',
            'USD': '$ USD (US Dollar)',
            'EUR': '€ EUR (Euro)',
            'GBP': '£ GBP (British Pound)'
        };
        return currencyMap[value] || value;
    };
    
    // Transform test data for form
    const transformTestsForForm = (tests) => {
        if (!tests || !Array.isArray(tests)) return [];
        
        return tests.map((testItem, index) => {
            // Handle the nested test structure from API
            // The API returns: { _id, test: { _id, title, code, ... }, orderIndex, isLocked, ... }
            const testData = testItem.test;
            const testId = testData._id || testData.id;
            
            return {
                _id: testId,
                title: testData.title,
                code: testData.code,
                duration: testData.duration,
                totalQuestions: testData.totalQuestions,
                totalMarks: testData.totalMarks,
                difficulty: testData.difficulty,
                testType: testData.testType,
                sections: testData.sections?.length || 0,
                status: testData.status,
                category: testData.category,
                order: testItem.orderIndex || index + 1,
                isLocked: testItem.isLocked || false,
                unlockDate: testItem.unlockDate,
                expiryDate: testItem.dueDate,
                isMandatory: testItem.isMandatory || false,
                prerequisites: testItem.prerequisites || [],
                attemptLimit: testItem.attemptLimit || 1,
                passPercentage: testItem.passPercentage || 0,
                showResultsImmediately: testItem.showResultsImmediately !== false,
                allowReview: testItem.allowReview !== false,
                shuffleQuestions: testItem.shuffleQuestions || false,
                shuffleOptions: testItem.shuffleOptions || false,
                negativeMarking: testItem.negativeMarking || false,
                negativeMarkingValue: testItem.negativeMarkingValue || 0.25,
                isExisting: true,
                test: testData // Keep the original test data
            };
        });
    };
    
    // Load existing data for edit mode
    useEffect(() => {
        if (isEditMode && existingData?.testSeries && !isDataLoaded) {
            const series = existingData.testSeries;
            
            // Helper function to create select option from value
            const createSelectOption = (value, label) => {
                if (!value) return null;
                return { value, label: label || value };
            };

            // Transform data for form
            const formData = {
                // Basic Info
                title: series.title || '',
                slug: series.slug || '',
                description: series.description || '',
                detailedDescription: series.detailedDescription || '',
                category: createSelectOption(
                    series.category,
                    // Find label from category options to match exact option labels
                    series.category === 'frm-part-1' ? 'FRM Part I' :
                    series.category === 'frm-part-2' ? 'FRM Part II' :
                    series.category === 'cfa' ? 'CFA' :
                    series.category === 'scr' ? 'SCR' :
                    series.category === 'ca' ? 'CA' :
                    series.category === 'investment-banking' ? 'Investment Banking' :
                    series.category === 'market-risk' ? 'Market Risk' :
                    series.category === 'credit-risk' ? 'Credit Risk' :
                    series.category === 'operational-risk' ? 'Operational Risk' :
                    series.category === 'financial-modeling' ? 'Financial Modeling' :
                    series.category === 'data-science' ? 'Data Science in Finance' :
                    series.category === 'general' ? 'General' :
                    series.category
                ),
                subcategory: createSelectOption(
                    series.subcategory,
                    // Find label from subcategory options to match exact option labels
                    series.subcategory === 'mock-tests' ? 'Mock Tests Only' :
                    series.subcategory === 'full-course' ? 'Full Course Test Series' :
                    series.subcategory === 'topic-wise' ? 'Topic Wise Tests' :
                    series.subcategory === 'practice-questions' ? 'Practice Questions' :
                    series.subcategory === 'revision' ? 'Revision Test Series' :
                    series.subcategory === 'final-prep' ? 'Final Preparation' :
                    series.subcategory
                ),
                thumbnail: series.thumbnail || '',
                difficulty: createSelectOption(series.difficulty, series.difficulty),
                targetExam: createSelectOption(series.targetExam, series.targetExam),
                features: series.features?.length > 0 ?
                    series.features.map(f => ({ text: f })) : [{ text: '' }],
                tags: Array.isArray(series.tags) && series.tags.length > 0 ?
                    series.tags.join(', ') : '',
                metaTitle: series.metaTitle || '',
                metaDescription: series.metaDescription || '',
                metaKeywords: series.metaKeywords || '',
                
                // Pricing
                isFree: series.pricing?.isFree ?? true,
                price: series.pricing?.price || 0,
                discountedPrice: series.pricing?.discountedPrice || 0,
                currency: { 
                    value: series.pricing?.currency || 'INR', 
                    label: getCurrencyLabel(series.pricing?.currency || 'INR') 
                },
                
                // Tests - Transform the test data
                tests: transformTestsForForm(series.tests),
                
                // Settings
                status: series.status || 'draft',
                enrollmentStartDate: series.enrollmentStartDate ? 
                    new Date(series.enrollmentStartDate).toISOString().slice(0, 16) : null,
                enrollmentEndDate: series.enrollmentEndDate ? 
                    new Date(series.enrollmentEndDate).toISOString().slice(0, 16) : null,
                enrollmentLimit: series.enrollmentLimit || 0,
                
                // Access & Settings
                access: {
                    type: series.access?.type || 'lifetime',
                    durationValue: series.access?.durationValue || 0,
                    durationUnit: series.access?.durationUnit || 'months',
                    expiryDate: series.access?.expiryDate ?
                        new Date(series.access.expiryDate).toISOString().slice(0, 16) : null
                },
                settings: {
                    attemptLimits: series.settings?.attemptLimits || {
                        perTest: 1,
                        total: -1
                    },
                    validityPeriod: series.settings?.validityPeriod || {
                        value: 365,
                        unit: 'days'
                    },
                    certificateEnabled: series.settings?.certificateEnabled || false,
                    certificateTemplate: series.settings?.certificateTemplate || 'default',
                    passingCriteria: series.settings?.passingCriteria || {
                        type: 'percentage',
                        value: 60
                    },
                    features: series.settings?.features || {
                        detailedAnalytics: true,
                        compareWithToppers: true,
                        solutionAccess: 'after_attempt',
                        discussionForum: false,
                        leaderboard: true
                    }
                }
            };
            
            reset(formData);
            setIsDataLoaded(true);
        }
    }, [isEditMode, existingData]); // Removed reset and isDataLoaded from dependencies to prevent loops
    
    // Remove or comment out the manual fetch fallback to prevent multiple API calls
    // The RTK Query hook should handle the fetching properly now
    
    // Auto-generate slug from title
    const title = watch('title');

    // Memoize the onTestsChange callback
    const handleTestsChange = React.useCallback((tests) => {
        methods.setValue('tests', tests, {
            shouldDirty: true,
            shouldTouch: false,
            shouldValidate: false
        });
    }, [methods]);

    // Auto-update slug as user types title (only in create mode)
    useEffect(() => {
        if (title && !isEditMode) {
            const slug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
            methods.setValue('slug', slug);
        }
    }, [title, methods, isEditMode]);
    
    // Handle form submission
    const onSubmit = async (data) => {
        try {
            setIsSaving(true);
            setSaveMessage('');
                        
            // Get tests from form data
            const tests = data.tests || [];
            
            // Validate tests only for new test series
            if (!isEditMode && tests.length === 0) {
                toast.error('Please add at least one test to the series');
                setActiveTab('tests');
                setIsSaving(false);
                return;
            }
            
            // Transform data for API
            const testSeriesData = {
                ...data,
                // Extract string values from select objects
                category: data.category?.value || data.category || '',
                subcategory: data.subcategory?.value || data.subcategory || '',
                difficulty: data.difficulty?.value || data.difficulty || 'Intermediate',
                targetExam: data.targetExam?.value || data.targetExam || '',
                pricing: {
                    isFree: data.isFree,
                    price: data.isFree ? 0 : Number(data.price),
                    discountedPrice: data.isFree ? 0 : Number(data.discountedPrice),
                    currency: data.currency?.value || 'INR'
                },
                features: data.features?.filter(f => f.text?.trim()).map(f => f.text.trim()),
                // Convert tags from comma-separated string to array
                tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
                // Handle other select fields in settings
                settings: {
                    ...data.settings,
                    certificateTemplate: data.settings?.certificateTemplate?.value || data.settings?.certificateTemplate || '',
                    features: {
                        ...data.settings?.features,
                        solutionAccess: data.settings?.features?.solutionAccess?.value || data.settings?.features?.solutionAccess || 'after_attempt'
                    }
                },
                // Handle access type
                access: {
                    ...data.access,
                    type: data.access?.type?.value || data.access?.type || 'lifetime'
                },
                // Ensure status is a string
                status: data.status?.value || data.status || 'draft',
            };
            
            // Remove transformed fields but NOT tests
            delete testSeriesData.isFree;
            delete testSeriesData.price;
            delete testSeriesData.discountedPrice;
            delete testSeriesData.currency;
            // Make sure tests is not in testSeriesData yet
            delete testSeriesData.tests;
                        
            let result;
            if (isEditMode) {
                // For edit mode, include tests in the update payload
                // Remove the id from the payload since it's passed separately
                const { id, ...updateData } = {
                    ...testSeriesData,
                    // Add tests array with proper formatting
                    tests: tests.map((test, index) => ({
                        test: test._id || test.testId, // Just the test ID reference
                        orderIndex: test.order || index + 1,
                        isLocked: test.isLocked || !!test.unlockDate,
                        unlockDate: test.unlockDate || null,
                        dueDate: test.expiryDate || null,
                        // Configuration specific to this test in this series
                        isMandatory: test.isMandatory || false,
                        prerequisites: test.prerequisites || [],
                        attemptLimit: test.attemptLimit || 1,
                        passPercentage: test.passPercentage || 0,
                        showResultsImmediately: test.showResultsImmediately !== false,
                        allowReview: test.allowReview !== false,
                        shuffleQuestions: test.shuffleQuestions || false,
                        shuffleOptions: test.shuffleOptions || false,
                        negativeMarking: test.negativeMarking || false,
                        negativeMarkingValue: test.negativeMarkingValue || 0.25
                    }))
                };
                                
                // The updateTestSeries mutation expects { id, ...data }
                result = await updateTestSeries({ 
                    id: testSeriesId, 
                    ...updateData 
                }).unwrap();
                
                setSaveMessage('Test series updated successfully!');
                toast.success('Test series updated successfully!');
            } else {
                // For create mode, include tests in the initial payload
                const createPayload = {
                    ...testSeriesData,
                    tests: tests.map((test, index) => ({
                        test: test._id || test.testId, // Just the test ID reference
                        orderIndex: test.order || index + 1,
                        isLocked: test.isLocked || !!test.unlockDate,
                        unlockDate: test.unlockDate || null,
                        dueDate: test.expiryDate || null,
                        // Configuration specific to this test in this series
                        isMandatory: test.isMandatory || false,
                        prerequisites: test.prerequisites || [],
                        attemptLimit: test.attemptLimit || 1,
                        passPercentage: test.passPercentage || 0,
                        showResultsImmediately: test.showResultsImmediately !== false,
                        allowReview: test.allowReview !== false,
                        shuffleQuestions: test.shuffleQuestions || false,
                        shuffleOptions: test.shuffleOptions || false,
                        negativeMarking: test.negativeMarking || false,
                        negativeMarkingValue: test.negativeMarkingValue || 0.25
                    }))
                };
                                
                result = await createTestSeries(createPayload).unwrap();
                setSaveMessage('Test series created successfully!');
                toast.success('Test series created successfully!');
                
                // Redirect after creation
                setTimeout(() => {
                    router.push(`/superadmin/test-series`);
                }, 1500);
            }
        } catch (error) {
            console.error('Error saving test series:', error);
            console.error('Error details:', {
                data: error?.data,
                status: error?.status,
                message: error?.data?.message || error?.message
            });
            
            toast.error(error?.data?.message || error?.message || 'Failed to save test series');
            setSaveMessage('');
        } finally {
            setIsSaving(false);
        }
    };
    
    // Tab configuration
    const tabs = [
        { id: 'basic', label: 'Basic Information', icon: PiInfo },
        { id: 'tests', label: 'Tests & Configuration', icon: PiListChecks },
        { id: 'pricing', label: 'Pricing', icon: PiCurrencyDollar },
        { id: 'settings', label: 'Settings & Access', icon: PiGear }
    ];
    
    // Check if current section is valid before moving to next
    const validateSection = async (section) => {
        let fieldsToValidate = [];
        
        switch (section) {
            case 'basic':
                fieldsToValidate = ['title', 'description', 'category'];
                break;
            case 'tests':
                // Validate tests array
                const currentTests = methods.getValues('tests');
                if (!isEditMode && (!currentTests || currentTests.length === 0)) {
                    toast.error('Please add at least one test to the series');
                    return false;
                }
                return true;
            case 'pricing':
                if (!watch('isFree')) {
                    fieldsToValidate = ['price'];
                }
                break;
            case 'settings':
                fieldsToValidate = ['status'];
                break;
        }
        
        if (fieldsToValidate.length > 0) {
            return await methods.trigger(fieldsToValidate);
        }
        return true;
    };
    
    const handleTabChange = async (newTab) => {
        const currentTabIndex = tabs.findIndex(t => t.id === activeTab);
        const newTabIndex = tabs.findIndex(t => t.id === newTab);
        
        // If moving forward, validate current section
        if (newTabIndex > currentTabIndex) {
            const isValid = await validateSection(activeTab);
            if (!isValid) {
                toast.error('Please fix the errors before proceeding');
                return;
            }
        }
        
        setActiveTab(newTab);
    };
    
    // Show loading state
    if (isEditMode && isLoadingData) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading test series...</p>
                </div>
            </div>
        );
    }
    
    // Show error state
    if (isEditMode && loadError) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <PiWarning className="text-red-500 mx-auto mb-4" size={48} />
                    <p className="text-gray-600 mb-4">Failed to load test series</p>
                    <p className="text-sm text-red-600 mb-4">{loadError?.data?.message || 'Unknown error'}</p>
                    <Link
                        href="/superadmin/test-series"
                        className="text-[#00906D] hover:underline"
                    >
                        Back to Test Series
                    </Link>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b sticky top-0 z-10">
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            <Link 
                                href="/superadmin/test-series" 
                                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <PiArrowLeft className="w-5 h-5" />
                            </Link>
                            <div>
                                <h1 className="text-xl font-semibold">
                                    {isEditMode ? 'Edit Test Series' : 'Create Test Series'}
                                </h1>
                                <p className="text-sm text-gray-500">
                                    {isEditMode ? 'Update test series details' : 'Add a new test series to the platform'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            {saveMessage && (
                                <div className="flex items-center gap-2 text-green-600 text-sm">
                                    <PiCheckCircle size={20} />
                                    <span>{saveMessage}</span>
                                </div>
                            )}
                            {isDirty && !isSaving && (
                                <div className="flex items-center gap-2 text-orange-600 text-sm">
                                    <PiWarning size={20} />
                                    <span>Unsaved changes</span>
                                </div>
                            )}
                            <button
                                onClick={handleSubmit(onSubmit)}
                                disabled={isSaving || isCreating || isUpdating}
                                className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {(isSaving || isCreating || isUpdating) ? (
                                    <>
                                        <PiSpinnerGap className="w-4 h-4 animate-spin" />
                                        {isEditMode ? 'Updating...' : 'Creating...'}
                                    </>
                                ) : (
                                    <>
                                        <PiFloppyDisk className="w-4 h-4" />
                                        {isEditMode ? 'Update Test Series' : 'Create Test Series'}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Navigation Tabs */}
            <div className="bg-white border-b">
                <div className="px-4 sm:px-6 lg:px-8">
                    <nav className="flex space-x-8" aria-label="Tabs">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => handleTabChange(tab.id)}
                                    className={`
                                        py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2
                                        ${activeTab === tab.id
                                            ? 'border-[#00906D] text-[#00906D]'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }
                                    `}
                                >
                                    <Icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </div>
            
            {/* Form Content */}
            <div className="px-4 sm:px-6 lg:px-8 py-8">
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto">
                        {/* Basic Information Tab */}
                        {activeTab === 'basic' && <TestSeriesBasicInfo />}
                        
                        {/* Tests Tab */}
                        {activeTab === 'tests' && (
                            <React.Suspense fallback={<div>Loading tests...</div>}>
                                <TestSeriesTests 
                                    key={`tests-tab-${testSeriesId || 'new'}`}
                                    ref={testsRef}
                                    testSeriesId={testSeriesId}
                                    mode={mode}
                                    onTestsChange={handleTestsChange}
                                    initialTests={methods.watch('tests')}
                                />
                            </React.Suspense>
                        )}
                        
                        {/* Pricing Tab */}
                        {activeTab === 'pricing' && <TestSeriesPricing />}
                        
                        {/* Settings Tab */}
                        {activeTab === 'settings' && <TestSeriesSettings />}
                        
                        {/* Form Actions */}
                        <div className="mt-8 flex justify-between items-center">
                            <div className="flex gap-3">
                                {tabs.findIndex(t => t.id === activeTab) > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const currentIndex = tabs.findIndex(t => t.id === activeTab);
                                            setActiveTab(tabs[currentIndex - 1].id);
                                        }}
                                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                                    >
                                        Previous
                                    </button>
                                )}
                            </div>
                            
                            <div className="flex gap-3">
                                <Link
                                    href="/superadmin/test-series"
                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                                >
                                    Cancel
                                </Link>
                                
                                {tabs.findIndex(t => t.id === activeTab) < tabs.length - 1 ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const currentIndex = tabs.findIndex(t => t.id === activeTab);
                                            handleTabChange(tabs[currentIndex + 1].id);
                                        }}
                                        className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                    >
                                        Next
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={isSaving || isCreating || isUpdating}
                                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {(isSaving || isCreating || isUpdating) ? (
                                            <>
                                                <PiSpinnerGap className="w-4 h-4 animate-spin" />
                                                {isEditMode ? 'Updating...' : 'Creating...'}
                                            </>
                                        ) : (
                                            <>
                                                <PiFloppyDisk className="w-4 h-4" />
                                                {isEditMode ? 'Update Test Series' : 'Create Test Series'}
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
};

// Export the form component directly as default
export default TestSeriesFormPage;

// Also export a create page wrapper for consistency
export function CreateTestSeriesPage() {
    return <TestSeriesFormPage mode="create" />;
}