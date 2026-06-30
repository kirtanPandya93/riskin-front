'use client';

import React, { useMemo, useState } from 'react';
import {
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BsChevronDown, BsPencilSquare, BsTrash, BsPlus, BsListTask, BsCardText, BsQuestionCircle, BsClipboardCheck, BsUpload, BsGripVertical } from 'react-icons/bs';


const getItemIcon = (type) => {
    switch (type) {
        case 'lesson': return <BsCardText className="text-blue-600" />;
        case 'quiz': return <BsQuestionCircle className="text-green-600" />;
        case 'assignment': return <BsClipboardCheck className="text-purple-600" />;
        default: return <BsCardText className="text-gray-500" />; // Default icon
    }
};

const SortableCourseItem = ({ item, onLaunchBuilder }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: item.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.8 : 1,
        boxShadow: isDragging ? '0 4px 8px rgba(0,0,0,0.1)' : 'none',
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            className={`flex items-center justify-between p-2.5 pl-3 bg-white border border-gray-200 rounded-md hover:bg-gray-50 ${isDragging ? 'shadow-lg' : ''}`}
        >
            <div className="flex items-center gap-3">
                <button type="button" title="Reorder Item" {...listeners} className="cursor-grab text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded">
                    <BsGripVertical size={16} />
                </button>
                {getItemIcon(item.type)}
                <span className="text-sm text-gray-800">{item.title}</span>
            </div>
            <div className="flex items-center space-x-3">
                <button type="button" onClick={() => onLaunchBuilder({ mode: 'editItem', itemId: item.id, itemType: item.type })} title={`Edit ${item.type}`} className="text-blue-600 hover:text-blue-800"> <BsPencilSquare size={15} /> </button>
                <button type="button" onClick={() => onLaunchBuilder({ mode: 'deleteItem', itemId: item.id })} title={`Delete ${item.type}`} className="text-red-600 hover:text-red-800"> <BsTrash size={15} /> </button>
            </div>
        </div>
    );
};

const SortableTopicItem = ({ topic, isExpanded, onToggleExpand, onLaunchBuilder, setBuilderType }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: topic.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 'auto',
        opacity: isDragging ? 0.9 : 1,
    };

    const itemIds = useMemo(() => (topic.items || []).map(item => item.id), [topic.items]);

    return (
        <div ref={setNodeRef} style={style} {...attributes} className={`flex flex-col bg-gray-50/50 border border-gray-200 rounded-lg shadow-inner mb-4 ${isDragging ? 'shadow-xl' : ''}`}>
            <div {...listeners} className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-100/60 rounded-t-lg cursor-grab">
                <div className="flex items-center gap-2">
                    <BsGripVertical size={18} className="text-gray-500" /> {/* Visual handle */}
                    <BsListTask className="text-indigo-600" size={18} />
                    <span className="text-md font-semibold text-gray-800">{topic.title}</span>
                </div>
                <div className="flex items-center space-x-3">
                    <button type="button" onClick={(e) => { e.stopPropagation(); onLaunchBuilder({ mode: 'editTopic', topicId: topic.id }); }} title="Edit Topic Title" className="text-blue-600 hover:text-blue-800"><BsPencilSquare size={16} /></button>
                    <button type="button" onClick={(e) => { e.stopPropagation(); onLaunchBuilder({ mode: 'deleteTopic', topicId: topic.id }); }} title="Delete Topic" className="text-red-600 hover:text-red-800"><BsTrash size={16} /></button>
                    <button type="button" onClick={(e) => { e.stopPropagation(); onToggleExpand(topic.id); }} title={isExpanded ? 'Collapse' : 'Expand'} className="text-gray-500 hover:text-gray-700"> <BsChevronDown size={18} className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} /> </button>
                </div>
            </div>

            {isExpanded && (
                <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
                    <div className="p-3 flex flex-col gap-2">
                        {(topic.items || []).length > 0 ? (
                            (topic.items || []).map(item => <SortableCourseItem key={item.id} item={item} onLaunchBuilder={onLaunchBuilder} />)
                        ) : (
                            <p className="text-xs text-gray-500 italic px-4 py-2">No items added yet.</p>
                        )}

                        <div className="flex flex-wrap gap-2 pt-3 mt-2 border-t border-gray-200">
                            <div className='flex flex-row justify-start gap-2'>
                                <button type="button" onClick={() => { onLaunchBuilder({ mode: 'addLesson', parentTopicId: topic.id }); setBuilderType('lesson'); }} className="text-xs px-2.5 py-1.5 rounded border border-blue-500 text-blue-600 hover:bg-blue-50 flex items-center gap-1"><BsCardText /> Lesson +</button>
                                <button type="button" onClick={() => { onLaunchBuilder({ mode: 'addQuiz', parentTopicId: topic.id }); setBuilderType('quiz'); }} className="text-xs px-2.5 py-1.5 rounded border border-green-500 text-green-600 hover:bg-blue-50 flex items-center gap-1"><BsQuestionCircle /> Quiz +</button>
                                <button type="button" onClick={() => { onLaunchBuilder({ mode: 'addAssignment', parentTopicId: topic.id }); setBuilderType('assignment'); }} className="text-xs px-2.5 py-1.5 rounded border border-purple-500 text-purple-600 hover:bg-blue-50 flex items-center gap-1"><BsClipboardCheck /> Assignment +</button>
                            </div>
                            <button type="button" onClick={() => onLaunchBuilder({ mode: 'importQuiz', parentTopicId: topic.id })} className="text-xs px-2.5 py-1.5 rounded border border-gray-400 text-gray-500 hover:bg-gray-100 flex items-center gap-1 ml-auto"><BsUpload /> Import Quiz</button>
                        </div>
                    </div>
                </SortableContext>
            )}
        </div>
    );
};

const CourseBuilderSection = ({
    isOpen,
    onToggle,
    onLaunchBuilder,
    courseStructure = [],
    setBuilderType
}) => {

    const [expandedTopics, setExpandedTopics] = useState(() =>
        new Set(courseStructure.map(topic => topic.id))
    );

    const toggleTopic = (topicId) => {
        setExpandedTopics(prev => {
            const next = new Set(prev);
            if (next.has(topicId)) {
                next.delete(topicId);
            } else {
                next.add(topicId);
            }
            return next;
        });
    };

    // Prepare topic IDs for SortableContext
    const topicIds = useMemo(() => courseStructure.map(topic => topic.id), [courseStructure]);

    return (
        <div className='flex flex-col w-[100%] bg-white  rounded-md shadow-md'>
            <div
                className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer bg-gray-50 rounded-t-md'
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls="course-builder-content-main"
            >
                <p className='text-lg font-semibold text-gray-800'>Course Builder</p>
                <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {isOpen && (
                <SortableContext items={topicIds} strategy={verticalListSortingStrategy}>
                    <div id="course-builder-content-main" className='flex flex-col w-[100%] gap-0 p-5'> {/* Removed gap here, mb added in SortableTopicItem */}

                        {courseStructure.length > 0 ? (
                            courseStructure.map(topic => (
                                <SortableTopicItem
                                    key={topic.id}
                                    topic={topic}
                                    isExpanded={expandedTopics.has(topic.id)}
                                    onToggleExpand={toggleTopic}
                                    onLaunchBuilder={onLaunchBuilder}
                                    setBuilderType={setBuilderType}
                                />
                            ))
                        ) : (
                            <p className="text-sm text-gray-500 text-center py-4">No topics added yet...</p>
                        )}

                        <div className="mt-4">
                            <button
                                type="button"
                                onClick={() => onLaunchBuilder({ mode: 'addTopic' })} // Specify adding a topic
                                // Use the same gradient style as before or adjust
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 rounded-lg text-center"
                            >
                                Add New Topic
                                <BsPlus size={20} />
                            </button>
                        </div>
                    </div>
                </SortableContext> // *** End TOPIC SortableContext ***
            )}
        </div>
    );
};


export default CourseBuilderSection;