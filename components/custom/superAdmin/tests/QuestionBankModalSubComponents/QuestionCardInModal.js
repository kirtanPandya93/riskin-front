
import React, { useState } from 'react';
import { 
    PiCheckCircle,
    PiCaretUp, 
    PiCaretDown,
    PiEye  
} from "react-icons/pi";

export const QuestionCard = ({ question, isSelected, onToggle, onPreview }) => {
    const [expanded, setExpanded] = useState(false);
    
    const getQuestionTypeColor = (type) => {
        const colors = {
            'MCQ': 'bg-blue-100 text-blue-800',
            'Multiple Select': 'bg-purple-100 text-purple-800',
            'True/False': 'bg-green-100 text-green-800',
            'Numerical': 'bg-orange-100 text-orange-800',
            'Fill in the Blank': 'bg-yellow-100 text-yellow-800',
            'Subjective': 'bg-red-100 text-red-800'
        };
        return colors[type] || 'bg-gray-100 text-gray-800';
    };
    
    const getDifficultyColor = (difficulty) => {
        const colors = {
            'Easy': 'text-green-600',
            'Medium': 'text-yellow-600',
            'Hard': 'text-red-600',
            'Expert': 'text-purple-600'
        };
        return colors[difficulty] || 'text-gray-600';
    };
    
    return (
        <div
            className={`border rounded-lg p-4 cursor-pointer transition-all ${
                isSelected ? 'border-[#00906D] bg-green-50' : 'border-gray-200 hover:bg-gray-50'
            }`}
        >
            <div onClick={() => onToggle(question)}>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-start gap-3">
                            <div className="mt-1">
                                {isSelected ? (
                                    <PiCheckCircle className="text-[#00906D]" size={20} />
                                ) : (
                                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                                )}
                            </div>
                            <div className="flex-1">
                                <p className="font-medium text-gray-900 mb-2">
                                    {question.questionText.substring(0, 150)}
                                    {question.questionText.length > 150 && '...'}
                                </p>
                                <div className="flex flex-wrap items-center gap-3 text-sm">
                                    <span className={`px-2 py-1 rounded text-xs ${getQuestionTypeColor(question.type)}`}>
                                        {question.type}
                                    </span>
                                    <span className={`font-medium ${getDifficultyColor(question.difficulty)}`}>
                                        {question.difficulty}
                                    </span>
                                    <span className="text-gray-600">{question.marks || 4} marks</span>
                                    {question.subject && (
                                        <span className="text-gray-600">• {question.subject}</span>
                                    )}
                                    {question.topic && (
                                        <span className="text-gray-600">• {question.topic}</span>
                                    )}
                                </div>
                                
                                {/* Tags */}
                                {question.tags && question.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {question.tags.slice(0, 3).map((tag, idx) => (
                                            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                                                {tag}
                                            </span>
                                        ))}
                                        {question.tags.length > 3 && (
                                            <span className="text-xs text-gray-500">
                                                +{question.tags.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setExpanded(!expanded);
                            }}
                            className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                            title="Quick Preview"
                        >
                            {expanded ? <PiCaretUp size={18} /> : <PiCaretDown size={18} />}
                        </button>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onPreview(question);
                            }}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                            title="Full Preview"
                        >
                            <PiEye size={18} />
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Expanded Preview */}
            {expanded && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    {/* MCQ/Multiple Select Options Preview */}
                    {(question.type === 'MCQ' || question.type === 'Multiple Select') && question.options && (
                        <div className="space-y-2">
                            <p className="text-sm font-medium text-gray-700">Options:</p>
                            {question.options.map((option, idx) => (
                                <div key={idx} className={`text-sm pl-4 ${option.isCorrect ? 'text-green-700 font-medium' : 'text-gray-600'}`}>
                                    {String.fromCharCode(65 + idx)}. {option.text}
                                    {option.isCorrect && ' ✓'}
                                </div>
                            ))}
                        </div>
                    )}
                    
                    {/* Other question type answers */}
                    {question.type === 'True/False' && (
                        <p className="text-sm text-gray-700">
                            <span className="font-medium">Correct Answer:</span> {question.correctAnswer ? 'True' : 'False'}
                        </p>
                    )}
                    
                    {question.type === 'Numerical' && (
                        <p className="text-sm text-gray-700">
                            <span className="font-medium">Correct Answer:</span> {question.correctAnswer}
                            {question.acceptedRange && ` (±${question.acceptedRange})`}
                        </p>
                    )}
                    
                    {/* Solution Preview */}
                    {question.solution && (
                        <div className="mt-3">
                            <p className="text-sm font-medium text-gray-700">Solution:</p>
                            <p className="text-sm text-gray-600 pl-4">
                                {question.solution.substring(0, 200)}
                                {question.solution.length > 200 && '...'}
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};