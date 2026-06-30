// components/custom/superAdmin/tests/TestCreateEditPage.js
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import {
    PiArrowLeft,
    PiFloppyDisk,
    PiSpinnerGap,
    PiInfo,
    PiListChecks,
    PiGear,
    PiCertificate,
    PiClockCounterClockwise
} from 'react-icons/pi';

// Import section components
import TestBasicInfo from '@/components/custom/superAdmin/tests/TestBasicInfo';
import TestQuestions from '@/components/custom/superAdmin/tests/TestQuestions';
import TestSettings from '@/components/custom/superAdmin/tests/TestSettings';
import TestMarkingScheme from '@/components/custom/superAdmin/tests/TestMarkingScheme';
import TestSchedule from '@/components/custom/superAdmin/tests/TestSchedule';

// Import API hooks
import { 
    useCreateTestMutation,
    useUpdateTestMutation,
    useGetTestByIdAdminQuery 
} from '@/app/lib/redux/features/tests/testsAPi';
import { 
    useCreateQuestionMutation,
    useBulkImportQuestionsMutation 
} from '@/app/lib/redux/features/questions/questionsApiSlice';

const TestCreateEditPage = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const params = useParams();
    const testId = params?.id;
    const seriesId = searchParams.get('seriesId');
    const isEditMode = !!testId;
    
    const [activeTab, setActiveTab] = useState('basic');
    const [sections, setSections] = useState([{
        id: '1',
        name: 'Section 1',
        questions: [],
        duration: 60,
        maxQuestions: 50
    }]);
    
    // Store all locally created questions
    const [localQuestions, setLocalQuestions] = useState({});
    
    // API mutations
    const [createTest, { isLoading: isCreating }] = useCreateTestMutation();
    const [updateTest, { isLoading: isUpdating }] = useUpdateTestMutation();
    const [createQuestion] = useCreateQuestionMutation();
    const [createBulkQuestions] = useBulkImportQuestionsMutation();
    
    // Get existing test data for edit mode
    const { data: existingTestData, isLoading: isLoadingTest } = useGetTestByIdAdminQuery(
        testId,
        { 
            skip: !isEditMode,
            // Add query parameters for edit mode
            query: { mode: 'edit' }
        }
    );
    
    const existingTest = existingTestData?.test || existingTestData;
    
    // Form setup
    const methods = useForm({
        mode: 'onChange', // Validate on change to clear errors as user types
        defaultValues: {
            // Basic Info
            title: '',
            code: '',
            description: '',
            instructions: '',
            category: '',
            testType: 'Practice',
            difficulty: 'Medium',
            duration: 180,
            totalMarks: 100,
            
            // Settings
            settings: {
                shuffleQuestions: false,
                shuffleOptions: true,
                showQuestionPalette: true,
                allowQuestionNavigation: true,
                showCalculator: false,
                enableSectionNavigation: true,
                showTimer: true,
                autoSubmit: true,
                allowReview: true,
                showSolutions: 'after_submission'
            },
            
            // Marking Scheme
            markingScheme: {
                correctAnswer: 4,
                incorrectAnswer: -1,
                unattempted: 0,
                partialMarking: false
            },
            
            // Schedule
            status: 'Draft',
            startTime: null,
            endTime: null,
            resultDate: null,
            
            // Access
            isPublic: false,
            unlocked: true,
            prerequisites: [],
            
            // Proctoring
            proctoring: {
                enabled: false,
                webcam: false,
                screen: false,
                tabSwitch: true,
                fullscreen: true
            }
        },
    });
    
    const { handleSubmit, watch, reset, formState: { errors } } = methods;
    
    // Load existing data for edit mode
    useEffect(() => {
        if (isEditMode && existingTest) {
            // Transform backend data to form format
            const formData = {
                // Basic Info
                title: existingTest.title || '',
                code: existingTest.code || '',
                description: existingTest.description || '',
                instructions: existingTest.instructions?.general || '',
                category: existingTest.category || '',
                testType: existingTest.testType || 'Practice',
                difficulty: existingTest.difficulty || 'Medium',
                duration: existingTest.duration || 180,
                totalMarks: existingTest.totalMarks || 100,
                
                // Settings
                settings: {
                    shuffleQuestions: existingTest.shuffleQuestions || false,
                    shuffleOptions: existingTest.shuffleOptions !== false,
                    showQuestionPalette: existingTest.showQuestionPalette !== false,
                    allowQuestionNavigation: existingTest.allowQuestionNavigation !== false,
                    showCalculator: existingTest.showCalculator || false,
                    enableSectionNavigation: existingTest.enableSectionNavigation !== false,
                    showTimer: existingTest.showTimer !== false,
                    autoSubmit: existingTest.autoSubmit !== false,
                    allowReview: existingTest.allowReview !== false,
                    showSolutions: existingTest.solutionReleaseMode || 'after_submission',
                    autoSaveInterval: existingTest.autoSaveInterval || 30,
                    enableBackup: existingTest.enableBackup !== false
                },

                // Marking Scheme
                markingScheme: {
                    correctAnswer: existingTest.markingScheme?.correctAnswer || existingTest.markingScheme?.correct || 4,
                    incorrectAnswer: existingTest.markingScheme?.incorrectAnswer || existingTest.markingScheme?.incorrect || -1,
                    unattempted: existingTest.markingScheme?.unattempted || 0,
                    partialMarking: existingTest.markingScheme?.partialMarking || existingTest.markingScheme?.partial || false,
                    sectionWiseMarking: existingTest.markingScheme?.sectionWiseMarking || false,
                    allowBonusMarks: existingTest.markingScheme?.allowBonusMarks || false,
                    passingPercentage: existingTest.markingScheme?.passingPercentage || existingTest.passingPercentage || 40,
                    excellencePercentage: existingTest.markingScheme?.excellencePercentage || 85
                },

                // Schedule
                status: existingTest.status || 'Draft',
                startTime: existingTest.startTime || null,
                endTime: existingTest.endTime || null,
                resultDate: existingTest.resultDate || null,
                isPublic: existingTest.isPublic || existingTest.accessMode === 'open',
                unlocked: existingTest.unlocked || false,
                maxStudents: existingTest.maxStudents || 0,
                attemptsPerStudent: existingTest.attemptsPerStudent || existingTest.maxAttempts || 1,
                timeBetweenAttempts: existingTest.timeBetweenAttempts || existingTest.retakeGap || 0,
                allowExtendedTime: existingTest.allowExtendedTime || false,
                allowAlternativeFormat: existingTest.allowAlternativeFormat || false,
                prerequisites: existingTest.prerequisites ?
                    (Array.isArray(existingTest.prerequisites) ?
                        existingTest.prerequisites.join(', ') :
                        existingTest.prerequisites) :
                    '',

                // Proctoring
                proctoring: existingTest.proctoring || {
                    enabled: existingTest.proctoringEnabled || false,
                    webcam: existingTest.proctoringConfig?.webcam || false,
                    screen: existingTest.proctoringConfig?.screen || existingTest.proctoringConfig?.screenRecord || false,
                    tabSwitch: existingTest.proctoringConfig?.tabSwitch !== undefined ? existingTest.proctoringConfig.tabSwitch : true,
                    fullscreen: existingTest.proctoringConfig?.fullscreen !== undefined ? existingTest.proctoringConfig.fullscreen : (existingTest.fullScreenMode || true)
                }
            };
            
            reset(formData);
            
            // Load sections
            if (existingTest.sections && existingTest.sections.length > 0) {
                setSections(existingTest.sections.map((section, index) => ({
                    id: section._id || `${index + 1}`,
                    name: section.name,
                    order: section.order || index + 1,
                    instructions: section.instructions || '',
                    marks: section.marks || 0,
                    questions: section.questions?.map((q, qIndex) => ({
                        questionId: typeof q === 'string' ? q : q._id,
                        question: typeof q === 'object' ? q : null,
                        order: qIndex + 1,
                        marks: existingTest.markingScheme?.correct || 4,
                        negativeMarks: Math.abs(existingTest.markingScheme?.incorrect || 1)
                    })) || [],
                    duration: section.duration || 60,
                    maxQuestions: section.maxQuestions || 50,
                    negativeMarking: {
                        enabled: section.negativeMarking?.enabled || false,
                        value: section.negativeMarking?.value || 0
                    }
                })));
            }
        }
    }, [isEditMode, existingTest, reset]);
    
    // Auto-generate test code
    const title = watch('title');
    useEffect(() => {
        if (title && !isEditMode) {
            const code = 'TEST_' + title
                .toUpperCase()
                .replace(/[^A-Z0-9]+/g, '_')
                .replace(/(^_|_$)/g, '')
                .substring(0, 10) + '_' + Date.now().toString().slice(-4);
            methods.setValue('code', code);
        }
    }, [title, methods, isEditMode]);
    
    // Calculate total marks and questions
    const calculateTestStats = () => {
        let totalQuestions = 0;
        let totalMarks = 0;
        
        sections.forEach(section => {
            section.questions.forEach(question => {
                totalQuestions++;
                totalMarks += question.marks || methods.getValues('markingScheme.correctAnswer');
            });
        });
        
        return { totalQuestions, totalMarks };
    };
    
    // Process questions and save new ones
    const processQuestions = async (sections) => {
        const processedSections = [];
        
        for (const section of sections) {
            const questionsToCreate = [];
            const questionMapping = []; // Track mapping of temp IDs to their positions
            
            // First, collect all new questions that need to be created
            section.questions.forEach((questionWrapper, index) => {
                if (questionWrapper.questionId?.startsWith('temp_')) {
                    // This is a new question stored locally
                    const localQuestion = localQuestions[questionWrapper.questionId];
                    if (localQuestion) {
                        // Add the tempId to the question object for mapping later
                        questionsToCreate.push({
                            ...localQuestion,
                            tempId: questionWrapper.questionId,
                            marks: questionWrapper.marks || methods.getValues('markingScheme.correctAnswer')
                        });
                        // Track the position and tempId
                        questionMapping.push({
                            index,
                            tempId: questionWrapper.questionId,
                            marks: questionWrapper.marks,
                            negativeMarks: questionWrapper.negativeMarks
                        });
                    }
                }
            });
            
            // Create a map to store final question IDs in order
            const finalQuestionIds = [...section.questions.map(q => q.questionId)];
            
            // Now bulk create all new questions for this section
            if (questionsToCreate.length > 0) {
                try {
                    const result = await createBulkQuestions(questionsToCreate).unwrap();
                    
                    
                    // Map temp IDs to real IDs using the response
                    if (result.importResults && result.importResults.createdQuestions) {
                        const tempIdToRealId = {};
                        
                        // Create mapping from response
                        result.importResults.createdQuestions.forEach(createdQuestion => {
                            if (createdQuestion.tempId && createdQuestion._id) {
                                tempIdToRealId[createdQuestion.tempId] = createdQuestion._id;
                            }
                        });
                        
                        
                        // Update the finalQuestionIds array with real IDs
                        questionMapping.forEach(mapping => {
                            const realId = tempIdToRealId[mapping.tempId];
                            if (realId) {
                                finalQuestionIds[mapping.index] = realId;
                            } else {
                                console.error(`No real ID found for temp ID: ${mapping.tempId}`);
                            }
                        });
                    } else if (result.questions && Array.isArray(result.questions)) {
                        // Fallback: If response format is different
                        result.questions.forEach((createdQuestion, idx) => {
                            if (idx < questionMapping.length && createdQuestion._id) {
                                const mapping = questionMapping[idx];
                                finalQuestionIds[mapping.index] = createdQuestion._id;
                            }
                        });
                    }
                    
                } catch (error) {
                    console.error('Bulk question creation failed:', error);
                    toast.error('Failed to create questions. Please try again.');
                    throw error; // Stop the test creation process
                }
            }
            
            // Filter out any remaining temp IDs (failed creations)
            const validQuestionIds = finalQuestionIds.filter(id => !id.startsWith('temp_'));
            
            if (validQuestionIds.length === 0) {
                toast.error(`No questions were successfully created for section: ${section.name}`);
                continue;
            }
            
            // Create the processed section with real question IDs
            processedSections.push({
                name: section.name,
                order: processedSections.length + 1,
                questions: validQuestionIds, // Array of ObjectIds only
                marks: section.questions.reduce((total, q) => 
                    total + (q.marks || methods.getValues('markingScheme.correctAnswer')), 0),
                duration: section.duration,
                maxQuestions: section.maxQuestions,
                instructions: section.instructions || '',
                negativeMarking: {
                    enabled: true,
                    value: Math.abs(methods.getValues('markingScheme.incorrectAnswer')) || 0.25
                }
            });
        }
        
        return processedSections;
    };
    
    // Handle form submission
    const onSubmit = async (data) => {
        try {
            // Validate sections and questions
            const hasQuestions = sections.some(section => section.questions.length > 0);
            if (!hasQuestions) {
                toast.error('Please add at least one question to the test');
                setActiveTab('questions');
                return;
            }
            
            // Validate required fields
            if (!data.category) {
                toast.error('Please select a category for the test');
                setActiveTab('basic');
                return;
            }
            
            const { totalQuestions, totalMarks } = calculateTestStats();
            
            const processedSections = await processQuestions(sections);
            
            if (processedSections.length === 0) {
                toast.error('Failed to process sections. Please try again.');
                return;
            }
            
            
            // Transform data for API to match backend Test model
            const testData = {
                title: data.title,
                code: data.code,
                description: data.description || '',
                testType: data.testType,
                difficulty: data.difficulty,
                duration: data.duration,
                category: data.category,
                testSeriesId: seriesId || null, // Only if creating from test series
                
                // Instructions - backend expects an object with 'general' field
                instructions: {
                    general: data.instructions || 'Please read all questions carefully and select the best answer.',
                    important: [],
                    sectionWise: {}
                },
                
                // Use processed sections with real question IDs
                sections: processedSections,
                
                totalQuestions,
                totalMarks,
                
                // Marking scheme
                markingScheme: {
                    correctAnswer: data.markingScheme.correctAnswer,
                    correct: data.markingScheme.correctAnswer, // Backward compatibility
                    incorrectAnswer: data.markingScheme.incorrectAnswer,
                    incorrect: data.markingScheme.incorrectAnswer, // Backward compatibility
                    unattempted: data.markingScheme.unattempted || 0,
                    partialMarking: data.markingScheme.partialMarking || false,
                    partial: data.markingScheme.partialMarking || false, // Backward compatibility
                    sectionWiseMarking: data.markingScheme.sectionWiseMarking || false,
                    allowBonusMarks: data.markingScheme.allowBonusMarks || false,
                    passingPercentage: data.markingScheme.passingPercentage || 40,
                    excellencePercentage: data.markingScheme.excellencePercentage || 85
                },
                
                // Settings
                shuffleQuestions: data.settings?.shuffleQuestions || false,
                shuffleOptions: data.settings?.shuffleOptions || true,
                showQuestionPalette: data.settings?.showQuestionPalette || true,
                allowQuestionNavigation: data.settings?.allowQuestionNavigation || true,
                autoSubmit: data.settings?.autoSubmit || true,
                showCalculator: data.settings?.showCalculator || false,
                showTimer: data.settings?.showTimer || true,
                enableSectionNavigation: data.settings?.enableSectionNavigation || true,
                allowReview: data.settings?.allowReview || true,
                autoSaveInterval: data.settings?.autoSaveInterval || 30,
                enableBackup: data.settings?.enableBackup !== undefined ? data.settings.enableBackup : true,
                
                // Status and access
                status: data.status || 'Draft',
                accessMode: data.isPublic ? 'open' : 'enrolled',
                isPublic: data.isPublic || false,
                unlocked: data.unlocked || false,

                // Time settings
                startTime: data.startTime || null,
                endTime: data.endTime || null,
                resultDate: data.resultDate || null,
                isTimeBound: true,

                // Enrollment & Attempt Limits
                maxStudents: data.maxStudents || 0,
                attemptsPerStudent: data.attemptsPerStudent || 1,
                maxAttempts: data.attemptsPerStudent || 1, // Backward compatibility
                timeBetweenAttempts: data.timeBetweenAttempts || 0,
                retakeGap: data.timeBetweenAttempts || 0, // Backward compatibility

                // Accessibility
                allowExtendedTime: data.allowExtendedTime || false,
                allowAlternativeFormat: data.allowAlternativeFormat || false,

                // Prerequisites (convert from textarea string to array if needed)
                prerequisites: data.prerequisites ?
                    (typeof data.prerequisites === 'string' ?
                        data.prerequisites.split(',').map(p => p.trim()).filter(p => p) :
                        data.prerequisites) :
                    [],

                // Passing criteria
                passingPercentage: 40, // Default

                // Solution settings
                solutionAvailable: true,
                solutionReleaseMode: data.settings?.showSolutions || 'after_attempt',
                showCorrectAnswers: true,
                showExplanations: true,
                showScoreBreakdown: true,
                showScoreAfter: 'immediate',

                // Proctoring settings
                proctoringEnabled: data.proctoring?.enabled || false,
                proctoringConfig: {
                    webcam: data.proctoring?.webcam || false,
                    screen: data.proctoring?.screen || false,
                    screenRecord: data.proctoring?.screen || false, // Alias for screen
                    tabSwitch: data.proctoring?.tabSwitch || false,
                    tabSwitchLimit: data.proctoring?.tabSwitch ? 3 : 0,
                    fullscreen: data.proctoring?.fullscreen || false
                }
            };
            
            let result;
            if (isEditMode) {
                result = await updateTest({ id: testId, ...testData }).unwrap();
                toast.success('Test updated successfully!');
                router.push(`/superadmin/tests/${testId}`);
            } else {
                result = await createTest(testData).unwrap();
                toast.success('Test created successfully!');
                
                const newTestId = result.test?._id || result._id;
                if (seriesId) {
                    router.push(`/superadmin/test-series/${seriesId}/tests`);
                } else {
                    router.push(`/superadmin/tests/${newTestId}`);
                }
            }
        } catch (error) {
            console.error('Error saving test:', error);
            toast.error(error.data?.message || error.message || 'Failed to save test');
        }
    };
    
    // Add question handler - stores locally instead of API call
    const handleAddQuestions = (questions) => {
        const newLocalQuestions = { ...localQuestions };
        
        questions.forEach(q => {
            if (q._id?.startsWith('temp_')) {
                // Store the full question object locally
                newLocalQuestions[q._id] = q;
            }
        });
        
        setLocalQuestions(newLocalQuestions);
    };
    
    // Remove question handler - removes from local storage
    const handleRemoveQuestion = (questionId) => {
        if (questionId?.startsWith('temp_')) {
            const newLocalQuestions = { ...localQuestions };
            delete newLocalQuestions[questionId];
            setLocalQuestions(newLocalQuestions);
        }
    };
    
    const tabs = [
        { id: 'basic', label: 'Basic Information', icon: PiInfo },
        { id: 'questions', label: 'Questions & Sections', icon: PiListChecks },
        { id: 'marking', label: 'Marking Scheme', icon: PiCertificate },
        { id: 'settings', label: 'Test Settings', icon: PiGear },
        { id: 'schedule', label: 'Schedule & Access', icon: PiClockCounterClockwise }
    ];
    
    // Get initial tab from query params
    useEffect(() => {
        const tabParam = searchParams.get('tab');
        if (tabParam && tabs.find(t => t.id === tabParam)) {
            setActiveTab(tabParam);
        }
    }, [searchParams]);
    
    // Validate section before moving to next
    const validateSection = async (section) => {
        let fieldsToValidate = [];
        
        switch (section) {
            case 'basic':
                fieldsToValidate = ['title', 'category', 'testType', 'difficulty', 'duration'];
                break;
            case 'marking':
                fieldsToValidate = ['markingScheme.correctAnswer'];
                break;
            case 'schedule':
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
    
    if (isEditMode && isLoadingTest) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading test data...</p>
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
                                href={
                                    isEditMode ? `/superadmin/tests/${testId}` : 
                                    seriesId ? `/superadmin/test-series/${seriesId}/tests` : 
                                    '/superadmin/tests'
                                }
                                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <PiArrowLeft className="w-5 h-5" />
                            </Link>
                            <div>
                                <h1 className="text-xl font-semibold">
                                    {isEditMode ? 'Edit Test' : 'Create Test'}
                                </h1>
                                <p className="text-sm text-gray-500">
                                    {isEditMode 
                                        ? 'Update test details and questions' 
                                        : seriesId 
                                            ? 'Add a new test to the series' 
                                            : 'Create a standalone test'
                                    }
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isCreating || isUpdating}
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {(isCreating || isUpdating) ? (
                                <>
                                    <PiSpinnerGap className="w-4 h-4 animate-spin" />
                                    {isEditMode ? 'Updating...' : 'Creating...'}
                                </>
                            ) : (
                                <>
                                    <PiFloppyDisk className="w-4 h-4" />
                                    {isEditMode ? 'Update Test' : 'Create Test'}
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Navigation Tabs */}
            <div className="bg-white border-b">
                <div className="px-4 sm:px-6 lg:px-8">
                    <nav className="flex space-x-8 overflow-x-auto" aria-label="Tabs">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => handleTabChange(tab.id)}
                                    className={`
                                        py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 whitespace-nowrap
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
                        {activeTab === 'basic' && <TestBasicInfo />}
                        
                        {/* Questions Tab */}
                        {activeTab === 'questions' && (
                            <TestQuestions 
                                sections={sections}
                                onSectionsChange={setSections}
                                localQuestions={localQuestions}
                                onAddQuestions={handleAddQuestions}
                                onRemoveQuestion={handleRemoveQuestion}
                            />
                        )}
                        
                        {/* Marking Scheme Tab */}
                        {activeTab === 'marking' && <TestMarkingScheme />}
                        
                        {/* Settings Tab */}
                        {activeTab === 'settings' && <TestSettings />}
                        
                        {/* Schedule Tab */}
                        {activeTab === 'schedule' && <TestSchedule />}
                        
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
                                    href={
                                        isEditMode ? `/superadmin/tests/${testId}` : 
                                        seriesId ? `/superadmin/test-series/${seriesId}/tests` : 
                                        '/superadmin/tests'
                                    }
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
                                        disabled={isCreating || isUpdating}
                                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {(isCreating || isUpdating) ? (
                                            <>
                                                <PiSpinnerGap className="w-4 h-4 animate-spin" />
                                                {isEditMode ? 'Updating...' : 'Creating...'}
                                            </>
                                        ) : (
                                            <>
                                                <PiFloppyDisk className="w-4 h-4" />
                                                {isEditMode ? 'Update Test' : 'Create Test'}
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

export default TestCreateEditPage;