'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import {
    PiCheckCircle,
    PiWarningCircle,
    PiInfo,
    PiListBullets,
    PiVideo,
    PiTestTube,
    PiClock,
    PiUsers,
    PiCurrencyDollar,
    PiEye,
    PiRocket
} from 'react-icons/pi';

const CourseBuilderReview = ({ courseStats, onPublish }) => {
    const { watch, formState: { errors } } = useFormContext();
    const formData = watch();

    // Validation checks
    const validationChecks = [
        {
            label: 'Course Title',
            isValid: !!formData.title,
            message: formData.title || 'Not provided'
        },
        {
            label: 'Course Description',
            isValid: !!formData.description,
            message: formData.description ? 'Provided' : 'Not provided'
        },
        {
            label: 'Thumbnail',
            isValid: !!formData.thumbnail,
            message: formData.thumbnail ? 'Uploaded' : 'Not uploaded'
        },
        {
            label: 'Instructors',
            isValid: formData.instructors?.length > 0,
            message: formData.instructors?.length > 0 
                ? `${formData.instructors.length} instructor(s) assigned` 
                : 'No instructors assigned'
        },
        {
            label: 'Modules',
            isValid: formData.modules?.length > 0,
            message: `${formData.modules?.length || 0} module(s) created`
        },
        {
            label: 'Lessons',
            isValid: courseStats.totalLessons > 0,
            message: `${courseStats.totalLessons} lesson(s) created`
        },
        {
            label: 'Module Lessons',
            isValid: formData.modules?.every(m => m.lessons?.length > 0),
            message: formData.modules?.every(m => m.lessons?.length > 0)
                ? 'All modules have lessons'
                : 'Some modules are missing lessons'
        },
        {
            label: 'Pricing',
            isValid: formData.pricing?.isFree || (formData.pricing?.price?.INR > 0),
            message: formData.pricing?.isFree 
                ? 'Free course' 
                : formData.pricing?.price?.INR 
                    ? `₹${formData.pricing.price.INR} / $${formData.pricing.price.USD}`
                    : 'Not configured'
        }
    ];

    const isReadyToPublish = validationChecks.every(check => check.isValid);
    const completionPercentage = Math.round(
        (validationChecks.filter(check => check.isValid).length / validationChecks.length) * 100
    );

    return (
        <div className="space-y-8">
            {/* Progress Overview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                    Course Completion Status
                </h2>

                <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                            Overall Progress
                        </span>
                        <span className="text-sm font-bold text-gray-900">
                            {completionPercentage}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                            className={`h-3 rounded-full transition-all ${
                                completionPercentage === 100 
                                    ? 'bg-green-500' 
                                    : completionPercentage >= 75 
                                        ? 'bg-yellow-500' 
                                        : 'bg-red-500'
                            }`}
                            style={{ width: `${completionPercentage}%` }}
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    {validationChecks.map((check, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                            <div className="flex items-center">
                                {check.isValid ? (
                                    <PiCheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                ) : (
                                    <PiWarningCircle className="w-5 h-5 text-yellow-500 mr-3" />
                                )}
                                <span className="text-sm font-medium text-gray-700">
                                    {check.label}
                                </span>
                            </div>
                            <span className={`text-sm ${check.isValid ? 'text-gray-600' : 'text-yellow-600'}`}>
                                {check.message}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Course Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiInfo className="w-5 h-5 mr-2 text-[#00906D]" />
                    Course Summary
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Basic Info */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">Basic Information</h3>
                        <dl className="space-y-2">
                            <div>
                                <dt className="text-xs text-gray-500">Title</dt>
                                <dd className="text-sm font-medium text-gray-900">
                                    {formData.title || 'Not provided'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-gray-500">Level</dt>
                                <dd className="text-sm text-gray-900">
                                    {formData.level || 'Not specified'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-gray-500">Language</dt>
                                <dd className="text-sm text-gray-900">
                                    {formData.language || 'Not specified'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-gray-500">Categories</dt>
                                <dd className="text-sm text-gray-900">
                                    {formData.categories?.map(cat => cat.label).join(', ') || 'None'}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {/* Content Stats */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3">Content Statistics</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="flex items-center text-gray-600 mb-1">
                                    <PiListBullets className="w-4 h-4 mr-2" />
                                    <span className="text-xs">Modules</span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">
                                    {courseStats.totalModules}
                                </p>
                            </div>
                            
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="flex items-center text-gray-600 mb-1">
                                    <PiVideo className="w-4 h-4 mr-2" />
                                    <span className="text-xs">Lessons</span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">
                                    {courseStats.totalLessons}
                                </p>
                            </div>
                            
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="flex items-center text-gray-600 mb-1">
                                    <PiTestTube className="w-4 h-4 mr-2" />
                                    <span className="text-xs">Tests</span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">
                                    {courseStats.totalTests}
                                </p>
                            </div>
                            
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="flex items-center text-gray-600 mb-1">
                                    <PiClock className="w-4 h-4 mr-2" />
                                    <span className="text-xs">Duration</span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">
                                    {Math.floor(courseStats.totalDuration / 60)}h
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Module List */}
                <div className="mt-6">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Course Structure</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                        {formData.modules?.length > 0 ? (
                            <ol className="space-y-3">
                                {formData.modules.map((module, index) => (
                                    <li key={index} className="flex items-start">
                                        <span className="flex-shrink-0 w-6 h-6 bg-[#00906D] text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">
                                            {index + 1}
                                        </span>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900">
                                                {module.title || `Module ${index + 1}`}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {module.lessons?.length || 0} lessons
                                                {module.test && ' • Has test'}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <p className="text-sm text-gray-500 text-center py-4">
                                No modules created yet
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Publishing Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                    Publishing Options
                </h2>

                {isReadyToPublish ? (
                    <div className="text-center py-8">
                        <PiCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Your course is ready to publish!
                        </h3>
                        <p className="text-gray-600 mb-6">
                            All required information has been provided. You can now publish your course.
                        </p>
                        <button
                            onClick={onPublish}
                            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors inline-flex items-center"
                        >
                            <PiRocket className="w-5 h-5 mr-2" />
                            Publish Course
                        </button>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <PiWarningCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Course is not ready to publish
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Please complete all required fields before publishing.
                        </p>
                        <div className="flex justify-center space-x-4">
                            <button
                                onClick={() => window.scrollTo(0, 0)}
                                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                                Review Issues
                            </button>
                            <button
                                onClick={onPublish}
                                disabled={true}
                                className="px-6 py-3 bg-gray-400 text-white rounded-lg cursor-not-allowed opacity-50"
                            >
                                Publish Course
                            </button>
                        </div>
                    </div>
                )}

                {/* Preview Button */}
                <div className="mt-6 pt-6 border-t text-center">
                    <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        <PiEye className="w-4 h-4 mr-2" />
                        Preview Course
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CourseBuilderReview;