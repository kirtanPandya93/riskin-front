// components/quiz-builder/QuizQuestionListStep.jsx
'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { BsPencilSquare, BsTrash, BsPlus } from 'react-icons/bs';

const QuizQuestionListStep = ({ onEditQuestion, onAddQuestion }) => {
    const { control, formState: { errors } } = useFormContext();
    const { fields, append, remove, move } = useFieldArray({
        control,
        name: "questions",
    });

    const getQuestionTypeLabel = (type) => { /* ... (keep helper function) ... */ };
    const questionsError = errors?.questions?.message || errors?.questions?.root?.message;

    return (
        <div className="space-y-4">
            {fields.length > 0 ? (
                <ul className="space-y-3">
                    {fields.map((field, index) => (
                        <li key={field.id} /* useFieldArray provides stable id */
                            className="flex items-center justify-between p-3 px-4 bg-gray-50 border border-gray-200 rounded-md shadow-sm"
                        >
                            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between mr-4">
                                <span className="text-sm font-medium text-gray-800 truncate pr-4">
                                    {`Question No.${index + 1}`}{field.title ? `: ${field.title}` : ''} {/* Show title if exists */}
                                </span>
                                <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-0.5 rounded mt-1 sm:mt-0">
                                    {getQuestionTypeLabel(field.type)}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3 flex-shrink-0">
                                <button
                                    type="button"
                                    onClick={() => onEditQuestion(index)} // Pass index to edit handler
                                    title="Edit Question"
                                    className="text-blue-600 hover:text-blue-800"
                                >
                                    <BsPencilSquare size={16} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => remove(index)} // Use remove function from useFieldArray
                                    title="Delete Question"
                                    className="text-red-600 hover:text-red-800"
                                >
                                    <BsTrash size={16} />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-gray-500 text-center py-4">
                    No questions added yet.
                </p>
            )}

            {/* Add Question Button */}
            <div className="mt-5">
                <button
                    type="button"
                    onClick={onAddQuestion} // Trigger handler passed from parent
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Add Question
                    <BsPlus size={20} />
                </button>
            </div>

            {/* Error Display */}
            {questionsError && ( <p className="text-red-600 text-xs mt-2">{questionsError}</p> )}
        </div>
    );
};

QuizQuestionListStep.propTypes = {
    onEditQuestion: PropTypes.func.isRequired,
    onAddQuestion: PropTypes.func.isRequired,
};

export default QuizQuestionListStep;