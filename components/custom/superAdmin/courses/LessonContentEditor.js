'use client';

import React, { useState, useRef } from 'react';
import { 
    PiVideo, 
    PiImage, 
    PiFile, 
    PiLink, 
    PiTrash, 
    PiPlus,
    PiTextT,
    PiListBullets,
    PiCode,
    PiQuote,
    PiPlay,
    PiPause,
    PiVolumeX,
    PiVolumeFull,
    PiExpand,
    PiEye,
    PiFloppyDisk
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import MediaManager from './MediaManager';

const LessonContentEditor = ({ lesson, onSave, onCancel }) => {
    const [lessonData, setLessonData] = useState({
        title: lesson?.title || '',
        description: lesson?.description || '',
        type: lesson?.type || 'Lecture',
        duration: lesson?.duration || '',
        content: lesson?.content || {
            videoUrl: '',
            textContent: '',
            resources: [],
            quiz: null
        },
        isLocked: lesson?.isLocked || false,
        order: lesson?.order || 1
    });

    const [activeTab, setActiveTab] = useState('content');
    const [showMediaManager, setShowMediaManager] = useState(false);
    const [mediaType, setMediaType] = useState('video');
    const [isPreviewMode, setIsPreviewMode] = useState(false);
    const textAreaRef = useRef(null);

    // Handle form changes
    const handleChange = (field, value) => {
        if (field.includes('.')) {
            const [parent, child] = field.split('.');
            setLessonData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }));
        } else {
            setLessonData(prev => ({
                ...prev,
                [field]: value
            }));
        }
    };

    // Handle media selection
    const handleMediaSelect = (media) => {
        if (mediaType === 'video') {
            handleChange('content.videoUrl', media.url);
        } else if (mediaType === 'image') {
            insertTextAtCursor(`![${media.name}](${media.url})`);
        } else if (mediaType === 'resource') {
            const newResource = {
                id: Date.now().toString(),
                name: media.name,
                url: media.url,
                type: media.type,
                size: media.size
            };
            setLessonData(prev => ({
                ...prev,
                content: {
                    ...prev.content,
                    resources: [...prev.content.resources, newResource]
                }
            }));
        }
        setShowMediaManager(false);
    };

    // Insert text at cursor position
    const insertTextAtCursor = (text) => {
        const textarea = textAreaRef.current;
        if (textarea) {
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const currentText = lessonData.content.textContent;
            const newText = currentText.substring(0, start) + text + currentText.substring(end);
            handleChange('content.textContent', newText);
            
            // Set cursor position after inserted text
            setTimeout(() => {
                textarea.selectionStart = textarea.selectionEnd = start + text.length;
                textarea.focus();
            }, 0);
        }
    };

    // Text formatting functions
    const formatText = (format) => {
        const textarea = textAreaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = textarea.value.substring(start, end);
        
        let formattedText = '';
        switch (format) {
            case 'bold':
                formattedText = `**${selectedText || 'bold text'}**`;
                break;
            case 'italic':
                formattedText = `*${selectedText || 'italic text'}*`;
                break;
            case 'heading':
                formattedText = `## ${selectedText || 'Heading'}`;
                break;
            case 'list':
                formattedText = `- ${selectedText || 'List item'}`;
                break;
            case 'code':
                formattedText = `\`${selectedText || 'code'}\``;
                break;
            case 'quote':
                formattedText = `> ${selectedText || 'Quote'}`;
                break;
            default:
                return;
        }
        
        insertTextAtCursor(formattedText);
    };

    // Remove resource
    const removeResource = (resourceId) => {
        setLessonData(prev => ({
            ...prev,
            content: {
                ...prev.content,
                resources: prev.content.resources.filter(r => r.id !== resourceId)
            }
        }));
    };

    // Handle save
    const handleSave = () => {
        if (!lessonData.title.trim()) {
            toast.error('Please enter a lesson title');
            return;
        }

        onSave(lessonData);
        toast.success('Lesson saved successfully');
    };

    // Render preview content
    const renderPreview = () => {
        const { content } = lessonData;
        
        return (
            <div className="space-y-6">
                {/* Video */}
                {content.videoUrl && (
                    <div className="relative bg-black rounded-lg overflow-hidden">
                        <video 
                            src={content.videoUrl}
                            controls
                            className="w-full h-64 object-cover"
                            poster="/api/placeholder-video-thumbnail.jpg"
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>
                )}

                {/* Text Content */}
                {content.textContent && (
                    <div className="prose prose-gray max-w-none">
                        <div dangerouslySetInnerHTML={{ 
                            __html: content.textContent
                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                                .replace(/^## (.*$)/gm, '<h2>$1</h2>')
                                .replace(/^- (.*$)/gm, '<li>$1</li>')
                                .replace(/`(.*?)`/g, '<code>$1</code>')
                                .replace(/^> (.*$)/gm, '<blockquote>$1</blockquote>')
                                .replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2" class="max-w-full h-auto rounded-lg">')
                                .replace(/\n/g, '<br>')
                        }} />
                    </div>
                )}

                {/* Resources */}
                {content.resources.length > 0 && (
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Resources</h3>
                        <div className="space-y-2">
                            {content.resources.map((resource) => (
                                <div key={resource.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                                    <PiFile className="text-gray-500" size={20} />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900">{resource.name}</h4>
                                        <p className="text-sm text-gray-500">{resource.size}</p>
                                    </div>
                                    <a
                                        href={resource.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#00906D] hover:text-[#007a5c]"
                                    >
                                        Download
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Header */}
            <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                            {lesson ? 'Edit Lesson' : 'Create New Lesson'}
                        </h2>
                        <p className="text-sm text-gray-600 mt-1">
                            Configure lesson content and settings
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsPreviewMode(!isPreviewMode)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                                isPreviewMode 
                                    ? 'bg-gray-100 text-gray-700' 
                                    : 'bg-blue-100 text-blue-700'
                            }`}
                        >
                            <PiEye size={18} />
                            {isPreviewMode ? 'Edit Mode' : 'Preview'}
                        </button>
                    </div>
                </div>
            </div>

            {isPreviewMode ? (
                <div className="p-6">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">{lessonData.title}</h1>
                        {lessonData.description && (
                            <p className="text-gray-600">{lessonData.description}</p>
                        )}
                        {lessonData.duration && (
                            <p className="text-sm text-gray-500 mt-2">Duration: {lessonData.duration}</p>
                        )}
                    </div>
                    {renderPreview()}
                </div>
            ) : (
                <>
                    {/* Tabs */}
                    <div className="border-b bg-gray-50">
                        <div className="flex">
                            <button
                                onClick={() => setActiveTab('details')}
                                className={`px-6 py-3 text-sm font-medium ${
                                    activeTab === 'details'
                                        ? 'text-[#00906D] border-b-2 border-[#00906D] bg-white'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Lesson Details
                            </button>
                            <button
                                onClick={() => setActiveTab('content')}
                                className={`px-6 py-3 text-sm font-medium ${
                                    activeTab === 'content'
                                        ? 'text-[#00906D] border-b-2 border-[#00906D] bg-white'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Content
                            </button>
                            <button
                                onClick={() => setActiveTab('settings')}
                                className={`px-6 py-3 text-sm font-medium ${
                                    activeTab === 'settings'
                                        ? 'text-[#00906D] border-b-2 border-[#00906D] bg-white'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Settings
                            </button>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="p-6">
                        {activeTab === 'details' && (
                            <div className="space-y-6">
                                {/* Basic Info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Lesson Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={lessonData.title}
                                            onChange={(e) => handleChange('title', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            placeholder="Enter lesson title"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Duration
                                        </label>
                                        <input
                                            type="text"
                                            value={lessonData.duration}
                                            onChange={(e) => handleChange('duration', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            placeholder="e.g., 15 minutes"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={lessonData.description}
                                        onChange={(e) => handleChange('description', e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        placeholder="Brief description of the lesson content"
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === 'content' && (
                            <div className="space-y-6">
                                {/* Video Section */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Video Content
                                        </label>
                                        <button
                                            onClick={() => {
                                                setMediaType('video');
                                                setShowMediaManager(true);
                                            }}
                                            className="flex items-center gap-2 text-sm text-[#00906D] hover:text-[#007a5c]"
                                        >
                                            <PiVideo size={16} />
                                            Add Video
                                        </button>
                                    </div>
                                    {lessonData.content.videoUrl ? (
                                        <div className="relative">
                                            <video 
                                                src={lessonData.content.videoUrl}
                                                controls
                                                className="w-full h-48 bg-gray-100 rounded-lg object-cover"
                                            />
                                            <button
                                                onClick={() => handleChange('content.videoUrl', '')}
                                                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                                            >
                                                <PiTrash size={14} />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                            <PiVideo className="mx-auto text-gray-400 mb-2" size={32} />
                                            <p className="text-gray-500">No video selected</p>
                                        </div>
                                    )}
                                </div>

                                {/* Text Content */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Text Content
                                        </label>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => formatText('bold')}
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                                                title="Bold"
                                            >
                                                <strong>B</strong>
                                            </button>
                                            <button
                                                onClick={() => formatText('italic')}
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                                                title="Italic"
                                            >
                                                <em>I</em>
                                            </button>
                                            <button
                                                onClick={() => formatText('heading')}
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                                                title="Heading"
                                            >
                                                H
                                            </button>
                                            <button
                                                onClick={() => formatText('list')}
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                                                title="List"
                                            >
                                                <PiListBullets size={16} />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setMediaType('image');
                                                    setShowMediaManager(true);
                                                }}
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                                                title="Insert Image"
                                            >
                                                <PiImage size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <textarea
                                        ref={textAreaRef}
                                        value={lessonData.content.textContent}
                                        onChange={(e) => handleChange('content.textContent', e.target.value)}
                                        rows={12}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent font-mono text-sm"
                                        placeholder="Enter lesson content here. You can use markdown formatting."
                                    />
                                    <p className="text-xs text-gray-500 mt-2">
                                        Supports markdown: **bold**, *italic*, ## headings, - lists, `code`,  quotes
                                    </p>
                                </div>

                                {/* Resources */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Resources
                                        </label>
                                        <button
                                            onClick={() => {
                                                setMediaType('resource');
                                                setShowMediaManager(true);
                                            }}
                                            className="flex items-center gap-2 text-sm text-[#00906D] hover:text-[#007a5c]"
                                        >
                                            <PiPlus size={16} />
                                            Add Resource
                                        </button>
                                    </div>
                                    {lessonData.content.resources.length > 0 ? (
                                        <div className="space-y-2">
                                            {lessonData.content.resources.map((resource) => (
                                                <div key={resource.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                                                    <PiFile className="text-gray-500" size={20} />
                                                    <div className="flex-1">
                                                        <h4 className="font-medium text-gray-900">{resource.name}</h4>
                                                        <p className="text-sm text-gray-500">{resource.size}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeResource(resource.id)}
                                                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                                                    >
                                                        <PiTrash size={16} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                            <PiFile className="mx-auto text-gray-400 mb-2" size={24} />
                                            <p className="text-gray-500 text-sm">No resources added</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        id="isLocked"
                                        checked={lessonData.isLocked}
                                        onChange={(e) => handleChange('isLocked', e.target.checked)}
                                        className="w-4 h-4 text-[#00906D] border-gray-300 rounded focus:ring-[#00906D]"
                                    />
                                    <label htmlFor="isLocked" className="text-sm font-medium text-gray-700">
                                        Lock this lesson (requires previous lessons to be completed)
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Lesson Order
                                    </label>
                                    <input
                                        type="number"
                                        value={lessonData.order}
                                        onChange={(e) => handleChange('order', parseInt(e.target.value))}
                                        min="1"
                                        className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Footer */}
            <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                    >
                        <PiFloppyDisk size={18} />
                        Save Lesson
                    </button>
                </div>
            </div>

            {/* Media Manager Modal */}
            <MediaManager
                isOpen={showMediaManager}
                onClose={() => setShowMediaManager(false)}
                onSelectMedia={handleMediaSelect}
                allowedTypes={
                    mediaType === 'video' ? ['video'] : 
                    mediaType === 'image' ? ['image'] : 
                    ['document']
                }
            />
        </div>
    );
};

export default LessonContentEditor;