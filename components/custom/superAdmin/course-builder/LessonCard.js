'use client';

import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';
import {
    PiDotsNine,
    PiTrash,
    PiCaretDown,
    PiCaretUp,
    PiVideo,
    PiClock,
    PiFile,
    PiLink,
    PiPaperclip
} from 'react-icons/pi';

const LessonCard = ({ moduleIndex, lessonIndex, onRemove, dragHandleProps }) => {
    const { watch } = useFormContext();
    const [isExpanded, setIsExpanded] = useState(false);
    
    const lessonName = `modules.${moduleIndex}.lessons.${lessonIndex}`;
    const lesson = watch(lessonName);

    const videoTypeOptions = [
        { value: 'upload', label: 'Upload Video' },
        { value: 'youtube', label: 'YouTube' },
        { value: 'vimeo', label: 'Vimeo' },
        { value: 'external', label: 'External URL' }
    ];

    return (
        <div className="bg-gray-50 rounded-lg border border-gray-200">
            {/* Lesson Header */}
            <div className="p-3 flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                    <div
                        {...dragHandleProps}
                        className="cursor-move p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                        <PiDotsNine className="w-4 h-4 text-gray-500" />
                    </div>
                    
                    <div className="flex-1">
                        <div className="flex items-center space-x-3">
                            <PiVideo className="w-4 h-4 text-[#00906D]" />
                            <span className="text-sm font-medium text-gray-600">
                                Lesson {lessonIndex + 1}
                            </span>
                            {lesson?.title && (
                                <span className="text-sm font-semibold text-gray-900">
                                    {lesson.title}
                                </span>
                            )}
                        </div>
                        
                        {lesson?.duration > 0 && (
                            <div className="flex items-center mt-1 text-xs text-gray-500">
                                <PiClock className="w-3 h-3 mr-1" />
                                {lesson.duration} minutes
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="flex items-center space-x-2">
                    <button
                        type="button"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                    >
                        {isExpanded ? (
                            <PiCaretUp className="w-4 h-4 text-gray-500" />
                        ) : (
                            <PiCaretDown className="w-4 h-4 text-gray-500" />
                        )}
                    </button>
                    
                    <button
                        type="button"
                        onClick={onRemove}
                        className="p-1.5 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded transition-colors"
                    >
                        <PiTrash className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Lesson Content (Expanded) */}
            {isExpanded && (
                <div className="px-4 pb-4 space-y-4 border-t border-gray-200">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <FormField
                            type="text"
                            name={`${lessonName}.title`}
                            label="Lesson Title"
                            placeholder="e.g., Introduction to Risk Types"
                            rules={{ required: 'Lesson title is required' }}
                        />
                        
                        <FormField
                            type="number"
                            name={`${lessonName}.duration`}
                            label="Duration (minutes)"
                            placeholder="e.g., 15"
                            icon={PiClock}
                            rules={{ 
                                min: { value: 0, message: 'Duration cannot be negative' }
                            }}
                        />
                    </div>

                    {/* Description */}
                    <FormField
                        type="textarea"
                        name={`${lessonName}.description`}
                        label="Lesson Description"
                        placeholder="Brief overview of what this lesson covers"
                    />

                    {/* Video Content (Optional) */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h5 className="text-sm font-medium text-gray-700">Video Content (Optional)</h5>
                            <span className="text-xs text-gray-500">Add video if this lesson includes video content</span>
                        </div>
                        
                        <FormField
                            type="select"
                            name={`${lessonName}.videoType`}
                            label="Video Source"
                            options={[
                                { value: 'none', label: 'No Video' },
                                ...videoTypeOptions
                            ]}
                            placeholder="Select video source"
                            defaultValue="none"
                        />

                        {watch(`${lessonName}.videoType`) === 'upload' && (
                            <FormField
                                type="attachmentUploader"
                                name={`${lessonName}.videoFile`}
                                label="Upload Video"
                                subLabel="MP4, WebM, or MOV (max 2GB)"
                                accept="video/*"
                                apiEndpoint="/api/admin/upload/video"
                            />
                        )}

                        {(watch(`${lessonName}.videoType`) === 'youtube' || 
                          watch(`${lessonName}.videoType`) === 'vimeo' ||
                          watch(`${lessonName}.videoType`) === 'external') && (
                            <FormField
                                type="text"
                                name={`${lessonName}.videoUrl`}
                                label="Video URL"
                                placeholder="Enter video URL"
                                icon={PiLink}
                            />
                        )}
                    </div>

                    {/* Lesson Content */}
                    <div>
                        <FormField
                            type="lexicalEditor"
                            name={`${lessonName}.content`}
                            label="Lesson Content"
                            subLabel="Add detailed content, notes, or supplementary information"
                            placeholder="Start writing your lesson content..."
                        />
                    </div>

                    {/* Resources */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Lesson Resources
                        </label>
                        <div className="bg-white rounded-lg border border-gray-200 p-4">
                            <FormField
                                type="attachmentUploader"
                                name={`${lessonName}.resources`}
                                label=""
                                subLabel="Upload PDFs, documents, or other resources for this lesson"
                                accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip"
                                apiEndpoint="/api/admin/upload/resource"
                                isMultiple={true}
                            />
                            
                            {watch(`${lessonName}.resources`)?.length > 0 && (
                                <div className="mt-3 space-y-2">
                                    <p className="text-xs text-gray-500">Uploaded resources:</p>
                                    {watch(`${lessonName}.resources`).map((resource, index) => (
                                        <div key={index} className="flex items-center text-sm text-gray-600">
                                            <PiFile className="w-4 h-4 mr-2" />
                                            {resource.name}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Lesson Settings */}
                    <div className="bg-blue-50 rounded-lg p-4">
                        <h5 className="text-sm font-medium text-blue-900 mb-3">Lesson Settings</h5>
                        <div className="space-y-3">
                            <FormField
                                type="switch"
                                name={`${lessonName}.isFree`}
                                label="Free Preview"
                                subLabel="Allow non-enrolled users to preview this lesson"
                            />
                            
                            <FormField
                                type="switch"
                                name={`${lessonName}.isDownloadable`}
                                label="Allow Downloads"
                                subLabel="Students can download lesson resources"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LessonCard;