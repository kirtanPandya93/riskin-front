// components/quiz-builder/QuizSettingsStep.jsx
'use client';

import FormField from '@/components/custom/base/fields/formField';
import React, { useState } from 'react'; // Import useState
import { useFormContext, useWatch } from 'react-hook-form';
import { FaPlus, FaMinus } from 'react-icons/fa'; // Import minus icon for toggle

const QuizSettingsStep = () => {
    const { control } = useFormContext();

    // Watch feedback mode for conditional attempts field
    const feedbackMode = useWatch({
        control,
        name: 'settings.feedbackMode',
        defaultValue: 'default'
    });

    // --- Options for Select Fields ---
    const feedbackOptions = [
        { value: 'default', label: 'Default', description: 'Answers Shown After Quiz Is Finished' },
        { value: 'reveal', label: 'Reveal Mode', description: 'Show Result After The Attempt.' },
        { value: 'retry', label: 'Retry Mode', description: 'Reattempt Quiz Any Number Of Times. Define Attempts Allowed Below.' },
    ];

    const layoutOptions = [
        { value: 'paginated', label: 'Paginated (One per page)' },
        { value: 'single_page', label: 'Single Page (All questions)' },
        // Add other layout options if applicable
    ];

    const orderOptions = [
        { value: 'default', label: 'Default Order' },
        { value: 'random', label: 'Random Order' },
        // Add other sorting options if applicable (e.g., 'by_title')
    ];
    // --- End Options ---

    // State for advanced settings toggle
    const [showAdvanced, setShowAdvanced] = useState(false); // Default to closed

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Quiz Settings</h3>

            {/* --- Basic Settings --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6 items-start">
                <FormField
                    name="settings.timeLimitValue"
                    label="Time Limit (Minutes)" // Assuming minutes
                    type="number"
                    placeholder="0"
                    rules={{ min: 0, valueAsNumber: true }}
                    subLabel="Set 0 for no time limit."
                />
                <div className="mt-1 md:mt-6"> {/* Align checkbox */}
                    <FormField
                        name="settings.hideTimeDisplay"
                        label="Hide Quiz Time Display"
                        type="checkbox" // Use checkbox for simple toggle
                        defaultValue={false}
                    />
                </div>
            </div>

            <FormField
                name="settings.feedbackMode"
                label="Quiz Feedback Mode"
                type="radioGroup"
                options={feedbackOptions}
                rules={{ required: 'Please select a feedback mode.' }}
                subLabel="(Pick the quiz system's behaviour on choice based questions.)"
                labelClassName="font-semibold"
            />

            {feedbackMode === 'retry' && (
                <FormField
                    name="settings.attemptsAllowed"
                    label="Attempts Allowed (for Retry Mode)" // Clarified label
                    type="number"
                    placeholder="0 for unlimited"
                    rules={{ required: 'Attempts are required for Retry Mode', min: 0, valueAsNumber: true }}
                    subLabel="Set 0 for unlimited attempts."
                />
            )}

            <FormField
                name="settings.passingScorePercent"
                label="Passing Grade (%)"
                type="number"
                placeholder="e.g., 50"
                rules={{ required: 'Passing score is required.', min: 0, max: 100, valueAsNumber: true }}
                subLabel="Percentage score required to pass the quiz."
            />

            <FormField
                name="settings.maxQuestionsToShow"
                label="Max Questions Allowed To Answer"
                type="number"
                placeholder="e.g., 10 or 0 for all"
                rules={{ min: 0, valueAsNumber: true }}
                subLabel="Number of questions shown randomly (if Question Order is Random). Set 0 or leave blank to show all."
            />

            {/* --- Advanced Settings Section --- */}
            <div className="pt-5 border-t border-gray-200">
                <button
                    type="button"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="w-full text-left text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center justify-between"
                    aria-expanded={showAdvanced}
                    aria-controls="advanced-quiz-settings"
                >
                    <span>Advanced Settings</span>
                    {showAdvanced ? <FaMinus size={12} /> : <FaPlus size={12} />}
                </button>

                {/* Conditionally rendered advanced fields */}
                {showAdvanced && (
                    <div id="advanced-quiz-settings" className="mt-4 space-y-5 p-4  rounded-md bg-gray-50/50">

                        {/* Quiz Auto Start */}
                        <FormField
                            name="settings.quizAutoStart"
                            label="Quiz Auto Start"
                            type="switch" // Using the switch type
                            defaultValue={false}
                            subLabel="If enabled, the quiz starts automatically when the page loads."
                        />

                        {/* Question Layout & Order */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                            <FormField
                                name="settings.questionLayout"
                                label="Question Layout"
                                type="select"
                                options={layoutOptions}
                                placeholder="Select layout..."
                            // rules={{ required: 'Layout is required.' }} // Optional validation
                            />
                            <FormField
                                name="settings.questionOrder"
                                label="Questions Order"
                                type="select"
                                options={orderOptions}
                                placeholder="Select order..."
                            // rules={{ required: 'Order is required.' }} // Optional validation
                            />
                        </div>

                        {/* Hide Question Number */}
                        <FormField
                            name="settings.hideQuestionNumber"
                            label="Hide Question Number"
                            type="switch"
                            defaultValue={false}
                            subLabel="Show / hide question number during attempt."
                        />

                        {/* Character Limits */}
                        <FormField
                            name="settings.shortAnswerCharLimit"
                            label="Short Answer Characters Limit"
                            type="number"
                            placeholder="e.g., 200"
                            rules={{ min: 0, valueAsNumber: true }}
                            subLabel="Max characters for 'short answer' type questions."
                        />
                        <FormField
                            name="settings.essayCharLimit"
                            label="Open-Ended/Essay Character Limit"
                            type="number"
                            placeholder="e.g., 500"
                            rules={{ min: 0, valueAsNumber: true }}
                            subLabel="Max characters for 'open-ended/essay' type questions."
                        />

                    </div>
                )}
            </div>
        </div>
    );
};

export default QuizSettingsStep;