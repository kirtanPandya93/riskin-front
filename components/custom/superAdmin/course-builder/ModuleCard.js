'use client';

import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';
import LessonCard from './LessonCard';
import TestManager from './TestManager';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import {
    PiDotsNine,
    PiTrash,
    PiCaretDown,
    PiCaretUp,
    PiPlus,
    PiVideo,
    PiTestTube,
    PiClock,
    PiListNumbers
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';

const ModuleCard = ({ moduleIndex, isExpanded, onToggleExpand, onRemove, dragHandleProps }) => {
    const { control, watch, setValue } = useFormContext();
    const moduleName = `modules.${moduleIndex}`;
    const moduleData = watch(moduleName);
    
    const { fields: lessonFields, append: appendLesson, remove: removeLesson, move: moveLesson } = useFieldArray({
        control,
        name: `${moduleName}.lessons`
    });

    const handleAddLesson = () => {
        const newLesson = {
            id: `lesson-${Date.now()}`,
            title: '',
            description: '',
            videoUrl: '',
            duration: 0,
            content: '',
            resources: [],
            order: lessonFields.length
        };
        
        appendLesson(newLesson);
        toast.success('New lesson added');
    };

    const handleRemoveLesson = (lessonIndex) => {
        if (window.confirm('Are you sure you want to delete this lesson?')) {
            removeLesson(lessonIndex);
            toast.success('Lesson deleted');
        }
    };

    const handleLessonDragEnd = (result) => {
        if (!result.destination) return;
        
        moveLesson(result.source.index, result.destination.index);
        toast.success('Lessons reordered');
    };

    // Calculate module statistics - parse duration as number
    const totalDuration = moduleData?.lessons?.reduce((acc, lesson) => {
        const duration = parseInt(lesson?.duration) || 0;
        return acc + duration;
    }, 0) || 0;
    const hasTest = moduleData?.test !== null;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Module Header */}
            <div className="p-4 bg-gray-50 border-b border-gray-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1">
                        <div
                            {...dragHandleProps}
                            className="cursor-move p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                            <PiDotsNine className="w-5 h-5 text-gray-500" />
                        </div>
                        
                        <div className="flex-1">
                            <div className="flex items-center space-x-3">
                                <span className="text-sm font-medium text-gray-500">
                                    Module {moduleIndex + 1}
                                </span>
                                {moduleData?.title && (
                                    <h3 className="text-base font-semibold text-gray-900">
                                        {moduleData.title}
                                    </h3>
                                )}
                            </div>
                            
                            {/* Module Stats */}
                            <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                                <span className="flex items-center">
                                    <PiVideo className="w-3 h-3 mr-1" />
                                    {lessonFields.length} Lessons
                                </span>
                                {hasTest && (
                                    <span className="flex items-center">
                                        <PiTestTube className="w-3 h-3 mr-1" />
                                        Has Test
                                    </span>
                                )}
                                <span className="flex items-center">
                                    <PiClock className="w-3 h-3 mr-1" />
                                    {Math.floor(totalDuration / 60)}h {totalDuration % 60}m
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                        <button
                            type="button"
                            onClick={onToggleExpand}
                            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                            {isExpanded ? (
                                <PiCaretUp className="w-5 h-5 text-gray-500" />
                            ) : (
                                <PiCaretDown className="w-5 h-5 text-gray-500" />
                            )}
                        </button>
                        
                        <button
                            type="button"
                            onClick={onRemove}
                            className="p-2 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-lg transition-colors"
                        >
                            <PiTrash className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Module Content (Expanded) */}
            {isExpanded && (
                <div className="p-6 space-y-6">
                    {/* Module Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            type="text"
                            name={`${moduleName}.title`}
                            label="Module Title"
                            placeholder="e.g., Introduction to Risk Management"
                            rules={{ required: 'Module title is required' }}
                        />
                        
                        <FormField
                            type="text"
                            name={`${moduleName}.description`}
                            label="Module Description"
                            placeholder="Brief description of what this module covers"
                        />
                    </div>

                    {/* Lessons Section */}
                    <div className="border-t pt-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-base font-medium text-gray-900 flex items-center">
                                <PiListNumbers className="w-4 h-4 mr-2 text-[#00906D]" />
                                Lessons
                            </h4>
                            
                            <button
                                type="button"
                                onClick={handleAddLesson}
                                className="px-3 py-1.5 bg-[#00906D] text-white text-sm rounded-lg hover:bg-[#00906D]/90 transition-colors flex items-center"
                            >
                                <PiPlus className="w-4 h-4 mr-1" />
                                Add Lesson
                            </button>
                        </div>

                        {lessonFields.length === 0 ? (
                            <div className="bg-gray-50 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
                                <PiVideo className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                                <p className="text-gray-600 mb-3">No lessons in this module yet</p>
                                <button
                                    type="button"
                                    onClick={handleAddLesson}
                                    className="text-[#00906D] hover:text-[#00906D]/80 font-medium"
                                >
                                    Add your first lesson
                                </button>
                            </div>
                        ) : (
                            <DragDropContext onDragEnd={handleLessonDragEnd}>
                                <Droppable droppableId={`lessons-${moduleIndex}`} type="lesson">
                                    {(provided, snapshot) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.droppableProps}
                                            className={`space-y-3 ${
                                                snapshot.isDraggingOver ? 'bg-gray-50 rounded-lg p-3' : ''
                                            }`}
                                        >
                                            {lessonFields.map((lesson, lessonIndex) => (
                                                <Draggable
                                                    key={lesson.id}
                                                    draggableId={lesson.id}
                                                    index={lessonIndex}
                                                >
                                                    {(provided, snapshot) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            className={snapshot.isDragging ? 'shadow-lg' : ''}
                                                        >
                                                            <LessonCard
                                                                moduleIndex={moduleIndex}
                                                                lessonIndex={lessonIndex}
                                                                onRemove={() => handleRemoveLesson(lessonIndex)}
                                                                dragHandleProps={provided.dragHandleProps}
                                                            />
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </DragDropContext>
                        )}
                    </div>

                    {/* Test Section */}
                    <div className="border-t pt-6">
                        <TestManager moduleIndex={moduleIndex} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default ModuleCard;