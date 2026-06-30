import React, { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import FormField from "@/components/custom/base/fields/formField";
import { OptionsSection } from "./OptionsSection";
import { toast } from 'react-hot-toast';

export const QuestionCreateForm = ({ onSubmit, onCancel, questionType, isEditing, editingQuestion }) => {
    // console.log(editingQuestion,'aman editingQuestion')
    const getInitialCorrectAnswer = () => {
        if (!editingQuestion) return '';

        switch (editingQuestion.type) {
            case 'True/False':
                // Ensure it's a string 'true' or 'false'
                return typeof editingQuestion.correctAnswer === 'boolean'
                    ? editingQuestion.correctAnswer.toString()
                    : (editingQuestion.correctAnswer || 'true');
            case 'Numerical':
                // Convert to string for the input field
                return editingQuestion.correctAnswer?.toString() || '';
            case 'Fill in the Blank':
                return editingQuestion.correctAnswer || '';
            case 'Subjective':
                return editingQuestion.answerGuidelines || editingQuestion.correctAnswer || '';
            default:
                return editingQuestion.correctAnswer || '';
        }
    };
    const questionMethods = useForm({
        defaultValues: editingQuestion ? {
            questionText: editingQuestion.questionText || '',
            questionHtml: editingQuestion.questionHtml || '',
            type: editingQuestion.type || questionType || 'MCQ',
            difficulty: editingQuestion.difficulty || 'Medium',
            subject: editingQuestion.subject || '',
            topic: editingQuestion.topic || '',
            marks: editingQuestion.marks || 4,
            options: editingQuestion.options || [
                { text: '', textHtml: '', isCorrect: false },
                { text: '', textHtml: '', isCorrect: false },
                { text: '', textHtml: '', isCorrect: false },
                { text: '', textHtml: '', isCorrect: false }
            ],
            correctAnswer: getInitialCorrectAnswer(),
            answerRange: editingQuestion.answerRange || { min: '', max: '' },
            maxWords: editingQuestion.maxWords || '',
            explanation: editingQuestion.explanation || editingQuestion.solution || '',
            explanationHtml: editingQuestion.explanationHtml || editingQuestion.solutionHtml || '',
            tags: editingQuestion.tags || []
        } : {
            questionText: '',
            questionHtml: '',
            type: questionType || 'MCQ',
            difficulty: 'Medium',
            subject: '',
            topic: '',
            marks: 4,
            options: [
                { text: '', textHtml: '', isCorrect: false },
                { text: '', textHtml: '', isCorrect: false },
                { text: '', textHtml: '', isCorrect: false },
                { text: '', textHtml: '', isCorrect: false }
            ],
            correctAnswer: '',
            answerRange: { min: '', max: '' },
            maxWords: '',
            explanation: '',
            explanationHtml: '',
            tags: []
        }
    });

    const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = questionMethods;

    // Watch for changes
    const questionHtml = watch('questionHtml');
    const explanationHtml = watch('explanationHtml');
    const watchedQuestionType = watch('type');
    const watchedCorrectAnswer = watch('correctAnswer'); // Add this to debug

    // Debug log
    useEffect(() => {
        console.log('Current correctAnswer value:', watchedCorrectAnswer);
        console.log('Current question type:', watchedQuestionType);
    }, [watchedCorrectAnswer, watchedQuestionType]);

    // Helper function to extract plain text from Lexical editor state
    const extractPlainTextFromLexical = (editorState) => {
        let text = '';
        const traverse = (node) => {
            if (node.type === 'text') {
                text += node.text;
            } else if (node.type === 'linebreak') {
                text += '\n';
            } else if (node.type === 'paragraph') {
                if (text.length > 0 && !text.endsWith('\n')) {
                    text += '\n';
                }
            } else if (node.type === 'formula') {
                text += `[Formula: ${node.formula || 'mathematical expression'}]`;
            }

            if (node.children) {
                node.children.forEach(child => traverse(child));
            }
        };

        if (editorState?.root?.children) {
            editorState.root.children.forEach(child => traverse(child));
        }

        return text.trim() || 'Question text';
    };

    // Extract plain text from question HTML
    useEffect(() => {
        if (questionHtml && questionHtml !== '{}' && questionHtml !== '""') {
            try {
                const editorState = JSON.parse(questionHtml);
                const plainText = extractPlainTextFromLexical(editorState);
                setValue('questionText', plainText);
            } catch (e) {
                console.error('Error extracting text from questionHtml:', e);
            }
        }
    }, [questionHtml, setValue]);

    // Extract plain text from explanation HTML
    useEffect(() => {
        if (explanationHtml && explanationHtml !== '{}' && explanationHtml !== '""') {
            try {
                const editorState = JSON.parse(explanationHtml);
                const plainText = extractPlainTextFromLexical(editorState);
                setValue('explanation', plainText);
            } catch (e) {
                console.error('Error extracting text from explanationHtml:', e);
            }
        }
    }, [explanationHtml, setValue]);

    // Update options when question type changes
    useEffect(() => {
        // Skip this effect when editing an existing question
        if (editingQuestion) return;

        const currentType = watchedQuestionType || questionType;

        if (currentType === 'MCQ' || currentType === 'Multiple Select') {
            const currentOptions = watch('options') || [];
            if (currentOptions.length === 0) {
                setValue('options', [
                    { text: '', textHtml: '', isCorrect: false },
                    { text: '', textHtml: '', isCorrect: false },
                    { text: '', textHtml: '', isCorrect: false },
                    { text: '', textHtml: '', isCorrect: false }
                ]);
            }
        } else {
            setValue('options', []);
            setValue('correctAnswer', '');
        }
    }, [watchedQuestionType, setValue, questionType, watch, editingQuestion]);

    // Handle form submission with proper event handling
    const handleFormSubmit = (data, event) => {
        // Prevent default form submission
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        // Ensure questionText is set from questionHtml if not already
        if (!data.questionText && data.questionHtml) {
            try {
                const editorState = JSON.parse(data.questionHtml);
                data.questionText = extractPlainTextFromLexical(editorState);
            } catch (e) {
                console.error('Error parsing question HTML:', e);
                toast.error('Invalid question format');
                return false;
            }
        }

        // Validate MCQ/Multiple Select has at least one correct answer
        if (data.type === 'MCQ' || data.type === 'Multiple Select') {
            const hasCorrectAnswer = data.options?.some(opt => opt.isCorrect);
            if (!hasCorrectAnswer) {
                toast.error('Please mark at least one option as correct');
                return false;
            }

            const hasEmptyOptions = data.options?.some(opt => !opt.text || opt.text.trim() === '');
            if (hasEmptyOptions) {
                toast.error('Please fill in all option texts');
                return false;
            }
        }

        // Call the parent's onSubmit
        onSubmit(data);
        return false; // Ensure no default behavior
    };

    // Option management functions
    const addOption = () => {
        const currentOptions = watch('options') || [];
        setValue('options', [...currentOptions, { text: '', textHtml: '', isCorrect: false }]);
    };

    const removeOption = (index) => {
        const currentOptions = watch('options') || [];
        setValue('options', currentOptions.filter((_, i) => i !== index));
    };

    const setCorrectOption = (index) => {
        const currentOptions = watch('options') || [];
        const currentType = watchedQuestionType || questionType;

        const updatedOptions = currentOptions.map((option, i) => ({
            ...option,
            isCorrect: currentType === 'Multiple Select'
                ? (i === index ? !option.isCorrect : option.isCorrect)
                : i === index
        }));
        setValue('options', updatedOptions);
    };

    // Wrapped submit handler
    const onSubmitHandler = (e) => {
        e.preventDefault();
        e.stopPropagation();
        handleSubmit(handleFormSubmit)(e);
    };

    return (
        <FormProvider {...questionMethods}>
            <form
                onSubmit={onSubmitHandler}
                className="space-y-6"
                noValidate
            >
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">
                        {isEditing ? 'Edit Question' : 'Create New Question'}
                    </h3>
                </div>

                {/* Question Text */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Question Text *
                    </label>
                    <FormField
                        type="lexicalEditor"
                        name="questionHtml"
                        placeholder="Enter your question text here... You can add formulas using the f(x) button"
                        rules={{
                            required: 'Question text is required',
                            validate: (value) => {
                                if (!value || value === '{}' || value === '""') {
                                    return 'Question text is required';
                                }
                                try {
                                    const editorState = JSON.parse(value);
                                    const hasContent = editorState.root?.children?.some(child => {
                                        if (child.children && child.children.length > 0) {
                                            return child.children.some(node =>
                                                (node.type === 'text' && node.text.trim() !== '') ||
                                                node.type === 'formula'
                                            );
                                        }
                                        return false;
                                    });
                                    return hasContent || 'Question text cannot be empty';
                                } catch {
                                    return 'Invalid question format';
                                }
                            }
                        }}
                    />
                    <input
                        type="hidden"
                        {...register('questionText', { required: 'Question text is required' })}
                    />
                    {errors.questionText && (
                        <p className="mt-1 text-sm text-red-600">{errors.questionText.message}</p>
                    )}
                </div>

                {/* Question Type and Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                        <select
                            {...register('type')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                        >
                            <option value="MCQ">MCQ</option>
                            <option value="Multiple Select">Multiple Select</option>
                            <option value="True/False">True/False</option>
                            <option value="Numerical">Numerical</option>
                            <option value="Fill in the Blank">Fill in the Blank</option>
                            <option value="Subjective">Subjective</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                        <select
                            {...register('difficulty')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                        >
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                        <input
                            type="text"
                            {...register('subject')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="e.g., Mathematics"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Marks</label>
                        <input
                            type="number"
                            {...register('marks', { min: 1 })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            min="1"
                            defaultValue={4}
                        />
                    </div>
                </div>

                {/* Question Type Specific Fields */}
                {(watchedQuestionType === 'MCQ' || watchedQuestionType === 'Multiple Select') && (
                    <OptionsSection
                        questionType={watchedQuestionType}
                        addOption={addOption}
                        removeOption={removeOption}
                        setCorrectOption={setCorrectOption}
                    />
                )}

                {watchedQuestionType === 'True/False' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
                        <select
                            {...register('correctAnswer')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            defaultValue={editingQuestion?.correctAnswer?.toString() || 'true'}
                        >
                            <option value="true">True</option>
                            <option value="false">False</option>
                        </select>
                    </div>
                )}

                {watchedQuestionType === 'Numerical' && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
                            <input
                                type="number"
                                step="any"
                                {...register('correctAnswer', { required: 'Correct answer is required' })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                placeholder="42"
                                defaultValue={editingQuestion?.correctAnswer || ''}
                            />
                            {errors.correctAnswer && (
                                <p className="mt-1 text-sm text-red-600">{errors.correctAnswer.message}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Accepted Range (Optional)
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <input
                                        type="number"
                                        step="any"
                                        {...register('answerRange.min')}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        placeholder="Min value"
                                        defaultValue={editingQuestion?.answerRange?.min || ''}
                                    />
                                </div>
                                <div>
                                    <input
                                        type="number"
                                        step="any"
                                        {...register('answerRange.max')}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        placeholder="Max value"
                                        defaultValue={editingQuestion?.answerRange?.max || ''}
                                    />
                                </div>
                            </div>
                            <p className="mt-1 text-xs text-gray-500">
                                Specify a range for acceptable numerical answers
                            </p>
                        </div>
                    </div>
                )}

                {watchedQuestionType === 'Fill in the Blank' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
                        <input
                            type="text"
                            {...register('correctAnswer', { required: 'Correct answer is required' })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="Enter correct answer"
                            defaultValue={editingQuestion?.correctAnswer || ''}
                        />
                        {errors.correctAnswer && (
                            <p className="mt-1 text-sm text-red-600">{errors.correctAnswer.message}</p>
                        )}
                    </div>
                )}

                {watchedQuestionType === 'Subjective' && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Answer Guidelines</label>
                            <textarea
                                {...register('correctAnswer')}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                placeholder="Provide guidelines for evaluating answers..."
                                defaultValue={editingQuestion?.answerGuidelines || editingQuestion?.correctAnswer || ''}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Maximum Words (Optional)
                            </label>
                            <input
                                type="number"
                                {...register('maxWords', { min: 1 })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                placeholder="e.g., 500"
                                defaultValue={editingQuestion?.maxWords || ''}
                                min="1"
                            />
                            <p className="mt-1 text-xs text-gray-500">
                                Set a word limit for subjective answers
                            </p>
                        </div>
                    </div>
                )}

                {/* Solution/Explanation */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Explanation (Optional)</label>
                    <FormField
                        type="lexicalEditor"
                        name="explanationHtml"
                        placeholder="Provide detailed solution or explanation... You can include formulas and diagrams"
                    />
                    <input
                        type="hidden"
                        {...register('explanation')}
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onCancel();
                        }}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onSubmitHandler}
                        className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                    >
                        {isEditing ? 'Update Question' : 'Create Question'}
                    </button>
                </div>
            </form>
        </FormProvider>
    );
};