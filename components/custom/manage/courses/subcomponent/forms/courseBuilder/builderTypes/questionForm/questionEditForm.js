// components/quiz-builder/QuestionEditForm.jsx
'use client';

import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useFormContext, useWatch, useFieldArray, Controller, useController } from 'react-hook-form';
import { FaPlus, FaTrash } from 'react-icons/fa';
import FormField from '@/components/custom/base/fields/formField';

// Component for rendering answer options based on question type
const AnswerOptions = ({ questionIndex, questionType, fieldPrefix, control }) => {
    const { fields: optionFields, append: appendOption, remove: removeOption } = useFieldArray({
        control,
        name: `${fieldPrefix}.options`
    });

    // Controller for managing the correct answer(s)
    // This handles single index, array of indices, or boolean
    const { field: correctAnswerField } = useController({
        name: `${fieldPrefix}.correctAnswer`,
        control,
        rules: {
            // Add required rule only if the question type needs a correct answer selected here
            required: ['single_choice', 'multiple_choice', 'true_false'].includes(questionType) ? 'Please select the correct answer(s).' : false
        }
    });

    // Add a default option when switching to single/multi choice if none exist
    useEffect(() => {
        if ((questionType === 'single_choice' || questionType === 'multiple_choice') && optionFields.length === 0) {
            appendOption({ text: '' }); // Add one empty option
        }
        // Clear options if switching away from types that use them
        else if (!['single_choice', 'multiple_choice'].includes(questionType) && optionFields.length > 0) {
            // You might want confirmation before removing existing options
            // removeOption([...Array(optionFields.length).keys()]); // Remove all options
        }
    }, [questionType, optionFields.length, appendOption, removeOption]);

    // Reset correctAnswer when type changes to avoid mismatch
    useEffect(() => {
        if (questionType === 'multiple_choice' && !Array.isArray(correctAnswerField.value)) {
            correctAnswerField.onChange([]); // Reset to empty array
        } else if (questionType === 'single_choice' && typeof correctAnswerField.value === 'boolean') {
            correctAnswerField.onChange(null); // Reset boolean from T/F
        } else if (questionType === 'true_false' && typeof correctAnswerField.value !== 'boolean') {
            correctAnswerField.onChange(null); // Reset non-boolean
        }
    }, [questionType, correctAnswerField]);


    switch (questionType) {
        case 'single_choice':
        case 'multiple_choice':
            return (
                <div className="space-y-3 mt-1">
                    <label className="block text-xs font-medium text-gray-500">
                        Input options and select the correct answer(s).
                    </label>
                    {optionFields.map((option, index) => (
                        <div key={option.id} className="flex items-center gap-2 group">
                            {/* Correct Answer Selector */}
                            <input
                                type={questionType === 'single_choice' ? 'radio' : 'checkbox'}
                                name={questionType === 'single_choice' ? `${fieldPrefix}.correctAnswerInput` : `${fieldPrefix}.options.${index}.isCorrectInput`} // Name matters for radio grouping
                                className={`form-${questionType === 'single_choice' ? 'radio' : 'checkbox'} h-4 w-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300`}
                                value={questionType === 'single_choice' ? index : undefined}
                                checked={
                                    questionType === 'single_choice'
                                        ? correctAnswerField.value === index
                                        : Array.isArray(correctAnswerField.value) && correctAnswerField.value.includes(index)
                                }
                                onChange={() => {
                                    if (questionType === 'single_choice') {
                                        correctAnswerField.onChange(index);
                                    } else {
                                        const currentAnswers = Array.isArray(correctAnswerField.value) ? correctAnswerField.value : [];
                                        const newAnswers = currentAnswers.includes(index)
                                            ? currentAnswers.filter(i => i !== index)
                                            : [...currentAnswers, index];
                                        correctAnswerField.onChange(newAnswers);
                                    }
                                }}
                            />
                            {/* Option Text Input */}
                            <FormField
                                name={`${fieldPrefix}.options.${index}.text`}
                                type="text"
                                placeholder={`Option ${index + 1}`}
                                className="flex-grow !mt-0" // Remove default margin top
                                rules={{ required: 'Option text cannot be empty' }}
                                // Remove label/sublabel props if not needed inline
                                label=""
                                subLabel=""
                            />
                            {/* Remove Option Button */}
                            {optionFields.length > 1 && (
                                <button type="button" onClick={() => removeOption(index)} className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <FaTrash size={14} />
                                </button>
                            )}
                        </div>
                    ))}
                    {/* Add Option Button */}
                    <button
                        type="button"
                        onClick={() => appendOption({ text: '' })}
                        className="mt-2 text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                        <FaPlus size={12} /> Add Option
                    </button>
                    {/* Display validation error for correct answer selection */}
                    {correctAnswerField?.error && <p className="text-red-600 text-xs mt-1">{correctAnswerField.error.message}</p>}
                </div>
            );

        case 'true_false':
            return (
                <div className="space-y-3 mt-1">
                    <label className="block text-xs font-medium text-gray-500">
                        Select the correct answer.
                    </label>
                    <div className="flex gap-4">
                        {/* Controller needed here to manage boolean state properly */}
                        <Controller
                            name={`${fieldPrefix}.correctAnswer`}
                            control={control}
                            rules={{ validate: (v) => v !== null || 'Please select True or False.' }} // Ensure a selection is made
                            render={({ field: radioField, fieldState: radioFieldState }) => (
                                <>
                                    {[true, false].map((val) => (
                                        <label key={String(val)} className={`flex items-center space-x-3 border rounded-md p-3 flex-1 cursor-pointer hover:bg-gray-50 ${radioField.value === val ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'}`}>
                                            <input
                                                type="radio"
                                                name={`${fieldPrefix}.correctAnswerInput`} // Group radios
                                                className="form-radio h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                checked={radioField.value === val}
                                                onChange={() => radioField.onChange(val)} // Set boolean value
                                            />
                                            <span className="text-sm text-gray-900">{val ? 'True' : 'False'}</span>
                                        </label>
                                    ))}
                                    {radioFieldState.error && <p className="text-red-600 text-xs mt-1 w-full">{radioFieldState.error.message}</p>}
                                </>
                            )}
                        />
                    </div>
                </div>
            );

        case 'fill_blanks': /* ... Keep placeholder or implement ... */ return <div className="mt-3 text-sm text-gray-500 italic">(Fill-in-the-blanks options UI not fully implemented)</div>;
        case 'descriptive': /* ... Keep placeholder or implement ... */ return <div className="mt-3 text-sm text-gray-500 italic">(No specific options needed for descriptive questions)</div>;

        default: return null;
    }
};
AnswerOptions.propTypes = {
    questionIndex: PropTypes.number,
    questionType: PropTypes.string,
    fieldPrefix: PropTypes.string.isRequired,
    control: PropTypes.object.isRequired,
};

// --- Main Form ---
const QuestionEditForm = ({ questionIndex, onSave, onCancel }) => {
    const { control, handleSubmit, getValues } = useFormContext();
    const isEditing = questionIndex !== null && questionIndex !== undefined;
    const fieldPrefix = `questions.${isEditing ? questionIndex : 'new_question'}`; // Use a temporary key for new questions if needed before save

    // Watch type to trigger re-render for conditional UI
    const questionType = useWatch({ control, name: `${fieldPrefix}.type` });

    // Define question types available in dropdown
    const questionTypeOptions = [
        { value: 'single_choice', label: 'Single Choice' },
        { value: 'multiple_choice', label: 'Multiple Choice' },
        { value: 'true_false', label: 'True / False' },
        // { value: 'fill_blanks', label: 'Fill In The Blanks' },
        // { value: 'descriptive', label: 'Descriptive / Essay' },
    ];

    // Wrapper function for saving: perform local validation first
    const handleSaveAttempt = () => {
        // TODO: Add specific validation logic for this question's fields if needed
        // This could involve `trigger()` specific fields within this form section
        // For now, we just call the onSave prop which might rely on parent validation or trust the data
        const currentData = getValues(fieldPrefix); // Get data for *this* question
        onSave(currentData, questionIndex); // Pass data and index (if editing) back to parent
    };


    return (
        // No nested FormProvider needed, uses context from parent
        // No <form> tag needed, parent handles submission event
        <div className="p-5 border border-gray-200 rounded-md bg-gray-50 shadow-sm space-y-5 my-4"> {/* Changed background */}
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4"> {/* Added style */}
                {isEditing ? `Edit Question ${questionIndex + 1}` : 'Add New Question'}
            </h3>

            {/* --- Core Question Fields --- */}
            <FormField
                name={`${fieldPrefix}.title`}
                label="Question"
                type="text"
                placeholder="Write your question here"
                rules={{ required: 'Question text is required.' }}
                labelClassName="font-semibold"
            />
            <FormField
                name={`${fieldPrefix}.type`}
                label="Select your question type"
                type="select"
                options={questionTypeOptions}
                rules={{ required: 'Question type is required.' }}
                labelClassName="font-semibold"
                defaultValue={questionTypeOptions[0]} // Default to first option
            />

            {/* --- Switches --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 items-center mt-2"> {/* Improved layout */}
                <FormField name={`${fieldPrefix}.answerRequired`} label="Answer Required" type="switch" defaultValue={true} />
                <FormField name={`${fieldPrefix}.randomizeOptions`} label="Randomize Options" type="switch" isDisabled={!['single_choice', 'multiple_choice'].includes(questionType)} />
            </div>

            {/* --- Points --- */}
            <FormField
                name={`${fieldPrefix}.points`}
                label="Point(s) For This Answer"
                type="number"
                placeholder="e.g., 10"
                rules={{ required: 'Points are required.', min: { value: 0, message: 'Cannot be negative.' }, valueAsNumber: true }}
                labelClassName="font-semibold"
            />

            {/* --- Optional Description --- */}
            <FormField
                name={`${fieldPrefix}.description`}
                label="Description (Optional)"
                type="lexicalEditor" // Use Lexical Editor
                placeholder="Add optional context or description for the question..."
                labelClassName="font-semibold"
            />

            {/* --- Answer Options Section --- */}
            <div className="mt-4 border-t border-gray-200 pt-4">
                {/* Pass necessary props */}
                <AnswerOptions
                    questionIndex={questionIndex}
                    questionType={questionType}
                    fieldPrefix={fieldPrefix}
                    control={control}
                />
            </div>


            {/* --- Answer Explanation --- */}
            <FormField
                name={`${fieldPrefix}.explanation`}
                label="Answer Explanation (Optional)"
                type="lexicalEditor" // Use Lexical Editor
                placeholder="Explain why the answer is correct..."
                labelClassName="font-semibold"
            />


            {/* --- Save/Cancel Buttons --- */}
            <div className="flex justify-end gap-3 pt-5 border-t border-gray-200 mt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50">
                    Cancel
                </button>
                <button
                    type="button"
                    onClick={handleSaveAttempt} // Use the wrapper for potential validation
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700"
                >
                    {isEditing ? 'Update Question' : 'Add Question'}
                </button>
            </div>
        </div>
    );
};

QuestionEditForm.propTypes = {
    questionIndex: PropTypes.number,
    onSave: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
};

export default QuestionEditForm;