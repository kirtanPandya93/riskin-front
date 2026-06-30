'use client';

import React, { useState } from 'react';
import { 
    PiCopy, 
    PiX, 
    PiWarning, 
    PiCheckCircle,
    PiSpinnerGap
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';

const CourseCloneModal = ({ isOpen, onClose, courseData, onCloneSuccess }) => {
    const [cloneOptions, setCloneOptions] = useState({
        title: `${courseData?.title || 'Course'} (Copy)`,
        slug: `${courseData?.slug || 'course'}-copy-${Date.now()}`,
        includeCurriculum: true,
        includeSettings: true,
        includePricing: false,
        includeEnrollments: false,
        includeAnalytics: false,
        status: 'Draft'
    });
    
    const [isCloning, setIsCloning] = useState(false);

    const handleClone = async () => {
        if (!cloneOptions.title.trim()) {
            toast.error('Please enter a title for the cloned course');
            return;
        }

        setIsCloning(true);
        try {
            // Simulate API call for cloning
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            const clonedCourse = {
                ...courseData,
                _id: `cloned_${Date.now()}`,
                title: cloneOptions.title,
                slug: cloneOptions.slug,
                status: cloneOptions.status,
                enrollmentCount: 0,
                createdAt: new Date().toISOString(),
                curriculum: cloneOptions.includeCurriculum ? courseData.curriculum : [],
                price: cloneOptions.includePricing ? courseData.price : { current: 0, original: 0, priceType: 'Free' }
            };

            onCloneSuccess(clonedCourse);
            toast.success('Course cloned successfully!');
            onClose();
        } catch (error) {
            toast.error('Failed to clone course. Please try again.');
        } finally {
            setIsCloning(false);
        }
    };

    const handleOptionChange = (option, value) => {
        setCloneOptions(prev => ({ ...prev, [option]: value }));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <PiCopy className="text-blue-600" size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900">Clone Course</h2>
                            <p className="text-sm text-gray-600 mt-1">
                                Create a copy of {courseData?.title}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                    >
                        <PiX size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Basic Information */}
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Course Title *
                                </label>
                                <input
                                    type="text"
                                    value={cloneOptions.title}
                                    onChange={(e) => handleOptionChange('title', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                    placeholder="Enter title for cloned course"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    URL Slug
                                </label>
                                <input
                                    type="text"
                                    value={cloneOptions.slug}
                                    onChange={(e) => handleOptionChange('slug', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                    placeholder="course-url-slug"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Initial Status
                                </label>
                                <select
                                    value={cloneOptions.status}
                                    onChange={(e) => handleOptionChange('status', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                >
                                    <option value="Draft">Draft</option>
                                    <option value="Published">Published</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Clone Options */}
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">What to Include</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    id="includeCurriculum"
                                    checked={cloneOptions.includeCurriculum}
                                    onChange={(e) => handleOptionChange('includeCurriculum', e.target.checked)}
                                    className="w-4 h-4 mt-1 text-[#00906D] border-gray-300 rounded focus:ring-[#00906D]"
                                />
                                <div>
                                    <label htmlFor="includeCurriculum" className="text-sm font-medium text-gray-700">
                                        Course Curriculum
                                    </label>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Include all sections, lessons, and course structure
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    id="includeSettings"
                                    checked={cloneOptions.includeSettings}
                                    onChange={(e) => handleOptionChange('includeSettings', e.target.checked)}
                                    className="w-4 h-4 mt-1 text-[#00906D] border-gray-300 rounded focus:ring-[#00906D]"
                                />
                                <div>
                                    <label htmlFor="includeSettings" className="text-sm font-medium text-gray-700">
                                        Course Settings
                                    </label>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Include difficulty level, duration, and other settings
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    id="includePricing"
                                    checked={cloneOptions.includePricing}
                                    onChange={(e) => handleOptionChange('includePricing', e.target.checked)}
                                    className="w-4 h-4 mt-1 text-[#00906D] border-gray-300 rounded focus:ring-[#00906D]"
                                />
                                <div>
                                    <label htmlFor="includePricing" className="text-sm font-medium text-gray-700">
                                        Pricing Information
                                    </label>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Copy the current pricing structure
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 opacity-50">
                                <input
                                    type="checkbox"
                                    id="includeEnrollments"
                                    checked={false}
                                    disabled
                                    className="w-4 h-4 mt-1 text-gray-400 border-gray-300 rounded"
                                />
                                <div>
                                    <label htmlFor="includeEnrollments" className="text-sm font-medium text-gray-400">
                                        Student Enrollments
                                    </label>
                                    <p className="text-xs text-gray-400 mt-1">
                                        Cannot be copied for security reasons
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 opacity-50">
                                <input
                                    type="checkbox"
                                    id="includeAnalytics"
                                    checked={false}
                                    disabled
                                    className="w-4 h-4 mt-1 text-gray-400 border-gray-300 rounded"
                                />
                                <div>
                                    <label htmlFor="includeAnalytics" className="text-sm font-medium text-gray-400">
                                        Analytics Data
                                    </label>
                                    <p className="text-xs text-gray-400 mt-1">
                                        New course will start with fresh analytics
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Warning */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                            <PiWarning className="text-yellow-600 mt-0.5" size={20} />
                            <div>
                                <h4 className="text-sm font-medium text-yellow-800 mb-1">
                                    Important Notes
                                </h4>
                                <ul className="text-xs text-yellow-700 space-y-1">
                                    <li>• The cloned course will be an exact copy with a new ID</li>
                                    <li>• Media files and resources will be linked, not duplicated</li>
                                    <li>• You can modify the cloned course independently</li>
                                    <li>• Student progress and enrollments are never copied</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between p-6 border-t bg-gray-50">
                    <div className="text-sm text-gray-600">
                        Cloning: <strong>{courseData?.title}</strong>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            disabled={isCloning}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleClone}
                            disabled={isCloning || !cloneOptions.title.trim()}
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isCloning ? (
                                <>
                                    <PiSpinnerGap className="animate-spin" size={18} />
                                    Cloning...
                                </>
                            ) : (
                                <>
                                    <PiCopy size={18} />
                                    Clone Course
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCloneModal;