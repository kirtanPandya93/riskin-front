'use client';

import React, { useState } from 'react';
import { 
    PiListChecks,
    PiPlus,
    PiTrash,
    PiPencilSimple,
    PiEye,
    PiDotsSixVertical,
    PiMagnifyingGlass,
    PiFunnel,
    PiBookOpen,
    PiArrowRight,
    PiArrowLeft,
    PiClock
} from 'react-icons/pi';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { toast } from 'react-hot-toast';
import QuestionBankModal from './QuestionBankModal';
import QuestionPreviewModal from './QuestionPreviewModal';

const TestQuestions = ({ sections, onSectionsChange, localQuestions, onAddQuestions, onRemoveQuestion }) => {
    const [selectedSection, setSelectedSection] = useState(0);
    const [showQuestionBank, setShowQuestionBank] = useState(false);
    const [showQuestionPreview, setShowQuestionPreview] = useState(false);
    const [previewQuestion, setPreviewQuestion] = useState(null);
    
    // Add new section
    const addSection = () => {
        const newSection = {
            id: Date.now().toString(),
            name: `Section ${sections.length + 1}`,
            questions: [],
            duration: 60,
            maxQuestions: 50
        };
        onSectionsChange([...sections, newSection]);
        setSelectedSection(sections.length);
    };
    
    // Remove section
    const removeSection = (sectionIndex) => {
        if (sections.length <= 1) {
            toast.error('At least one section is required');
            return;
        }
        
        const newSections = sections.filter((_, index) => index !== sectionIndex);
        onSectionsChange(newSections);
        
        if (selectedSection >= newSections.length) {
            setSelectedSection(newSections.length - 1);
        }
    };
    
    // Update section
    const updateSection = (sectionIndex, updates) => {
        const newSections = [...sections];
        newSections[sectionIndex] = { ...newSections[sectionIndex], ...updates };
        onSectionsChange(newSections);
    };
    
    // Add questions to section
    const addQuestionsToSection = (questions) => {
        const newSections = [...sections];
        const existingQuestionIds = new Set(
            newSections[selectedSection].questions.map(q => q.questionId)
        );
        
        const newQuestions = questions.filter(q => !existingQuestionIds.has(q._id));
        
        if (newQuestions.length === 0) {
            toast.info('Selected questions are already added to this section');
            return;
        }
        
        const formattedQuestions = newQuestions.map((q, index) => ({
            questionId: q._id,
            question: q,
            order: newSections[selectedSection].questions.length + index + 1,
            marks: 4, // Default marks
            negativeMarks: 1,
            isRequired: false
        }));
        
        newSections[selectedSection].questions = [
            ...newSections[selectedSection].questions,
            ...formattedQuestions
        ];
        
        onSectionsChange(newSections);
        
        // Notify parent about new questions to store locally
        if (onAddQuestions) {
            onAddQuestions(newQuestions);
        }
        
        toast.success(`${newQuestions.length} question(s) added to ${sections[selectedSection].name}`);
    };
    
    // Remove question from section
    const removeQuestion = (sectionIndex, questionIndex) => {
        const newSections = [...sections];
        const removedQuestion = newSections[sectionIndex].questions[questionIndex];
        
        newSections[sectionIndex].questions.splice(questionIndex, 1);
        // Reorder remaining questions
        newSections[sectionIndex].questions.forEach((q, index) => {
            q.order = index + 1;
        });
        
        onSectionsChange(newSections);
        
        // Notify parent to remove from local storage if it's a temp question
        if (onRemoveQuestion && removedQuestion.questionId?.startsWith('temp_')) {
            onRemoveQuestion(removedQuestion.questionId);
        }
        
        toast.success('Question removed from section');
    };
    
    // Update question marks
    const updateQuestionMarks = (sectionIndex, questionIndex, marks, negativeMarks) => {
        const newSections = [...sections];
        newSections[sectionIndex].questions[questionIndex] = {
            ...newSections[sectionIndex].questions[questionIndex],
            marks: parseFloat(marks) || 0,
            negativeMarks: parseFloat(negativeMarks) || 0
        };
        onSectionsChange(newSections);
    };
    
    // Handle drag end for questions
    const handleQuestionDragEnd = (result) => {
        if (!result.destination) return;
        
        const newSections = [...sections];
        const questions = [...newSections[selectedSection].questions];
        
        const [reorderedQuestion] = questions.splice(result.source.index, 1);
        questions.splice(result.destination.index, 0, reorderedQuestion);
        
        // Update order numbers
        questions.forEach((q, index) => {
            q.order = index + 1;
        });
        
        newSections[selectedSection].questions = questions;
        onSectionsChange(newSections);
    };
    
    // Preview question
    const previewQuestionHandler = (question) => {
        // Get full question data from either the question object or localQuestions
        let fullQuestion = question.question;
        
        if (!fullQuestion && question.questionId?.startsWith('temp_') && localQuestions) {
            fullQuestion = localQuestions[question.questionId];
        }
        
        if (fullQuestion) {
            setPreviewQuestion(fullQuestion);
            setShowQuestionPreview(true);
        } else {
            toast.error('Question data not found');
        }
    };
    
    // Calculate section stats
    const getSectionStats = (section) => {
        const totalQuestions = section.questions.length;
        const totalMarks = section.questions.reduce((sum, q) => sum + (q.marks || 0), 0);
        return { totalQuestions, totalMarks };
    };
    
    // Get question display text
    const getQuestionText = (questionWrapper) => {
        if (questionWrapper.question) {
            return questionWrapper.question.questionText;
        } else if (questionWrapper.questionId?.startsWith('temp_') && localQuestions) {
            const localQuestion = localQuestions[questionWrapper.questionId];
            return localQuestion?.questionText || 'Question text not found';
        }
        return 'Question text not available';
    };
    
    // Get question details
    const getQuestionDetails = (questionWrapper) => {
        let question = questionWrapper.question;
        
        if (!question && questionWrapper.questionId?.startsWith('temp_') && localQuestions) {
            question = localQuestions[questionWrapper.questionId];
        }
        
        return {
            type: question?.type || 'MCQ',
            difficulty: question?.difficulty || 'Medium',
            subject: question?.subject
        };
    };
    
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                    <PiListChecks className="text-[#00906D]" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">Questions & Sections</h2>
                </div>
                <p className="text-sm text-gray-600">
                    Organize your test into sections and add questions from the question bank
                </p>
            </div>
            
            {/* Section Tabs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="border-b p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-gray-900">Test Sections</h3>
                        <button
                            type="button"
                            onClick={addSection}
                            className="flex items-center gap-2 px-3 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] text-sm"
                        >
                            <PiPlus size={16} />
                            Add Section
                        </button>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                        {sections.map((section, index) => {
                            const stats = getSectionStats(section);
                            return (
                                <div
                                    key={section.id}
                                    className="relative group"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setSelectedSection(index)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                            selectedSection === index
                                                ? 'bg-[#00906D] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {section.name}
                                        <span className="text-xs opacity-75">
                                            ({stats.totalQuestions}Q)
                                        </span>
                                    </button>
                                    {sections.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeSection(index)}
                                            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            ×
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
                
                {/* Section Configuration */}
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Section Name
                            </label>
                            <input
                                type="text"
                                value={sections[selectedSection]?.name || ''}
                                onChange={(e) => updateSection(selectedSection, { name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Duration (minutes)
                            </label>
                            <input
                                type="number"
                                value={sections[selectedSection]?.duration || 60}
                                onChange={(e) => updateSection(selectedSection, { duration: parseInt(e.target.value) || 60 })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                min="1"
                                max="480"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Max Questions
                            </label>
                            <input
                                type="number"
                                value={sections[selectedSection]?.maxQuestions || 50}
                                onChange={(e) => updateSection(selectedSection, { maxQuestions: parseInt(e.target.value) || 50 })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                min="1"
                            />
                        </div>
                    </div>
                    
                    {/* Section Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        {(() => {
                            const stats = getSectionStats(sections[selectedSection] || { questions: [] });
                            return (
                                <>
                                    <div className="bg-blue-50 rounded-lg p-4">
                                        <div className="text-2xl font-bold text-blue-600">{stats.totalQuestions}</div>
                                        <div className="text-sm text-blue-600">Questions</div>
                                    </div>
                                    <div className="bg-green-50 rounded-lg p-4">
                                        <div className="text-2xl font-bold text-green-600">{stats.totalMarks}</div>
                                        <div className="text-sm text-green-600">Total Marks</div>
                                    </div>
                                    <div className="bg-purple-50 rounded-lg p-4">
                                        <div className="text-2xl font-bold text-purple-600">{sections[selectedSection]?.duration || 0}</div>
                                        <div className="text-sm text-purple-600">Minutes</div>
                                    </div>
                                    <div className="bg-orange-50 rounded-lg p-4">
                                        <div className="text-2xl font-bold text-orange-600">{sections[selectedSection]?.maxQuestions || 0}</div>
                                        <div className="text-sm text-orange-600">Max Questions</div>
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                    
                    {/* Add Questions Button */}
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-lg font-medium text-gray-900">
                            Questions in {sections[selectedSection]?.name}
                        </h4>
                        <button
                            type="button"
                            onClick={() => setShowQuestionBank(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                        >
                            <PiPlus size={18} />
                            Add Questions
                        </button>
                    </div>
                    
                    {/* Questions List */}
                    <div className="border border-gray-200 rounded-lg">
                        {!sections[selectedSection]?.questions?.length ? (
                            <div className="p-8 text-center text-gray-500">
                                <PiBookOpen size={48} className="mx-auto mb-4 opacity-50" />
                                <p className="mb-4">No questions added yet</p>
                                <button
                                    type="button"
                                    onClick={() => setShowQuestionBank(true)}
                                    className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] mx-auto"
                                >
                                    <PiPlus size={18} />
                                    Add Questions from Bank
                                </button>
                            </div>
                        ) : (
                            <DragDropContext onDragEnd={handleQuestionDragEnd}>
                                <Droppable droppableId="questions">
                                    {(provided) => (
                                        <div
                                            {...provided.droppableProps}
                                            ref={provided.innerRef}
                                            className="divide-y divide-gray-200"
                                        >
                                            {sections[selectedSection].questions.map((question, index) => {
                                                const questionText = getQuestionText(question);
                                                const questionDetails = getQuestionDetails(question);
                                                
                                                return (
                                                    <Draggable
                                                        key={question.questionId}
                                                        draggableId={question.questionId}
                                                        index={index}
                                                    >
                                                        {(provided, snapshot) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                className={`p-4 flex items-start gap-4 ${
                                                                    snapshot.isDragging ? 'bg-gray-50' : 'bg-white'
                                                                }`}
                                                            >
                                                                <div
                                                                    {...provided.dragHandleProps}
                                                                    className="mt-2 text-gray-400 cursor-move"
                                                                >
                                                                    <PiDotsSixVertical size={20} />
                                                                </div>
                                                                
                                                                <div className="flex-1">
                                                                    <div className="flex items-start justify-between">
                                                                        <div className="flex-1">
                                                                            <div className="text-sm font-medium text-gray-900 mb-1">
                                                                                Q{question.order}. {questionText.substring(0, 100)}
                                                                                {questionText.length > 100 && '...'}
                                                                            </div>
                                                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                                                <span>Type: {questionDetails.type}</span>
                                                                                <span>Difficulty: {questionDetails.difficulty}</span>
                                                                                {questionDetails.subject && (
                                                                                    <span>Subject: {questionDetails.subject}</span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                        
                                                                        <div className="flex items-center gap-2 ml-4">
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => previewQuestionHandler(question)}
                                                                                className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                                                                                title="Preview Question"
                                                                            >
                                                                                <PiEye size={18} />
                                                                            </button>
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => removeQuestion(selectedSection, index)}
                                                                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                                                                                title="Remove Question"
                                                                            >
                                                                                <PiTrash size={18} />
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                    
                                                                    {/* Marks Configuration */}
                                                                    <div className="mt-3 flex items-center gap-4">
                                                                        <div className="flex items-center gap-2">
                                                                            <label className="text-xs text-gray-600">Marks:</label>
                                                                            <input
                                                                                type="number"
                                                                                value={question.marks || 4}
                                                                                onChange={(e) => updateQuestionMarks(
                                                                                    selectedSection, 
                                                                                    index, 
                                                                                    e.target.value, 
                                                                                    question.negativeMarks
                                                                                )}
                                                                                className="w-16 px-2 py-1 text-xs border border-gray-300 rounded"
                                                                                min="0"
                                                                                step="0.5"
                                                                            />
                                                                        </div>
                                                                        <div className="flex items-center gap-2">
                                                                            <label className="text-xs text-gray-600">Negative:</label>
                                                                            <input
                                                                                type="number"
                                                                                value={question.negativeMarks || 1}
                                                                                onChange={(e) => updateQuestionMarks(
                                                                                    selectedSection, 
                                                                                    index, 
                                                                                    question.marks, 
                                                                                    e.target.value
                                                                                )}
                                                                                className="w-16 px-2 py-1 text-xs border border-gray-300 rounded"
                                                                                min="0"
                                                                                step="0.5"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                );
                                            })}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </DragDropContext>
                        )}
                    </div>
                </div>
            </div>
            
            {/* Question Bank Modal */}
            {showQuestionBank && (
                <QuestionBankModal
                    isOpen={showQuestionBank}
                    onClose={() => setShowQuestionBank(false)}
                    onSelectQuestions={addQuestionsToSection}
                    sectionName={sections[selectedSection]?.name}
                />
            )}
            
            {/* Question Preview Modal */}
            {showQuestionPreview && previewQuestion && (
                <QuestionPreviewModal
                    isOpen={showQuestionPreview}
                    onClose={() => setShowQuestionPreview(false)}
                    question={previewQuestion}
                />
            )}
            
            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Tips for Organizing Questions</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Organize questions into logical sections (e.g., by subject or difficulty)</li>
                    <li>• Set appropriate time limits for each section based on question complexity</li>
                    <li>• Configure marks and negative marking for each question individually</li>
                    <li>• Use drag and drop to reorder questions within sections</li>
                    <li>• Preview questions before finalizing the test structure</li>
                </ul>
            </div>
        </div>
    );
};

export default TestQuestions;