import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import {
    PiPlus,
    PiTrash,
    PiDotsSixVertical,
    PiVideo,
    PiFile,
    PiNotebook,
    PiVideoConference,
    PiPencilSimple,
    PiCaretDown,
    PiCaretRight
} from 'react-icons/pi';

const CurriculumBuilder = ({ curriculum, onChange }) => {
    const [expandedSections, setExpandedSections] = useState({});

    // Get icon for item type
    const getItemIcon = (type) => {
        switch (type) {
            case 'Lecture':
                return <PiVideo className="text-blue-500" size={18} />;
            case 'Quiz':
                return <PiVideo className="text-green-500" size={18} />;
            case 'Assignment':
                return <PiNotebook className="text-purple-500" size={18} />;
            case 'Resource':
                return <PiFile className="text-gray-500" size={18} />;
            case 'Live Session':
                return <PiVideoConference className="text-red-500" size={18} />;
            default:
                return <PiFile className="text-gray-500" size={18} />;
        }
    };

    // Toggle section expansion
    const toggleSection = (sectionIndex) => {
        setExpandedSections(prev => ({
            ...prev,
            [sectionIndex]: !prev[sectionIndex]
        }));
    };

    // Add new section
    const addSection = () => {
        const newSection = {
            title: `Section ${curriculum.length + 1}`,
            description: '',
            order: curriculum.length + 1,
            items: []
        };
        onChange([...curriculum, newSection]);
        setExpandedSections(prev => ({
            ...prev,
            [curriculum.length]: true
        }));
    };

    // Update section
    const updateSection = (index, field, value) => {
        const updated = [...curriculum];
        updated[index] = { ...updated[index], [field]: value };
        onChange(updated);
    };

    // Remove section
    const removeSection = (index) => {
        const updated = curriculum.filter((_, i) => i !== index);
        // Update order numbers
        updated.forEach((section, i) => {
            section.order = i + 1;
        });
        onChange(updated);
    };

    // Add item to section
    const addItem = (sectionIndex, type) => {
        const updated = [...curriculum];
        const newItem = {
            type,
            title: `New ${type}`,
            duration: type === 'Lecture' ? '10 minutes' : '',
            order: updated[sectionIndex].items.length + 1,
            isLocked: false
        };
        updated[sectionIndex].items.push(newItem);
        onChange(updated);
    };

    // Update item
    const updateItem = (sectionIndex, itemIndex, field, value) => {
        const updated = [...curriculum];
        updated[sectionIndex].items[itemIndex] = {
            ...updated[sectionIndex].items[itemIndex],
            [field]: value
        };
        onChange(updated);
    };

    // Remove item
    const removeItem = (sectionIndex, itemIndex) => {
        const updated = [...curriculum];
        updated[sectionIndex].items = updated[sectionIndex].items.filter((_, i) => i !== itemIndex);
        // Update order numbers
        updated[sectionIndex].items.forEach((item, i) => {
            item.order = i + 1;
        });
        onChange(updated);
    };

    // Handle drag end
    const handleDragEnd = (result) => {
        if (!result.destination) return;

        const { source, destination, type } = result;

        if (type === 'section') {
            // Reorder sections
            const updated = Array.from(curriculum);
            const [removed] = updated.splice(source.index, 1);
            updated.splice(destination.index, 0, removed);
            
            // Update order numbers
            updated.forEach((section, i) => {
                section.order = i + 1;
            });
            
            onChange(updated);
        } else if (type === 'item') {
            // Reorder items within a section
            const sectionIndex = parseInt(source.droppableId.split('-')[1]);
            const updated = [...curriculum];
            const items = Array.from(updated[sectionIndex].items);
            const [removed] = items.splice(source.index, 1);
            items.splice(destination.index, 0, removed);
            
            // Update order numbers
            items.forEach((item, i) => {
                item.order = i + 1;
            });
            
            updated[sectionIndex].items = items;
            onChange(updated);
        }
    };

    return (
        <div className="space-y-4">
            <DragDropContext onDragEnd={handleDragEnd}>
                {/* Sections */}
                <Droppable droppableId="sections" type="section">
                    {(provided) => (
                        <div
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                            className="space-y-4"
                        >
                            {curriculum.map((section, sectionIndex) => (
                                <Draggable
                                    key={`section-${sectionIndex}`}
                                    draggableId={`section-${sectionIndex}`}
                                    index={sectionIndex}
                                >
                                    {(provided, snapshot) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            className={`bg-white border rounded-lg ${
                                                snapshot.isDragging ? 'shadow-lg' : 'shadow-sm'
                                            }`}
                                        >
                                            {/* Section Header */}
                                            <div className="p-4 border-b">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        {...provided.dragHandleProps}
                                                        className="cursor-move text-gray-400"
                                                    >
                                                        <PiDotsSixVertical size={20} />
                                                    </div>
                                                    
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleSection(sectionIndex)}
                                                        className="text-gray-600"
                                                    >
                                                        {expandedSections[sectionIndex] ? 
                                                            <PiCaretDown size={20} /> : 
                                                            <PiCaretRight size={20} />
                                                        }
                                                    </button>
                                                    
                                                    <input
                                                        type="text"
                                                        value={section.title}
                                                        onChange={(e) => updateSection(sectionIndex, 'title', e.target.value)}
                                                        className="flex-1 px-3 py-1 font-medium text-gray-900 border-0 focus:ring-2 focus:ring-[#00906D] rounded"
                                                        placeholder="Section title"
                                                    />
                                                    
                                                    <span className="text-sm text-gray-500">
                                                        {section.items.length} items
                                                    </span>
                                                    
                                                    <button
                                                        type="button"
                                                        onClick={() => removeSection(sectionIndex)}
                                                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                                                    >
                                                        <PiTrash size={18} />
                                                    </button>
                                                </div>
                                                
                                                {expandedSections[sectionIndex] && (
                                                    <input
                                                        type="text"
                                                        value={section.description || ''}
                                                        onChange={(e) => updateSection(sectionIndex, 'description', e.target.value)}
                                                        className="mt-2 w-full px-3 py-1 text-sm text-gray-600 border-0 focus:ring-2 focus:ring-[#00906D] rounded"
                                                        placeholder="Section description (optional)"
                                                    />
                                                )}
                                            </div>

                                            {/* Section Items */}
                                            {expandedSections[sectionIndex] && (
                                                <div className="p-4">
                                                    <Droppable
                                                        droppableId={`items-${sectionIndex}`}
                                                        type="item"
                                                    >
                                                        {(provided) => (
                                                            <div
                                                                {...provided.droppableProps}
                                                                ref={provided.innerRef}
                                                                className="space-y-2 min-h-[50px]"
                                                            >
                                                                {section.items.map((item, itemIndex) => (
                                                                    <Draggable
                                                                        key={`item-${sectionIndex}-${itemIndex}`}
                                                                        draggableId={`item-${sectionIndex}-${itemIndex}`}
                                                                        index={itemIndex}
                                                                    >
                                                                        {(provided, snapshot) => (
                                                                            <div
                                                                                ref={provided.innerRef}
                                                                                {...provided.draggableProps}
                                                                                className={`flex items-center gap-3 p-3 bg-gray-50 rounded-lg ${
                                                                                    snapshot.isDragging ? 'shadow-md' : ''
                                                                                }`}
                                                                            >
                                                                                <div
                                                                                    {...provided.dragHandleProps}
                                                                                    className="cursor-move text-gray-400"
                                                                                >
                                                                                    <PiDotsSixVertical size={16} />
                                                                                </div>
                                                                                
                                                                                {getItemIcon(item.type)}
                                                                                
                                                                                <input
                                                                                    type="text"
                                                                                    value={item.title}
                                                                                    onChange={(e) => updateItem(sectionIndex, itemIndex, 'title', e.target.value)}
                                                                                    className="flex-1 px-2 py-1 text-sm border-0 bg-transparent focus:ring-2 focus:ring-[#00906D] rounded"
                                                                                    placeholder="Item title"
                                                                                />
                                                                                
                                                                                {item.type === 'Lecture' && (
                                                                                    <input
                                                                                        type="text"
                                                                                        value={item.duration || ''}
                                                                                        onChange={(e) => updateItem(sectionIndex, itemIndex, 'duration', e.target.value)}
                                                                                        className="w-24 px-2 py-1 text-sm border-0 bg-transparent focus:ring-2 focus:ring-[#00906D] rounded"
                                                                                        placeholder="Duration"
                                                                                    />
                                                                                )}
                                                                                
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => removeItem(sectionIndex, itemIndex)}
                                                                                    className="p-1 text-red-500 hover:bg-red-50 rounded"
                                                                                >
                                                                                    <PiTrash size={16} />
                                                                                </button>
                                                                            </div>
                                                                        )}
                                                                    </Draggable>
                                                                ))}
                                                                {provided.placeholder}
                                                            </div>
                                                        )}
                                                    </Droppable>

                                                    {/* Add Item Buttons */}
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => addItem(sectionIndex, 'Lecture')}
                                                            className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded"
                                                        >
                                                            <PiVideo size={16} />
                                                            <span>Add Lecture</span>
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => addItem(sectionIndex, 'Quiz')}
                                                            className="flex items-center gap-1 px-3 py-1 text-sm text-green-600 hover:bg-green-50 rounded"
                                                        >
                                                            <PiVideo size={16} />
                                                            <span>Add Quiz</span>
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => addItem(sectionIndex, 'Assignment')}
                                                            className="flex items-center gap-1 px-3 py-1 text-sm text-purple-600 hover:bg-purple-50 rounded"
                                                        >
                                                            <PiNotebook size={16} />
                                                            <span>Add Assignment</span>
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => addItem(sectionIndex, 'Resource')}
                                                            className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded"
                                                        >
                                                            <PiFile size={16} />
                                                            <span>Add Resource</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>

            {/* Add Section Button */}
            <button
                type="button"
                onClick={addSection}
                className="w-full py-3 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-[#00906D] hover:text-[#00906D] flex items-center justify-center gap-2"
            >
                <PiPlus size={20} />
                <span>Add New Section</span>
            </button>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">Curriculum Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                        <span className="text-gray-500">Total Sections:</span>
                        <span className="ml-2 font-medium">{curriculum.length}</span>
                    </div>
                    <div>
                        <span className="text-gray-500">Total Items:</span>
                        <span className="ml-2 font-medium">
                            {curriculum.reduce((total, section) => total + section.items.length, 0)}
                        </span>
                    </div>
                    <div>
                        <span className="text-gray-500">Lectures:</span>
                        <span className="ml-2 font-medium">
                            {curriculum.reduce((total, section) => 
                                total + section.items.filter(item => item.type === 'Lecture').length, 0
                            )}
                        </span>
                    </div>
                    <div>
                        <span className="text-gray-500">Quizzes:</span>
                        <span className="ml-2 font-medium">
                            {curriculum.reduce((total, section) => 
                                total + section.items.filter(item => item.type === 'Quiz').length, 0
                            )}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CurriculumBuilder;