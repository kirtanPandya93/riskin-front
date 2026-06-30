'use client';

import React from 'react';
import { PiX } from 'react-icons/pi';
import LexicalDisplay from '@/components/custom/base/fields/LexicalDisplay';

const QuestionPreviewModal = ({ isOpen, onClose, question }) => {
    if (!isOpen || !question) return null;
    
    const getQuestionTypeColor = (type) => {
        switch (type) {
            case 'MCQ':
                return 'bg-blue-100 text-blue-800';
            case 'Multiple Select':
                return 'bg-purple-100 text-purple-800';
            case 'True/False':
                return 'bg-green-100 text-green-800';
            case 'Numerical':
                return 'bg-orange-100 text-orange-800';
            case 'Fill in the Blank':
                return 'bg-yellow-100 text-yellow-800';
            case 'Subjective':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    
    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy':
                return 'bg-green-100 text-green-800';
            case 'Medium':
                return 'bg-yellow-100 text-yellow-800';
            case 'Hard':
                return 'bg-red-100 text-red-800';
            case 'Expert':
                return 'bg-purple-100 text-purple-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-semibold text-gray-900">Question Preview</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                        <PiX size={24} />
                    </button>
                </div>
                
                {/* Content */}
                <div className="p-6">
                    {/* Question Meta */}
                    <div className="flex items-center gap-3 mb-6">
                        <span className={`px-3 py-1 text-sm rounded-full ${getQuestionTypeColor(question.type)}`}>
                            {question.type}
                        </span>
                        <span className={`px-3 py-1 text-sm rounded-full ${getDifficultyColor(question.difficulty)}`}>
                            {question.difficulty}
                        </span>
                        <span className="text-sm text-gray-600">
                            {question.marks || 4} marks
                        </span>
                    </div>
                    
                    {/* Subject and Topic */}
                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                        <div>
                            <span className="text-gray-600">Subject:</span>
                            <span className="ml-2 font-medium">{question.subject || 'Not specified'}</span>
                        </div>
                        <div>
                            <span className="text-gray-600">Topic:</span>
                            <span className="ml-2 font-medium">{question.topic || 'Not specified'}</span>
                        </div>
                    </div>
                    
                    {/* Question Text */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                        <div className="prose max-w-none">
                            {question.questionHtml ? (
                                <LexicalDisplay contentJsonString={question.questionHtml} />
                            ) : (
                                <p className="text-lg text-gray-900 font-medium leading-relaxed">
                                    {question.questionText}
                                </p>
                            )}
                        </div>
                        
                        {/* Question Image if exists */}
                        {question.imageUrl && (
                            <div className="mt-4">
                                <img 
                                    src={question.imageUrl} 
                                    alt="Question" 
                                    className="max-w-full h-auto rounded border"
                                />
                            </div>
                        )}
                    </div>
                    
                    {/* Answer Options/Content */}
                    <div className="space-y-4">
                        {/* MCQ Options */}
                        {question.type === 'MCQ' && question.options && (
                            <div>
                                <h4 className="text-sm font-medium text-gray-700 mb-3">Options:</h4>
                                <div className="space-y-3">
                                    {question.options.map((option, index) => (
                                        <div
                                            key={index}
                                            className={`p-4 rounded-lg border-2 transition-colors ${
                                                option.isCorrect 
                                                    ? 'border-green-500 bg-green-50' 
                                                    : 'border-gray-200 bg-white'
                                            }`}
                                        >
                                            <div className="flex items-start gap-3">
                                                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                                                    option.isCorrect 
                                                        ? 'bg-green-500 text-white' 
                                                        : 'bg-gray-200 text-gray-600'
                                                }`}>
                                                    {String.fromCharCode(65 + index)}
                                                </span>
                                                <div className="flex-1">
                                                    <div className={`text-sm ${
                                                        option.isCorrect ? 'text-green-800 font-medium' : 'text-gray-700'
                                                    }`}>
                                                        {option.textHtml ? (
                                                            <LexicalDisplay contentJsonString={option.textHtml} />
                                                        ) : (
                                                            <p>{option.text}</p>
                                                        )}
                                                    </div>
                                                    {option.explanation && (
                                                        <p className="text-xs text-gray-600 mt-2">
                                                            {option.explanation}
                                                        </p>
                                                    )}
                                                </div>
                                                {option.isCorrect && (
                                                    <span className="text-green-500 font-bold">✓</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {/* Multiple Select Options */}
                        {question.type === 'Multiple Select' && question.options && (
                            <div>
                                <h4 className="text-sm font-medium text-gray-700 mb-3">Options (Multiple Correct):</h4>
                                <div className="space-y-3">
                                    {question.options.map((option, index) => (
                                        <div
                                            key={index}
                                            className={`p-4 rounded-lg border-2 ${
                                                option.isCorrect 
                                                    ? 'border-green-500 bg-green-50' 
                                                    : 'border-gray-200 bg-white'
                                            }`}
                                        >
                                            <div className="flex items-start gap-3">
                                                <span className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center ${
                                                    option.isCorrect 
                                                        ? 'border-green-500 bg-green-500' 
                                                        : 'border-gray-300'
                                                }`}>
                                                    {option.isCorrect && (
                                                        <span className="text-white text-xs">✓</span>
                                                    )}
                                                </span>
                                                <div className="flex-1">
                                                    <div className={`text-sm ${
                                                        option.isCorrect ? 'text-green-800 font-medium' : 'text-gray-700'
                                                    }`}>
                                                        {option.textHtml ? (
                                                            <LexicalDisplay contentJsonString={option.textHtml} />
                                                        ) : (
                                                            <p>{option.text}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {/* True/False */}
                        {question.type === 'True/False' && (
                            <div>
                                <h4 className="text-sm font-medium text-gray-700 mb-3">Correct Answer:</h4>
                                <div className="p-4 bg-green-50 border-2 border-green-500 rounded-lg">
                                    <p className="text-green-800 font-medium">
                                        {question.correctAnswer ? 'True' : 'False'}
                                    </p>
                                </div>
                            </div>
                        )}
                        
                        {/* Numerical Answer */}
                        {question.type === 'Numerical' && (
                            <div>
                                <h4 className="text-sm font-medium text-gray-700 mb-3">Correct Answer:</h4>
                                <div className="p-4 bg-green-50 border-2 border-green-500 rounded-lg">
                                    <p className="text-green-800 font-medium text-lg">
                                        {question.correctAnswer}
                                    </p>
                                    {question.acceptedRange && (
                                        <p className="text-green-700 text-sm mt-1">
                                            Accepted Range: ± {question.acceptedRange}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                        
                        {/* Fill in the Blank */}
                        {question.type === 'Fill in the Blank' && question.blanks && (
                            <div>
                                <h4 className="text-sm font-medium text-gray-700 mb-3">Correct Answers:</h4>
                                <div className="space-y-2">
                                    {question.blanks.map((blank, index) => (
                                        <div key={index} className="p-3 bg-green-50 border border-green-500 rounded">
                                            <span className="text-green-800 font-medium">
                                                Blank {index + 1}: {blank.correctAnswer}
                                            </span>
                                            {blank.alternativeAnswers && blank.alternativeAnswers.length > 0 && (
                                                <p className="text-green-700 text-sm mt-1">
                                                    Also accepted: {blank.alternativeAnswers.join(', ')}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {/* Subjective */}
                        {question.type === 'Subjective' && (
                            <div>
                                <h4 className="text-sm font-medium text-gray-700 mb-3">Answer Guidelines:</h4>
                                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                    <p className="text-blue-800 text-sm">
                                        {question.answerGuidelines || 'Manual evaluation required. No specific answer key provided.'}
                                    </p>
                                    {question.maxWords && (
                                        <p className="text-blue-700 text-sm mt-2">
                                            Maximum words: {question.maxWords}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {/* Solution/Explanation */}
                    {(question.solution || question.solutionHtml) && (
                        <div className="mt-6">
                            <h4 className="text-sm font-medium text-gray-700 mb-3">Solution:</h4>
                            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                                <div className="prose max-w-none text-sm">
                                    {question.solutionHtml ? (
                                        <LexicalDisplay contentJsonString={question.solutionHtml} />
                                    ) : (
                                        <p className="text-gray-700">{question.solution}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {/* Tags */}
                    {question.tags && question.tags.length > 0 && (
                        <div className="mt-6">
                            <h4 className="text-sm font-medium text-gray-700 mb-3">Tags:</h4>
                            <div className="flex flex-wrap gap-2">
                                {question.tags.map((tag, index) => (
                                    <span 
                                        key={index}
                                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {/* Question Statistics */}
                    {question.statistics && (
                        <div className="mt-6">
                            <h4 className="text-sm font-medium text-gray-700 mb-3">Question Statistics:</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div className="text-center p-3 bg-gray-50 rounded">
                                    <div className="font-medium text-gray-900">{question.statistics.timesUsed || 0}</div>
                                    <div className="text-gray-600">Times Used</div>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded">
                                    <div className="font-medium text-gray-900">{question.statistics.avgScore || 0}%</div>
                                    <div className="text-gray-600">Avg Score</div>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded">
                                    <div className="font-medium text-gray-900">{question.statistics.avgTime || 0}s</div>
                                    <div className="text-gray-600">Avg Time</div>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded">
                                    <div className="font-medium text-gray-900">{question.statistics.difficulty || 0}%</div>
                                    <div className="text-gray-600">Difficulty</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuestionPreviewModal;