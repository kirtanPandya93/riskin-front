// components/test-series-builder/TestSeriesBuilderSection.jsx
'use client';

import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BsChevronDown, BsPencilSquare, BsTrash, BsPlus, BsQuestionCircle, BsGripVertical } from 'react-icons/bs'; // Quiz icon

// --- Sortable Quiz Item ---
const SortableQuizItem = ({ quiz, onEditQuiz, onRemoveQuiz }) => {
     const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: quiz.id }); // Use unique quiz ID

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.8 : 1,
        boxShadow: isDragging ? '0 4px 8px rgba(0,0,0,0.1)' : 'none',
    };

    return(
         <div
            ref={setNodeRef}
            style={style}
            {...attributes} // Draggable attributes
            className={`flex items-center justify-between p-2.5 pl-3 bg-white border border-gray-200 rounded-md hover:bg-gray-50 ${isDragging ? 'shadow-lg' : ''}`}
        >
            <div className="flex items-center gap-3">
                 {/* Drag Handle */}
                <button type="button" title="Reorder Quiz" {...listeners} /* Drag listeners */ className="cursor-grab text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded">
                    <BsGripVertical size={16} />
                </button>
                 <BsQuestionCircle className="text-green-600 flex-shrink-0" size={16}/> {/* Quiz Icon */}
                 <span className="text-sm text-gray-800">{quiz.title || `Quiz ID: ${quiz.id}`}</span> {/* Display title or ID */}
            </div>
            <div className="flex items-center space-x-3">
                 <button type="button" onClick={() => onEditQuiz(quiz.id)} title="Edit Quiz" className="text-blue-600 hover:text-blue-800"> <BsPencilSquare size={15} /> </button>
                 <button type="button" onClick={() => onRemoveQuiz(quiz.id)} title="Remove Quiz from Series" className="text-red-600 hover:text-red-800"> <BsTrash size={15} /> </button>
            </div>
        </div>
    );
};
SortableQuizItem.propTypes = {
    quiz: PropTypes.object.isRequired,
    onEditQuiz: PropTypes.func.isRequired,
    onRemoveQuiz: PropTypes.func.isRequired,
};

// --- Main Builder Section ---
const TestSeriesBuilderSection = ({
    isOpen,
    onToggle,
    onLaunchBuilder, // Function to open the QuickTestBuilder
    testSeriesStructure = [], // Array of quiz objects/IDs { id, title?, ... }
    onRemoveQuiz // Function to handle removal logic in parent state
}) => {

    // Prepare IDs for dnd-kit context
    const quizIds = useMemo(() => testSeriesStructure.map(q => q.id), [testSeriesStructure]);

    return (
        <div className='flex flex-col w-[100%] bg-white border border-gray-200 rounded-md shadow-sm'>
            {/* --- Header --- */}
                        <div
                            className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer border-b border-gray-200 bg-gray-50 rounded-t-md'
                            onClick={onToggle} aria-expanded={isOpen} aria-controls="ts-info-content"
                        >
                            <p className='text-lg font-semibold text-gray-800'>Test Series Builder</p>
                            <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </div>

            {/* --- Content --- */}
            {isOpen && (
                 // *** Wrap quiz list with SortableContext ***
                 <SortableContext items={quizIds} strategy={verticalListSortingStrategy}>
                    <div id="ts-builder-content" className='flex flex-col w-[100%] gap-3 p-5'>
                        {testSeriesStructure.length > 0 ? (
                            testSeriesStructure.map((quiz) => (
                                <SortableQuizItem
                                    key={quiz.id}
                                    quiz={quiz}
                                    onEditQuiz={onLaunchBuilder} // Launch builder in edit mode
                                    onRemoveQuiz={onRemoveQuiz} // Handle removal
                                />
                            ))
                        ) : (
                            <p className="text-sm text-gray-500 text-center py-4">No tests added yet.</p>
                        )}

                        {/* --- Button to Add New Quiz --- */}
                        <div className="mt-4">
                            <button
                                type="button"
                                onClick={() => onLaunchBuilder()} // Launch builder in add mode
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 rounded-lg text-center"
                            >
                                Add New Test / Quiz
                                <BsPlus size={20}/>
                            </button>
                        </div>
                         {/* <p className='text-xs text-gray-500 mt-1'>Drag quizzes to reorder them.</p> */}
                    </div>
                 </SortableContext>
            )}
        </div>
    );
};

TestSeriesBuilderSection.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onToggle: PropTypes.func.isRequired,
    onLaunchBuilder: PropTypes.func.isRequired, // Opens QuickTestBuilder (add/edit mode)
    testSeriesStructure: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.string.isRequired,
        title: PropTypes.string, // Title might come from the quiz itself later
    })),
    onRemoveQuiz: PropTypes.func.isRequired, // Function to remove quiz from parent state
};
TestSeriesBuilderSection.defaultProps = { testSeriesStructure: [] };

export default TestSeriesBuilderSection;