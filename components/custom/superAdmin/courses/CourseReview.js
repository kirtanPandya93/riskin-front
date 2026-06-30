'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import {
    PiCheckCircle,
    PiWarningCircle,
    PiInfo,
    PiBookOpen,
    PiCurrencyDollar,
    PiGear,
    PiUser,
    PiTag,
    PiCertificate,
    PiCalendarBlank,
    PiClock,
    PiImage,
    PiListBullets,
    PiVideo,
    PiTestTube
} from 'react-icons/pi';
import { 
    COURSE_CATEGORIES,
    PRICE_TYPES,
    ACCESS_TYPES
} from '@/app/lib/constants/courseConstants';
import { formatPrice } from '@/app/lib/utils/courseUtils';

const CourseReview = () => {
    const { watch } = useFormContext();
    const formData = watch();
    
    // Extract all form data
    const {
        title,
        slug,
        description,
        shortDescription,
        categories,
        tags,
        level,
        language,
        productType,
        thumbnail,
        previewVideo,
        instructors,
        features,
        learningOutcomes,
        prerequisites,
        targetAudience,
        modules,
        pricing,
        settings,
        seo
    } = formData;
    
    // Check for missing required fields
    const missingFields = [];
    if (!title) missingFields.push('Course Title');
    if (!description) missingFields.push('Course Description');
    if (!categories || categories.length === 0) missingFields.push('Categories');
    if (!modules || modules.length === 0) missingFields.push('Course Modules');
    
    // Check if modules have lessons
    const hasValidModules = modules && modules.length > 0 && 
        modules.every(module => module.title && module.lessons && module.lessons.length > 0);
    if (modules && modules.length > 0 && !hasValidModules) {
        missingFields.push('Module content (each module needs at least one lesson)');
    }
    
    // Calculate course statistics
    const courseStats = {
        totalModules: modules?.length || 0,
        totalLessons: modules?.reduce((acc, module) => 
            acc + (module.lessons?.length || 0), 0) || 0,
        totalTests: modules?.filter(module => module.test)?.length || 0,
        totalDuration: modules?.reduce((acc, module) => 
            acc + (module.lessons?.reduce((lessonAcc, lesson) => 
                lessonAcc + (parseInt(lesson.duration) || 0), 0) || 0), 0) || 0
    };
    
    const isComplete = missingFields.length === 0;
    
    return (
        <div className="space-y-6">
            {/* Completion Status */}
            <div className={`rounded-lg p-6 ${
                isComplete 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-yellow-50 border border-yellow-200'
            }`}>
                <div className="flex items-start gap-3">
                    {isComplete ? (
                        <>
                            <PiCheckCircle className="text-green-600 mt-0.5" size={24} />
                            <div>
                                <h3 className="text-lg font-medium text-green-900">Ready to Create!</h3>
                                <p className="text-sm text-green-700 mt-1">
                                    All required information has been provided. Review the details below and click &quot;Create Course&quot; to proceed.
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <PiWarningCircle className="text-yellow-600 mt-0.5" size={24} />
                            <div>
                                <h3 className="text-lg font-medium text-yellow-900">Missing Required Information</h3>
                                <p className="text-sm text-yellow-700 mt-1">
                                    Please complete the following fields before creating the course:
                                </p>
                                <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside">
                                    {missingFields.map((field, index) => (
                                        <li key={index}>{field}</li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    )}
                </div>
            </div>
            
            {/* Basic Information Review */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <PiBookOpen className="text-gray-600" size={20} />
                    <h2 className="text-lg font-semibold">Basic Information</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ReviewItem label="Title" value={title || 'Not provided'} />
                    <ReviewItem label="URL Slug" value={slug || 'Not provided'} />
                    <ReviewItem label="Type" value={typeof productType === 'object' ? (productType?.label || productType?.value || 'Not provided') : (productType || 'Not provided')} />
                    <ReviewItem label="Level" value={typeof level === 'object' ? (level?.label || level?.value || 'Not provided') : (level || 'Not provided')} />
                    <ReviewItem label="Language" value={typeof language === 'object' ? (language?.label || language?.value || 'Not provided') : (language || 'Not provided')} />
                    <ReviewItem 
                        label="Categories" 
                        value={categories?.map(cat => {
                            if (typeof cat === 'object') {
                                return cat.label || cat.value || 'Unknown';
                            }
                            return COURSE_CATEGORIES.find(c => c.value === cat)?.label || cat;
                        }).join(', ') || 'None selected'} 
                    />
                </div>
                
                {shortDescription && (
                    <div className="mt-4">
                        <ReviewItem label="Short Description" value={shortDescription} />
                    </div>
                )}
                
                {tags && tags.length > 0 && (
                    <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Tags</p>
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag, index) => (
                                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                    {typeof tag === 'object' ? (tag.label || tag.value || 'Unknown') : tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            
            {/* Modules & Content Review */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <PiListBullets className="text-gray-600" size={20} />
                    <h2 className="text-lg font-semibold">Modules & Content</h2>
                </div>
                
                {modules && modules.length > 0 ? (
                    <>
                        {/* Course Statistics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <PiListBullets className="w-6 h-6 text-[#00906D] mx-auto mb-1" />
                                <div className="text-2xl font-bold text-gray-900">{courseStats.totalModules}</div>
                                <div className="text-xs text-gray-500">Modules</div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <PiVideo className="w-6 h-6 text-[#00906D] mx-auto mb-1" />
                                <div className="text-2xl font-bold text-gray-900">{courseStats.totalLessons}</div>
                                <div className="text-xs text-gray-500">Lessons</div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <PiTestTube className="w-6 h-6 text-[#00906D] mx-auto mb-1" />
                                <div className="text-2xl font-bold text-gray-900">{courseStats.totalTests}</div>
                                <div className="text-xs text-gray-500">Tests</div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <PiClock className="w-6 h-6 text-[#00906D] mx-auto mb-1" />
                                <div className="text-2xl font-bold text-gray-900">
                                    {Math.floor(courseStats.totalDuration / 60)}h {courseStats.totalDuration % 60}m
                                </div>
                                <div className="text-xs text-gray-500">Total Duration</div>
                            </div>
                        </div>
                        
                        {/* Module List */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-medium text-gray-700">Course Structure</h3>
                            {modules.map((module, moduleIndex) => (
                                <div key={moduleIndex} className="border border-gray-200 rounded-lg p-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900">
                                                Module {moduleIndex + 1}: {module.title || 'Untitled Module'}
                                            </h4>
                                            {module.description && (
                                                <p className="text-sm text-gray-600 mt-1">{module.description}</p>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <PiVideo className="w-3 h-3" />
                                                {module.lessons?.length || 0} lessons
                                            </span>
                                            {module.test && (
                                                <span className="flex items-center gap-1">
                                                    <PiTestTube className="w-3 h-3" />
                                                    Has test
                                                </span>
                                            )}
                                            <span className="flex items-center gap-1">
                                                <PiClock className="w-3 h-3" />
                                                {module.lessons?.reduce((acc, l) => acc + (parseInt(l.duration) || 0), 0) || 0}m
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {module.lessons && module.lessons.length > 0 && (
                                        <div className="mt-3 space-y-1">
                                            {module.lessons.map((lesson, lessonIndex) => (
                                                <div key={lessonIndex} className="flex items-center justify-between text-sm pl-4 py-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-gray-400">{lessonIndex + 1}.</span>
                                                        <span className="text-gray-700">{lesson.title || 'Untitled Lesson'}</span>
                                                        {lesson.videoType && lesson.videoType !== 'none' && (
                                                            <PiVideo className="w-3 h-3 text-[#00906D]" />
                                                        )}
                                                    </div>
                                                    {lesson.duration > 0 && (
                                                        <span className="text-xs text-gray-500">{lesson.duration}m</span>
                                                    )}
                                                </div>
                                            ))}
                                            {module.test && (
                                                <div className="flex items-center gap-2 text-sm pl-4 py-1 text-blue-600">
                                                    <PiTestTube className="w-3 h-3" />
                                                    <span>Module Test: {module.test.title || 'Assessment'}</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                        <PiListBullets className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-600">No modules added yet</p>
                        <p className="text-sm text-gray-500 mt-1">Please add modules and lessons in the Modules & Content tab</p>
                    </div>
                )}
            </div>
            
            {/* Media Review */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <PiImage className="text-gray-600" size={20} />
                    <h2 className="text-lg font-semibold">Media</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Thumbnail</p>
                        {thumbnail ? (
                            <img 
                                src={thumbnail} 
                                alt="Course thumbnail" 
                                className="w-full h-32 object-cover rounded-lg border border-gray-200"
                            />
                        ) : (
                            <div className="w-full h-32 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                                <p className="text-gray-500 text-sm">No thumbnail uploaded</p>
                            </div>
                        )}
                    </div>
                    
                    <ReviewItem 
                        label="Preview Video" 
                        value={previewVideo || 'No preview video'} 
                    />
                </div>
            </div>
            
            {/* Instructors Review */}
            {instructors && instructors.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <PiUser className="text-gray-600" size={20} />
                        <h2 className="text-lg font-semibold">Instructors</h2>
                    </div>
                    
                    <div className="space-y-3">
                        {instructors.map((instructor, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                                {instructor.photo ? (
                                    <img 
                                        src={instructor.photo} 
                                        alt={instructor.name}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                                        <PiUser className="text-gray-600" size={20} />
                                    </div>
                                )}
                                <div>
                                    <p className="font-medium text-gray-900">{instructor.name || 'Unnamed Instructor'}</p>
                                    <p className="text-sm text-gray-600">{instructor.designation || 'No designation'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {/* Key Features & Learning Outcomes */}
            {(features?.length > 0 || learningOutcomes?.length > 0) && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold mb-4">Course Highlights</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {features?.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Key Features</h3>
                                <ul className="space-y-2">
                                    {features.filter(f => f).map((feature, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                            <PiCheckCircle className="text-green-500 mt-0.5" size={16} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        
                        {learningOutcomes?.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Learning Outcomes</h3>
                                <ul className="space-y-2">
                                    {learningOutcomes.filter(lo => lo).map((outcome, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                            <PiCheckCircle className="text-blue-500 mt-0.5" size={16} />
                                            <span>{outcome}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}
            
            {/* Pricing Review */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <PiCurrencyDollar className="text-gray-600" size={20} />
                    <h2 className="text-lg font-semibold">Pricing</h2>
                </div>
                
                {pricing?.isFree ? (
                    <div className="text-center py-6 bg-green-50 rounded-lg">
                        <PiTag className="mx-auto text-green-600 mb-2" size={32} />
                        <p className="text-lg font-medium text-green-900">Free Course</p>
                        <p className="text-sm text-green-700">No payment required</p>
                    </div>
                ) : (
                    <div className="text-center py-6 bg-gray-50 rounded-lg">
                        <p className="text-3xl font-bold text-gray-900">
                            {formatPrice(
                                pricing?.discountedPrice?.INR || pricing?.price?.INR || pricing?.discountedPrice || pricing?.price || 0, 
                                'INR'
                            )}
                        </p>
                        {((pricing?.discountedPrice?.INR && pricing?.price?.INR && pricing?.discountedPrice?.INR < pricing?.price?.INR) || 
                          (pricing?.discountedPrice && pricing?.price && pricing?.discountedPrice < pricing?.price)) && (
                            <p className="text-lg text-gray-500 line-through mt-1">
                                {formatPrice(pricing?.price?.INR || pricing?.price || 0, 'INR')}
                            </p>
                        )}
                    </div>
                )}
            </div>
            
            {/* Settings Review */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <PiGear className="text-gray-600" size={20} />
                    <h2 className="text-lg font-semibold">Settings</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ReviewItem label="Status" value={typeof settings?.status === 'object' ? (settings?.status?.label || settings?.status?.value || 'Draft') : (settings?.status || 'Draft')} />
                    <ReviewItem label="Access Type" value={typeof settings?.accessType === 'object' ? (settings?.accessType?.label || settings?.accessType?.value || 'Lifetime') : (settings?.accessType || 'Lifetime')} />
                    
                    {settings?.enrollmentStartDate && (
                        <ReviewItem 
                            label="Enrollment Start" 
                            value={new Date(settings.enrollmentStartDate).toLocaleDateString()} 
                        />
                    )}
                    
                    {settings?.enrollmentEndDate && (
                        <ReviewItem 
                            label="Enrollment End" 
                            value={new Date(settings.enrollmentEndDate).toLocaleDateString()} 
                        />
                    )}
                    
                    <ReviewItem 
                        label="Enrollment Limit" 
                        value={settings?.enrollmentLimit ? `${settings.enrollmentLimit} students` : 'Unlimited'} 
                    />
                    
                    <div className="flex items-center gap-2">
                        <PiCertificate className={settings?.certificateEnabled ? 'text-green-500' : 'text-gray-400'} size={18} />
                        <span className="text-sm text-gray-700">
                            Certificate: {settings?.certificateEnabled ? 'Enabled' : 'Disabled'}
                        </span>
                    </div>
                </div>
                
                {(settings?.accessType === ACCESS_TYPES.LIMITED || settings?.accessType === 'limited') && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                        <p className="text-sm text-yellow-800">
                            <PiClock className="inline mr-1" size={16} />
                            Limited access: {settings?.validityPeriod?.value} {settings?.validityPeriod?.unit}
                        </p>
                    </div>
                )}
            </div>
            
            {/* Next Steps */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                    <PiInfo className="text-blue-600 mt-0.5" size={20} />
                    <div>
                        <h3 className="text-sm font-medium text-blue-900 mb-2">
                            {isComplete ? 'Ready to Create' : 'Complete Required Fields'}
                        </h3>
                        {isComplete ? (
                            <>
                                <p className="text-sm text-blue-700 mb-2">
                                    Your course is ready to be created with:
                                </p>
                                <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                                    <li>{courseStats.totalModules} modules containing {courseStats.totalLessons} lessons</li>
                                    <li>{courseStats.totalTests} module tests for assessment</li>
                                    <li>{Math.floor(courseStats.totalDuration / 60)}h {courseStats.totalDuration % 60}m of content</li>
                                    <li>Click &quot;Create Course&quot; to save and continue</li>
                                </ul>
                            </>
                        ) : (
                            <>
                                <p className="text-sm text-blue-700 mb-2">
                                    Please complete the following before creating the course:
                                </p>
                                <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                                    {missingFields.map((field, index) => (
                                        <li key={index}>{field}</li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper component for review items
const ReviewItem = ({ label, value }) => (
    <div>
        <p className="text-sm font-medium text-gray-700">{label}</p>
        <p className="text-sm text-gray-600 mt-1">{value}</p>
    </div>
);

export default CourseReview;