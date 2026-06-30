// components/custom/student/test-series/TestQuestion.js
import React from 'react';
import { PiCheckCircle, PiXCircle, PiCircle } from 'react-icons/pi';
import LexicalDisplay from '@/components/custom/base/fields/LexicalDisplay';

const TestQuestion = ({ 
    question, 
    answer, 
    onAnswerSelect, 
    isReviewMode = false,
    isSubmitted = false 
}) => {
    // Handle option selection based on question type
    const handleOptionClick = (optionId) => {
        if (isSubmitted || isReviewMode) return;
        
        const qType = question.type || question.questionType;
        if (qType === 'single' || qType === 'Single Select' || qType === 'MCQ') {
            // Single choice - direct selection
            onAnswerSelect(optionId);
        } else if (qType === 'multiple' || qType === 'Multiple Select') {
            // Multiple choice - toggle selection
            const currentAnswers = Array.isArray(answer) ? answer : [];
            if (currentAnswers.includes(optionId)) {
                onAnswerSelect(currentAnswers.filter(id => id !== optionId));
            } else {
                onAnswerSelect([...currentAnswers, optionId]);
            }
        }
    };
    
    // Check if option is selected
    const isOptionSelected = (optionId) => {
        const qType = question.type || question.questionType;
        if (qType === 'single' || qType === 'Single Select' || qType === 'MCQ') {
            return answer === optionId;
        } else if (qType === 'multiple' || qType === 'Multiple Select') {
            return Array.isArray(answer) && answer.includes(optionId);
        }
        return false;
    };
    
    // Get option styling based on review mode and correctness
    const getOptionStyle = (option, isSelected) => {
        if (isReviewMode) {
            if (option.isCorrect) {
                return 'border-green-500 bg-green-50';
            } else if (isSelected && !option.isCorrect) {
                return 'border-red-500 bg-red-50';
            }
            return 'border-gray-300';
        }
        
        if (isSelected) {
            return 'border-[#00906D] bg-[#00906D]/10';
        }
        return 'border-gray-300 hover:border-gray-400';
    };
    
    // Get option icon for review mode
    const getOptionIcon = (option, isSelected) => {
        if (!isReviewMode) return null;
        
        if (option.isCorrect) {
            return <PiCheckCircle className="text-green-600" size={20} />;
        } else if (isSelected && !option.isCorrect) {
            return <PiXCircle className="text-red-600" size={20} />;
        }
        return null;
    };

    // Render question text with LexicalDisplay or fallback
    const renderQuestionText = () => {
        if (question.questionHtml && question.questionHtml.trim() !== '') {
            return <LexicalDisplay contentJsonString={question.questionHtml} />;
        }
        return (
            <div 
                className="text-lg text-gray-900 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: question.questionText || question.text }}
            />
        );
    };

    // Render option text with LexicalDisplay or fallback
    const renderOptionText = (option) => {
        if (option.textHtml && option.textHtml.trim() !== '') {
            return <LexicalDisplay contentJsonString={option.textHtml} />;
        }
        return <span className="text-gray-900">{option.text}</span>;
    };
    
    // Render based on question type
    const qType = question.type || question.questionType;
    
    switch (qType) {
        case 'Multiple Select':
        case 'MCQ':
            return (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    {/* Question Text */}
                    <div className="mb-6">
                        <div className="flex items-start gap-3 mb-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#00906D] text-white rounded-full text-sm font-medium flex-shrink-0">
                                Q
                            </span>
                            <div className="flex-1">
                                {renderQuestionText()}
                                {question.marks && (
                                    <p className="text-sm text-gray-500 mt-2">
                                        Marks: {question.marks}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* Options */}
                    <div className="space-y-3">
                        <p className="text-sm text-gray-600 mb-3">
                            {(qType === 'multiple' || qType === 'Multiple Select') 
                                ? 'Select all that apply:' 
                                : 'Choose one:'}
                        </p>
                        {question.options?.map((option, index) => {
                            const isSelected = isOptionSelected(option._id || option.id || index);
                            return (
                                <div
                                    key={option._id || option.id || index}
                                    onClick={() => handleOptionClick(option._id || option.id || index)}
                                    className={`
                                        p-4 border-2 rounded-lg cursor-pointer transition-all
                                        ${getOptionStyle(option, isSelected)}
                                        ${(isSubmitted || isReviewMode) ? 'cursor-not-allowed' : ''}
                                    `}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`
                                                w-5 h-5 rounded-full border-2 flex items-center justify-center
                                                ${isSelected ? 'border-[#00906D] bg-[#00906D]' : 'border-gray-400'}
                                            `}>
                                                {isSelected && (
                                                    <PiCircle className="text-white" size={12} />
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-700 font-medium">
                                                    {String.fromCharCode(65 + index)}.
                                                </span>
                                                {renderOptionText(option)}
                                            </div>
                                        </div>
                                        {getOptionIcon(option, isSelected)}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* Explanation in review mode */}
                    {isReviewMode && question.explanation && (
                        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-medium text-blue-900 mb-2">Explanation:</h4>
                            <div 
                                className="text-blue-800"
                                dangerouslySetInnerHTML={{ __html: question.explanation }}
                            />
                        </div>
                    )}
                </div>
            );

        case 'Numerical':
            const numericalConfig = question.numericalConfig || {};
            const decimalPlaces = numericalConfig.decimalPlaces ?? 2;
            const unit = numericalConfig.unit;
            const prefix = numericalConfig.prefix;
            const suffix = numericalConfig.suffix;
            const minValue = numericalConfig.minValue;
            const maxValue = numericalConfig.maxValue;
            const allowNegative = numericalConfig.allowNegative ?? true;

            return (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    {/* Question Text */}
                    <div className="mb-6">
                        <div className="flex items-start gap-3 mb-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#00906D] text-white rounded-full text-sm font-medium flex-shrink-0">
                                Q
                            </span>
                            <div className="flex-1">
                                {renderQuestionText()}
                                {question.marks && (
                                    <p className="text-sm text-gray-500 mt-2">
                                        Marks: {question.marks}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Numerical Input */}
                    <div className="space-y-4">
                        <p className="text-sm text-gray-600">Enter your numerical answer:</p>
                        <div className="max-w-md">
                            <div className="relative">
                                {prefix && (
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 font-medium">
                                        {prefix}
                                    </span>
                                )}
                                <input
                                    type="number"
                                    value={answer || ''}
                                    onChange={(e) => onAnswerSelect(e.target.value)}
                                    disabled={isSubmitted || isReviewMode}
                                    className={`w-full ${prefix ? 'pl-8' : 'pl-4'} ${suffix ? 'pr-12' : 'pr-4'} py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent disabled:bg-gray-50 disabled:cursor-not-allowed text-lg font-medium`}
                                    placeholder="Enter number"
                                    step={decimalPlaces > 0 ? `0.${'0'.repeat(decimalPlaces - 1)}1` : '1'}
                                    min={allowNegative ? undefined : 0}
                                />
                                {suffix && (
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 font-medium">
                                        {suffix}
                                    </span>
                                )}
                            </div>

                            {/* Instructions */}
                            <div className="mt-3 space-y-1">
                                {unit && (
                                    <p className="text-sm text-gray-600">
                                        <span className="font-medium">Unit:</span> {unit}
                                    </p>
                                )}
                                {decimalPlaces !== undefined && (
                                    <p className="text-sm text-gray-600">
                                        <span className="font-medium">Decimal places:</span> Round to {decimalPlaces} decimal place{decimalPlaces !== 1 ? 's' : ''}
                                    </p>
                                )}
                                {(minValue !== undefined || maxValue !== undefined) && (
                                    <p className="text-sm text-gray-600">
                                        <span className="font-medium">Range:</span> {
                                            minValue !== undefined && maxValue !== undefined
                                                ? `${minValue} to ${maxValue}`
                                                : minValue !== undefined
                                                    ? `≥ ${minValue}`
                                                    : `≤ ${maxValue}`
                                        }
                                    </p>
                                )}
                                {!allowNegative && (
                                    <p className="text-sm text-amber-600">
                                        <span className="font-medium">Note:</span> Only positive values allowed
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            );

        case 'True/False':
            return (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    {/* Question Text */}
                    <div className="mb-6">
                        <div className="flex items-start gap-3 mb-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#00906D] text-white rounded-full text-sm font-medium flex-shrink-0">
                                Q
                            </span>
                            <div className="flex-1">
                                {renderQuestionText()}
                                {question.marks && (
                                    <p className="text-sm text-gray-500 mt-2">
                                        Marks: {question.marks}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* True/False Options */}
                    <div className="space-y-3">
                        <p className="text-sm text-gray-600 mb-3">Select True or False:</p>
                        {['True', 'False'].map((option) => {
                            const isSelected = answer === option;
                            const isCorrect = isReviewMode && question.correctAnswer === option;
                            const isWrong = isReviewMode && isSelected && question.correctAnswer !== option;
                            
                            return (
                                <div
                                    key={option}
                                    onClick={() => !isSubmitted && !isReviewMode && onAnswerSelect(option)}
                                    className={`
                                        p-4 border-2 rounded-lg cursor-pointer transition-all
                                        ${isReviewMode 
                                            ? isCorrect 
                                                ? 'border-green-500 bg-green-50' 
                                                : isWrong 
                                                    ? 'border-red-500 bg-red-50'
                                                    : 'border-gray-300'
                                            : isSelected 
                                                ? 'border-[#00906D] bg-[#00906D]/10' 
                                                : 'border-gray-300 hover:border-gray-400'
                                        }
                                        ${(isSubmitted || isReviewMode) ? 'cursor-not-allowed' : ''}
                                    `}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`
                                                w-5 h-5 rounded-full border-2 flex items-center justify-center
                                                ${isSelected ? 'border-[#00906D] bg-[#00906D]' : 'border-gray-400'}
                                            `}>
                                                {isSelected && (
                                                    <PiCircle className="text-white" size={12} />
                                                )}
                                            </div>
                                            <span className="text-gray-900 font-medium">{option}</span>
                                        </div>
                                        {isReviewMode && (
                                            isCorrect ? (
                                                <PiCheckCircle className="text-green-600" size={20} />
                                            ) : isWrong ? (
                                                <PiXCircle className="text-red-600" size={20} />
                                            ) : null
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* Explanation in review mode */}
                    {isReviewMode && question.explanation && (
                        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-medium text-blue-900 mb-2">Explanation:</h4>
                            <div 
                                className="text-blue-800"
                                dangerouslySetInnerHTML={{ __html: question.explanation }}
                            />
                        </div>
                    )}
                </div>
            );

        case 'Fill in the Blank':
            return (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    {/* Question Text */}
                    <div className="mb-6">
                        <div className="flex items-start gap-3 mb-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#00906D] text-white rounded-full text-sm font-medium flex-shrink-0">
                                Q
                            </span>
                            <div className="flex-1">
                                {renderQuestionText()}
                                {question.marks && (
                                    <p className="text-sm text-gray-500 mt-2">
                                        Marks: {question.marks}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* Fill in the blank input */}
                    <div className="space-y-4">
                        <p className="text-sm text-gray-600">Fill in the blank:</p>
                        <div className="max-w-md">
                            <input
                                type="text"
                                value={answer || ''}
                                onChange={(e) => onAnswerSelect(e.target.value)}
                                disabled={isSubmitted || isReviewMode}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent disabled:bg-gray-50 disabled:cursor-not-allowed"
                                placeholder="Type your answer"
                            />
                        </div>
                    </div>
                    
                    {/* Show correct answer in review mode */}
                    {isReviewMode && (
                        <div className="mt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className={`p-4 rounded-lg border-2 ${
                                    answer?.toLowerCase().trim() === question.correctAnswer?.toLowerCase().trim()
                                        ? 'border-green-200 bg-green-50' 
                                        : 'border-red-200 bg-red-50'
                                }`}>
                                    <h4 className="font-medium mb-2 flex items-center gap-2">
                                        {answer?.toLowerCase().trim() === question.correctAnswer?.toLowerCase().trim() ? (
                                            <>
                                                <PiCheckCircle className="text-green-600" size={20} />
                                                Your Answer (Correct)
                                            </>
                                        ) : (
                                            <>
                                                <PiXCircle className="text-red-600" size={20} />
                                                Your Answer
                                            </>
                                        )}
                                    </h4>
                                    <p className="text-gray-700">
                                        {answer || 'Not Attempted'}
                                    </p>
                                </div>
                                
                                <div className="p-4 rounded-lg border-2 border-green-200 bg-green-50">
                                    <h4 className="font-medium mb-2 flex items-center gap-2">
                                        <PiCheckCircle className="text-green-600" size={20} />
                                        Correct Answer
                                    </h4>
                                    <p className="text-gray-700">
                                        {question.correctAnswer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            );

        case 'Subjective':
            return (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    {/* Question Text */}
                    <div className="mb-6">
                        <div className="flex items-start gap-3 mb-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#00906D] text-white rounded-full text-sm font-medium flex-shrink-0">
                                Q
                            </span>
                            <div className="flex-1">
                                {renderQuestionText()}
                                {question.marks && (
                                    <p className="text-sm text-gray-500 mt-2">
                                        Marks: {question.marks}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* Text Area */}
                    <div>
                        <textarea
                            value={answer || ''}
                            onChange={(e) => onAnswerSelect(e.target.value)}
                            disabled={isSubmitted || isReviewMode}
                            rows={8}
                            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent disabled:bg-gray-50 disabled:cursor-not-allowed"
                            placeholder="Type your answer here..."
                        />
                        {answer && (
                            <p className="text-sm text-gray-500 mt-2 text-right">
                                {answer.length} characters
                            </p>
                        )}
                    </div>
                    
                    {/* Show sample answer in review mode */}
                    {isReviewMode && question.sampleAnswer && (
                        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-medium text-blue-900 mb-2">Sample Answer:</h4>
                            <div 
                                className="text-blue-800"
                                dangerouslySetInnerHTML={{ __html: question.sampleAnswer }}
                            />
                        </div>
                    )}
                </div>
            );
            
        default:
            return (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <p className="text-gray-500">Unsupported question type: {question.type || question.questionType}</p>
                </div>
            );
    }
};

export default TestQuestion;