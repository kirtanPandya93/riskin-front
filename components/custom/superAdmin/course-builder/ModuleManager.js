'use client';

import React, { useState } from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import {
    PiPlus,
    PiTrash,
    PiCaretDown,
    PiCaretUp,
    PiDotsNine,
    PiListBullets,
    PiVideo,
    PiTestTube,
    PiClock,
    PiWarning
} from 'react-icons/pi';
import ModuleCard from './ModuleCard';
import { toast } from 'react-hot-toast';

const ModuleManager = () => {
    const { control, watch } = useFormContext();
    const { fields, append, remove, move } = useFieldArray({
        control,
        name: 'modules'
    });

    const [expandedModules, setExpandedModules] = useState(new Set());

    const handleAddModule = () => {
        const newModule = {
            id: `module-${Date.now()}`,
            title: '',
            description: '',
            order: fields.length,
            lessons: [],
            test: null,
            isExpanded: true
        };
        
        append(newModule);
        setExpandedModules(prev => new Set([...prev, fields.length]));
        toast.success('New module added');
    };

    const handleRemoveModule = (index) => {
        if (window.confirm('Are you sure you want to delete this module? This will also delete all lessons and tests within it.')) {
            remove(index);
            toast.success('Module deleted');
        }
    };

    const toggleModuleExpansion = (index) => {
        setExpandedModules(prev => {
            const newSet = new Set(prev);
            if (newSet.has(index)) {
                newSet.delete(index);
            } else {
                newSet.add(index);
            }
            return newSet;
        });
    };

    const handleDragEnd = (result) => {
        if (!result.destination) return;

        const { source, destination, type } = result;

        if (type === 'module') {
            move(source.index, destination.index);
            toast.success('Modules reordered');
        }
    };

    const expandAll = () => {
        setExpandedModules(new Set(fields.map((_, index) => index)));
    };

    const collapseAll = () => {
        setExpandedModules(new Set());
    };

    // Calculate statistics
    const totalLessons = fields.reduce((acc, field, index) => {
        const moduleData = watch(`modules.${index}`);
        return acc + (moduleData?.lessons?.length || 0);
    }, 0);

    const totalTests = fields.filter((field, index) => {
        const moduleData = watch(`modules.${index}`);
        return moduleData?.test !== null;
    }).length;

    const totalDuration = fields.reduce((acc, field, index) => {
        const moduleData = watch(`modules.${index}`);
        const lessonDuration = moduleData?.lessons?.reduce((lessonAcc, lesson) => {
            const duration = parseInt(lesson?.duration) || 0;
            return lessonAcc + duration;
        }, 0) || 0;
        return acc + lessonDuration;
    }, 0);

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                            <PiListBullets className="w-5 h-5 mr-2 text-[#00906D]" />
                            Course Modules
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Organize your course content into modules with lessons and tests
                        </p>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                        <button
                            type="button"
                            onClick={expandAll}
                            className="text-sm text-gray-600 hover:text-gray-900"
                        >
                            Expand All
                        </button>
                        <button
                            type="button"
                            onClick={collapseAll}
                            className="text-sm text-gray-600 hover:text-gray-900"
                        >
                            Collapse All
                        </button>
                        <button
                            type="button"
                            onClick={handleAddModule}
                            className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors flex items-center"
                        >
                            <PiPlus className="w-4 h-4 mr-2" />
                            Add Module
                        </button>
                    </div>
                </div>

                {/* Statistics Bar */}
                <div className="flex items-center space-x-6 text-sm bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center">
                        <PiListBullets className="w-4 h-4 mr-1 text-gray-500" />
                        <span className="text-gray-600">
                            <strong>{fields.length}</strong> Modules
                        </span>
                    </div>
                    <div className="flex items-center">
                        <PiVideo className="w-4 h-4 mr-1 text-gray-500" />
                        <span className="text-gray-600">
                            <strong>{totalLessons}</strong> Lessons
                        </span>
                    </div>
                    <div className="flex items-center">
                        <PiTestTube className="w-4 h-4 mr-1 text-gray-500" />
                        <span className="text-gray-600">
                            <strong>{totalTests}</strong> Tests
                        </span>
                    </div>
                    <div className="flex items-center">
                        <PiClock className="w-4 h-4 mr-1 text-gray-500" />
                        <span className="text-gray-600">
                            <strong>{Math.floor(totalDuration / 60)}h {totalDuration % 60}m</strong> Total
                        </span>
                    </div>
                </div>
            </div>

            {/* Modules List */}
            {fields.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                    <PiWarning className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No modules yet
                    </h3>
                    <p className="text-gray-500 mb-6">
                        Start building your course by adding the first module
                    </p>
                    <button
                        type="button"
                        onClick={handleAddModule}
                        className="px-6 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors inline-flex items-center"
                    >
                        <PiPlus className="w-5 h-5 mr-2" />
                        Add First Module
                    </button>
                </div>
            ) : (
                <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="modules" type="module">
                        {(provided, snapshot) => (
                            <div
                                ref={provided.innerRef}
                                {...provided.droppableProps}
                                className={`space-y-4 ${
                                    snapshot.isDraggingOver ? 'bg-gray-50 rounded-lg p-4' : ''
                                }`}
                            >
                                {fields.map((field, index) => (
                                    <Draggable
                                        key={field.id}
                                        draggableId={field.id}
                                        index={index}
                                    >
                                        {(provided, snapshot) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                className={`${
                                                    snapshot.isDragging ? 'shadow-lg' : ''
                                                }`}
                                            >
                                                <ModuleCard
                                                    moduleIndex={index}
                                                    isExpanded={expandedModules.has(index)}
                                                    onToggleExpand={() => toggleModuleExpansion(index)}
                                                    onRemove={() => handleRemoveModule(index)}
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

            {/* Help Text */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-blue-900 mb-2">
                    Tips for creating effective modules:
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Each module should cover a specific topic or concept</li>
                    <li>• Include 3-8 lessons per module for optimal learning</li>
                    <li>• Add a test at the end of each module to assess understanding</li>
                    <li>• Use drag handles to reorder modules and lessons</li>
                    <li>• Upload videos directly or link to external sources</li>
                </ul>
            </div>
        </div>
    );
};

export default ModuleManager;