'use client';

import React, { useState } from 'react';
import { useForm, FormProvider, useFieldArray } from 'react-hook-form';
import { BsX } from 'react-icons/bs';
import QuestionEditForm from './questionForm/questionEditForm';
import QuizQuestionListStep from './questionForm/QuizQuestionListStep';
import StepperUI from './questionForm/stepperUI';
import QuizInfoStep from './questionForm/QuizInfoStep';
import QuizSettingsStep from './questionForm/QuizSettingsStep';



const QuickTestBuilder = ({
    quizData,
    onSubmitQuiz,
    onClose,
    setViewMode
}) => {
    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 3;
    const [editingQuestionIndex, setEditingQuestionIndex] = useState(null);
    const [isAddingQuestion, setIsAddingQuestion] = useState(false);
    const [wasAddingNewQuestion, setWasAddingNewQuestion] = useState(false);
    const [showQuestionList, setShowQuestionList] = useState(true); 

    const methods = useForm({
        mode: 'onChange',
        defaultValues: {
            quizTitle: quizData?.title || '',
            quizSummary: quizData?.summary || '',
            questions: quizData?.questions || [],
            settings: quizData?.settings || { // Default settings
                timeLimitMinutes: 0,
                passingScorePercent: 70,
                attemptsAllowed: 0,
            },
        },
    });

    const { handleSubmit, trigger, formState: { isSubmitting, errors }, control, getValues, setError, clearErrors, resetField } = methods;

    // --- useFieldArray needs control and name ---
    const { fields, append, remove, update } = useFieldArray({
        control,
        name: "questions",
    });

    const handleNext = async () => {
        let fieldsToValidate = [];
        let isValid = true;

        if (currentStep === 1) {
            fieldsToValidate = ['quizTitle'];
        } else if (currentStep === 2) {
            if (showQuestionList) {
                const questions = getValues('questions');
                if (!questions || questions.length === 0) {
                    setError('questions', { type: 'manual', message: 'Please add at least one question.' });
                    isValid = false;
                } else {
                    clearErrors('questions');
                    isValid = true; // Allow moving to settings even if questions aren't individually validated yet
                }
            } else {
                // If editing/adding a question, 'Save & Next' shouldn't appear, use Save/Cancel in QuestionEditForm
                console.warn("Save & Next clicked while editing/adding question - this shouldn't happen");
                return; // Prevent moving steps from within QuestionEditForm via main buttons
            }
        }
        // Add validation for Step 3 if needed before final submit

        if (fieldsToValidate.length > 0) {
            isValid = await trigger(fieldsToValidate) && isValid; // Combine results
        }

        if (isValid && currentStep < totalSteps) {
            setCurrentStep(prev => prev + 1);
        } else if (isValid && currentStep === totalSteps) {
            handleSubmit(onSubmitQuiz)(); // Final submit
        }
    };

    const handleBack = () => {
        // If editing/adding question in Step 2, go back to question list first
        if (currentStep === 2 && !showQuestionList) {
            handleCancelEditAdd(); // Use the cancel function to go back to list
        } else if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };


    const showAddQuestionForm = () => {
        const defaultNewQuestion = {
            id: `new_${Date.now()}`, // Temporary ID for react key, RHF uses array index
            title: '',
            type: 'single_choice', // Default type
            points: 1,
            answerRequired: true,
            randomizeOptions: false,
            description: '',
            options: [{ text: '' }, { text: '' }], // Start with two empty options for choice types
            correctAnswer: null, // Ensure correct default based on type
            explanation: '',
            // Add other fields with defaults as needed
        };
        append(defaultNewQuestion);
        setEditingQuestionIndex(fields.length); 
        setWasAddingNewQuestion(true); 
    };

    const showEditQuestionForm = (index) => {
        setEditingQuestionIndex(index);
        setWasAddingNewQuestion(false); // Flag that we are editing
    };
    const hideQuestionForm = () => { setIsAddingQuestion(false); setEditingQuestionIndex(null); };

    // --- Save/Cancel Question Edit/Add ---
    const handleSaveQuestion = async () => {
        const fieldPrefix = `questions.${editingQuestionIndex}`;
        const fieldsToValidate = [
            `${fieldPrefix}.title`, `${fieldPrefix}.type`, `${fieldPrefix}.points`,
        ];

        const isValid = await trigger(fieldsToValidate);

        if (isValid) {
            setEditingQuestionIndex(null); // Go back to list view
            setWasAddingNewQuestion(false); // Reset flag
        } else {
            console.log('Validation failed for question at index:', editingQuestionIndex);
        }
    };

    const handleCancelEditAdd = () => {
        // If we were adding a new question, remove the placeholder item we appended
        if (wasAddingNewQuestion && editingQuestionIndex !== null) {
            remove(editingQuestionIndex);
        }
        setEditingQuestionIndex(null); // Go back to list view
        setWasAddingNewQuestion(false); // Reset flag
    };
    // --- Render Current View (List or Edit Form for Step 2) ---
    const renderStep2Content = () => {
        if (editingQuestionIndex !== null || isAddingQuestion) {
            // Pass the *actual* save handler and the cancel handler
            return (
                <QuestionEditForm
                    questionIndex={editingQuestionIndex}
                    onSave={handleSaveQuestion}
                    onCancel={hideQuestionForm}
                />
            );
        } else {
            // Pass handlers to show the edit/add form
            return (
                <QuizQuestionListStep
                    onEditQuestion={showEditQuestionForm}
                    onAddQuestion={showAddQuestionForm}
                />
            );
        }
    };



    const renderStepContent = () => {
        switch (currentStep) {
            case 1: return <QuizInfoStep />;
            case 2: return renderStep2Content(); // Use the new render function for step 2
            case 3: return <QuizSettingsStep />;
            default: return <QuizInfoStep />;
        }
    };

    // --- Determine if main nav buttons should be shown ---
    const showMainNavigation = !(currentStep === 2 && (editingQuestionIndex !== null || isAddingQuestion));


    return (
        <FormProvider {...methods}>
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
            {/* <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-200 max-w-3xl w-[100%]"> */}

                <div className="flex justify-between items-center pb-4 mb-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-800">Quiz</h2>
                    <button type="button" onClick={()=>{setViewMode('form')}} className="text-gray-400 hover:text-gray-600">
                        <BsX size={28} />
                    </button>
                </div>
                <StepperUI currentStep={currentStep} totalSteps={totalSteps} />

                <div className="mb-8 overflow-y-scroll h-[60vh]">
                    {renderStepContent()}
                </div>

                {showMainNavigation && (
                    <div className="flex justify-between items-center pt-5 border-t border-gray-200">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            disabled={isSubmitting}>Cancel</button>
                        <div className="flex gap-3">
                            <button type="button" onClick={handleBack} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={currentStep === 1 || isSubmitting}>Back</button>
                            <button type="button" onClick={handleNext} className="inline-flex justify-center px-5 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                disabled={isSubmitting} >
                                {isSubmitting ? 'Saving...' : (currentStep === totalSteps ? 'Finish & Save' : 'Save & Next')}
                            </button>
                        </div>
                    </div>
                )}
            </div>
                        </div>
        </FormProvider>
    );
};


export default QuickTestBuilder;