// components/custom/student/test-series/QuestionPalette.js
import React from 'react';
import { 
    PiCheckCircle, 
    PiXCircle, 
    PiBookmark, 
    PiCircle,
    PiEye
} from 'react-icons/pi';

const QuestionPalette = ({
    questions = [],
    currentQuestionIndex = 0,
    answers = {},
    markedForReview = [],
    visitedQuestions = [],
    onQuestionClick,
    sectionStats,
    questionStats = { answered: 0, notAnswered: 0, markedForReview: 0, notVisited: 0 }
}) => {
    // Get question status
    const getQuestionStatus = (question, index) => {
        const isAnswered = answers[question._id];
        const isMarked = markedForReview.includes(question._id);
        const isVisited = visitedQuestions.includes(question._id);
        const isCurrent = index === currentQuestionIndex;
        
        if (isCurrent) return 'current';
        if (isAnswered && isMarked) return 'answered-marked';
        if (isAnswered) return 'answered';
        if (isMarked) return 'marked';
        if (isVisited) return 'visited';
        return 'not-visited';
    };
    
    // Get button styling based on status
    const getButtonStyle = (status) => {
        switch (status) {
            case 'current':
                return 'bg-[#00906D] text-white border-2 border-[#00906D]';
            case 'answered':
                return 'bg-green-500 text-white';
            case 'answered-marked':
                return 'bg-purple-500 text-white';
            case 'marked':
                return 'bg-orange-500 text-white';
            case 'visited':
                return 'bg-gray-200 text-gray-700';
            case 'not-visited':
            default:
                return 'bg-white border border-gray-300 text-gray-700';
        }
    };
    
    // Group questions by section or create a default section
    const questionsBySections = {};
    
    if (questions && questions.length > 0) {
        questions.forEach((question, index) => {
            const sectionId = question.sectionId || 'default';
            const sectionName = question.sectionName || 'Questions';
            
            if (!questionsBySections[sectionId]) {
                questionsBySections[sectionId] = {
                    name: sectionName,
                    questions: []
                };
            }
            questionsBySections[sectionId].questions.push({ ...question, index });
        });
    } else {
        // Create empty default section if no questions
        questionsBySections['default'] = {
            name: 'Questions',
            questions: []
        };
    }
    
    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-3">Question Palette</h3>
                
                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center text-white">
                            <PiCheckCircle size={14} />
                        </div>
                        <span>Answered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-white border border-gray-300 rounded flex items-center justify-center">
                            <PiCircle size={14} />
                        </div>
                        <span>Not Answered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center text-white">
                            <PiBookmark size={14} />
                        </div>
                        <span>Marked</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-purple-500 rounded flex items-center justify-center text-white">
                            <PiCheckCircle size={14} />
                        </div>
                        <span>Answered & Marked</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
                            <PiEye size={14} />
                        </div>
                        <span>Not Visited</span>
                    </div>
                </div>
            </div>
            
            {/* Stats Summary */}
            <div className="bg-gray-50 p-3 rounded-lg mb-4">
                <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                        <span className="text-gray-600">Answered:</span>
                        <span className="ml-2 font-medium text-green-600">{questionStats.answered}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Not Answered:</span>
                        <span className="ml-2 font-medium text-red-600">{questionStats.notAnswered}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Marked:</span>
                        <span className="ml-2 font-medium text-orange-600">{questionStats.markedForReview}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Not Visited:</span>
                        <span className="ml-2 font-medium text-gray-600">{questionStats.notVisited}</span>
                    </div>
                </div>
            </div>
            
            {/* Question Grid by Sections */}
            <div className="flex-1 overflow-y-auto">
                {Object.entries(questionsBySections).map(([sectionId, section]) => (
                    <div key={sectionId} className="mb-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">
                            {section.name}
                        </h4>
                        <div className="grid grid-cols-5 gap-2">
                            {section.questions.map((question) => {
                                const status = getQuestionStatus(question, question.index);
                                return (
                                    <button
                                        key={question._id}
                                        onClick={() => onQuestionClick(question.index)}
                                        className={`
                                            w-10 h-10 rounded flex items-center justify-center text-sm font-medium
                                            transition-all hover:scale-105
                                            ${getButtonStyle(status)}
                                        `}
                                        title={`Question ${question.index + 1}`}
                                    >
                                        {question.index + 1}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuestionPalette;