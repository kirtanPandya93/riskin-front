'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import LexicalDisplay from '@/components/custom/base/fields/LexicalDisplay';
import {
    PiArrowLeft,
    PiPencil,
    PiBookOpen,
    PiListBullets,
    PiVideo,
    PiTestTube,
    PiClock,
    PiUsers,
    PiCurrencyDollar,
    PiCalendarBlank,
    PiCertificate,
    PiDownloadSimple,
    PiUser,
    PiTag,
    PiCheckCircle,
    PiWarningCircle,
    PiGear
} from 'react-icons/pi';
import { useGetCourseByIdQuery } from '@/app/lib/redux/features/courses/coursesApi';
import { formatPrice } from '@/app/lib/utils/courseUtils';

const CourseViewPage = () => {
    const params = useParams();
    const router = useRouter();
    const courseId = params.id;
    const [expandedModules, setExpandedModules] = useState({});

    const { data: course, isLoading, error } = useGetCourseByIdQuery(courseId);

    const toggleModuleExpansion = (moduleIndex) => {
        setExpandedModules(prev => ({
            ...prev,
            [moduleIndex]: !prev[moduleIndex]
        }));
    };

    if (isLoading) {
        return (
            <div className="p-6">
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00906D]"></div>
                </div>
            </div>
        );
    }

    if (error || !course) {
        return (
            <div className="p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <PiWarningCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                    <h3 className="text-lg font-medium text-red-900 mb-2">Course not found</h3>
                    <p className="text-sm text-red-700 mb-4">The course you&apos;re looking for doesn&apos;t exist or has been removed.</p>
                    <Link
                        href="/superadmin/courses"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                        <PiArrowLeft className="w-4 h-4" />
                        Back to Courses
                    </Link>
                </div>
            </div>
        );
    }

    const courseStats = course.stats || {
        totalModules: course.modules?.length || 0,
        totalLessons: course.modules?.reduce((acc, module) => 
            acc + (module.lessons?.length || 0), 0) || 0,
        totalTests: course.modules?.filter(module => module.test)?.length || 0,
        totalDuration: course.modules?.reduce((acc, module) => 
            acc + (module.lessons?.reduce((lessonAcc, lesson) => 
                lessonAcc + (parseInt(lesson.duration) || 0), 0) || 0), 0) || 0,
        totalEnrollments: 0,
        averageRating: 0,
        totalReviews: 0
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            draft: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Draft' },
            published: { bg: 'bg-green-100', text: 'text-green-700', label: 'Published' },
            archived: { bg: 'bg-red-100', text: 'text-red-700', label: 'Archived' }
        };
        const config = statusConfig[status] || statusConfig.draft;
        
        return (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}>
                {config.label}
            </span>
        );
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/superadmin/courses"
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <PiArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                            <div className="flex items-center gap-3 mt-2">
                                {getStatusBadge(course.settings?.status || course.status || 'draft')}
                                {course.level && (
                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                        {course.level}
                                    </span>
                                )}
                                {course.language && (
                                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                                        {course.language}
                                    </span>
                                )}
                                {course.productType && (
                                    <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                                        {course.productType}
                                    </span>
                                )}
                                <span className="text-sm text-gray-500">
                                    Created: {new Date(course.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            {course.slug && (
                                <div className="mt-1 text-sm text-gray-600">
                                    Slug: <code className="bg-gray-100 px-2 py-0.5 rounded">{course.slug}</code>
                                </div>
                            )}
                        </div>
                    </div>
                    <Link
                        href={`/superadmin/courses/edit/${courseId}`}
                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors"
                    >
                        <PiPencil className="w-4 h-4" />
                        Edit Course
                    </Link>
                </div>
            </div>

            {/* Course Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        <PiListBullets className="w-8 h-8 text-[#00906D]" />
                        <div>
                            <div className="text-2xl font-bold text-gray-900">{courseStats.totalModules}</div>
                            <div className="text-sm text-gray-500">Modules</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        <PiVideo className="w-8 h-8 text-[#00906D]" />
                        <div>
                            <div className="text-2xl font-bold text-gray-900">{courseStats.totalLessons}</div>
                            <div className="text-sm text-gray-500">Lessons</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        <PiTestTube className="w-8 h-8 text-[#00906D]" />
                        <div>
                            <div className="text-2xl font-bold text-gray-900">{courseStats.totalTests}</div>
                            <div className="text-sm text-gray-500">Tests</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        <PiClock className="w-8 h-8 text-[#00906D]" />
                        <div>
                            <div className="text-2xl font-bold text-gray-900">
                                {Math.floor(courseStats.totalDuration / 60)}h {courseStats.totalDuration % 60}m
                            </div>
                            <div className="text-sm text-gray-500">Duration</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        <PiUsers className="w-8 h-8 text-[#00906D]" />
                        <div>
                            <div className="text-2xl font-bold text-gray-900">{courseStats.totalEnrollments}</div>
                            <div className="text-sm text-gray-500">Enrolled</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center text-[#00906D]">
                            <span className="text-2xl">⭐</span>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900">
                                {courseStats.averageRating > 0 ? courseStats.averageRating.toFixed(1) : 'N/A'}
                            </div>
                            <div className="text-sm text-gray-500">
                                {courseStats.totalReviews} Reviews
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Short Description */}
                    {course.shortDescription && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold mb-4">Overview</h2>
                            <p className="text-gray-700">{course.shortDescription}</p>
                        </div>
                    )}
                    
                    {/* Description */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold mb-4">Description</h2>
                        {course.description ? (
                            <div className="prose prose-sm max-w-none">
                                <LexicalDisplay contentJsonString={course.description} />
                            </div>
                        ) : (
                            <p className="text-gray-500">No description provided.</p>
                        )}
                    </div>

                    {/* Course Modules */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h2 className="text-lg font-semibold mb-4">Course Content</h2>
                        {course.modules && course.modules.length > 0 ? (
                            <div className="space-y-3">
                                {course.modules.map((module, moduleIndex) => (
                                    <div key={module.id || moduleIndex} className="border border-gray-200 rounded-lg">
                                        <button
                                            onClick={() => toggleModuleExpansion(moduleIndex)}
                                            className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                                        >
                                            <div className="flex items-start gap-3">
                                                <span className="text-sm font-medium text-gray-500">
                                                    Module {moduleIndex + 1}
                                                </span>
                                                <div className="text-left">
                                                    <h3 className="font-medium text-gray-900">
                                                        {module.title || 'Untitled Module'}
                                                    </h3>
                                                    {module.description && (
                                                        <p className="text-sm text-gray-600 mt-1">{module.description}</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                                    <span>{module.lessons?.length || 0} lessons</span>
                                                    {module.test && <span>• Has test</span>}
                                                    <span>• {module.lessons?.reduce((acc, l) => acc + (parseInt(l.duration) || 0), 0) || 0}m</span>
                                                </div>
                                                <PiArrowLeft className={`w-4 h-4 text-gray-400 transition-transform ${expandedModules[moduleIndex] ? '-rotate-90' : 'rotate-180'}`} />
                                            </div>
                                        </button>
                                        
                                        {expandedModules[moduleIndex] && (
                                            <div className="border-t border-gray-200">
                                                {module.lessons && module.lessons.length > 0 ? (
                                                    <div className="p-4 space-y-4">
                                                        {module.lessons.map((lesson, lessonIndex) => (
                                                            <div key={lesson.id || lessonIndex} className="border-l-2 border-gray-200 pl-4 ml-4">
                                                                <div className="flex items-start justify-between">
                                                                    <div className="flex-1">
                                                                        <div className="flex items-center gap-3 mb-2">
                                                                            <span className="text-sm font-medium text-gray-500">
                                                                                Lesson {lessonIndex + 1}
                                                                            </span>
                                                                            <h4 className="text-sm font-medium text-gray-900">
                                                                                {lesson.title || 'Untitled Lesson'}
                                                                            </h4>
                                                                            {lesson.videoType && lesson.videoType !== 'none' && (
                                                                                <PiVideo className="w-4 h-4 text-[#00906D]" title={`Video Type: ${lesson.videoType}`} />
                                                                            )}
                                                                            {lesson.isFree && (
                                                                                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                                                                                    Free Preview
                                                                                </span>
                                                                            )}
                                                                            {lesson.isDownloadable && (
                                                                                <PiDownloadSimple className="w-4 h-4 text-blue-500" title="Downloadable" />
                                                                            )}
                                                                        </div>
                                                                        
                                                                        {lesson.description && (
                                                                            <p className="text-xs text-gray-600 mb-2">{lesson.description}</p>
                                                                        )}
                                                                        
                                                                        {/* Lesson Content */}
                                                                        {lesson.content && (
                                                                            <div className="bg-gray-50 rounded-lg p-4 mb-2">
                                                                                <h5 className="text-xs font-medium text-gray-700 mb-2">Lesson Content:</h5>
                                                                                <div className="prose prose-sm max-w-none">
                                                                                    <LexicalDisplay contentJsonString={lesson.content} />
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                        
                                                                        {/* Video Information */}
                                                                        {lesson.videoUrl && (
                                                                            <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                                                                                <PiVideo className="w-3 h-3" />
                                                                                <span>Video URL: {lesson.videoUrl}</span>
                                                                            </div>
                                                                        )}
                                                                        
                                                                        {/* Resources */}
                                                                        {lesson.resources && lesson.resources.length > 0 && (
                                                                            <div className="mb-2">
                                                                                <h5 className="text-xs font-medium text-gray-700 mb-1">Resources:</h5>
                                                                                <div className="space-y-1">
                                                                                    {lesson.resources.map((resource, resourceIndex) => (
                                                                                        <div key={resourceIndex} className="flex items-center gap-2 text-xs text-gray-600">
                                                                                            <PiDownloadSimple className="w-3 h-3" />
                                                                                            <span>{resource.name || resource.url}</span>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                        
                                                                        {/* Completion Criteria */}
                                                                        {lesson.completionCriteria && (
                                                                            <div className="text-xs text-gray-500">
                                                                                Completion: {lesson.completionCriteria.type}
                                                                                {lesson.completionCriteria.value && ` (${lesson.completionCriteria.value}%)`}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                    
                                                                    {lesson.duration > 0 && (
                                                                        <div className="text-sm text-gray-500 font-medium">
                                                                            {lesson.duration}m
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ))}
                                                        
                                                        {/* Module Test */}
                                                        {module.test && (
                                                            <div className="border-l-2 border-blue-300 pl-4 ml-4 bg-blue-50 rounded-lg p-3">
                                                                <div className="flex items-start gap-3">
                                                                    <PiTestTube className="w-5 h-5 text-blue-600 mt-0.5" />
                                                                    <div className="flex-1">
                                                                        <h4 className="text-sm font-medium text-blue-900">
                                                                            Module Assessment
                                                                        </h4>
                                                                        <div className="mt-2 space-y-1 text-xs text-blue-700">
                                                                            <p>Type: {module.test.type === 'linked' ? 'Linked Test' : 'Custom Test'}</p>
                                                                            {module.test.testId && (
                                                                                <p>Test ID: {module.test.testId}</p>
                                                                            )}
                                                                            {module.test.passingScore && (
                                                                                <p>Passing Score: {module.test.passingScore}%</p>
                                                                            )}
                                                                            {module.test.attempts && (
                                                                                <p>Attempts Allowed: {module.test.attempts}</p>
                                                                            )}
                                                                            <div className="flex gap-4 mt-2">
                                                                                {module.test.shuffleQuestions && (
                                                                                    <span className="text-green-600">✓ Shuffle Questions</span>
                                                                                )}
                                                                                {module.test.showResults && (
                                                                                    <span className="text-green-600">✓ Show Results</span>
                                                                                )}
                                                                                {module.test.requiredToProgress && (
                                                                                    <span className="text-orange-600">⚠ Required to Progress</span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <p className="p-4 text-sm text-gray-500">No lessons in this module</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <PiListBullets className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-600">No modules added yet</p>
                            </div>
                        )}
                    </div>
                    
                    {/* Learning Outcomes & Prerequisites */}
                    {(course.learningOutcomes?.length > 0 || course.prerequisites?.length > 0) && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {course.learningOutcomes?.length > 0 && (
                                    <div>
                                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                            <PiCheckCircle className="text-green-500" />
                                            What You&apos;ll Learn
                                        </h3>
                                        <ul className="space-y-2">
                                            {course.learningOutcomes.filter(outcome => outcome).map((outcome, index) => (
                                                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                                    <PiCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" size={16} />
                                                    <span>{outcome}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {course.prerequisites?.length > 0 && (
                                    <div>
                                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                            <PiWarningCircle className="text-yellow-500" />
                                            Prerequisites
                                        </h3>
                                        <ul className="space-y-2">
                                            {course.prerequisites.filter(prerequisite => prerequisite).map((prerequisite, index) => (
                                                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                                    <PiWarningCircle className="text-yellow-500 mt-0.5 flex-shrink-0" size={16} />
                                                    <span>{prerequisite}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    
                    {/* Key Features */}
                    {course.features?.length > 0 && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold mb-3">Key Features</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {course.features.filter(feature => feature).map((feature, index) => (
                                    <div key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                        <PiCheckCircle className="text-[#00906D] mt-0.5 flex-shrink-0" size={16} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {/* Target Audience */}
                    {course.targetAudience?.length > 0 && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold mb-3">Who This Course is For</h3>
                            <ul className="space-y-2">
                                {course.targetAudience.filter(audience => audience).map((audience, index) => (
                                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                        <PiUsers className="text-[#00906D] mt-0.5 flex-shrink-0" size={16} />
                                        <span>{audience}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Pricing */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <PiCurrencyDollar className="text-[#00906D]" />
                            Pricing
                        </h3>
                        {course.pricing?.isFree ? (
                            <div className="text-center py-4">
                                <PiTag className="mx-auto text-green-600 mb-2" size={32} />
                                <p className="text-lg font-medium text-green-900">Free Course</p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-gray-900">
                                        {formatPrice(course.pricing?.discountedPrice?.INR || course.pricing?.price?.INR || 0, 'INR')}
                                    </p>
                                    {course.pricing?.discountedPrice?.INR && course.pricing?.discountedPrice?.INR < course.pricing?.price?.INR && (
                                        <p className="text-sm text-gray-500 line-through mt-1">
                                            {formatPrice(course.pricing?.price?.INR, 'INR')}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Instructors */}
                    {course.instructors && course.instructors.length > 0 && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <PiUser className="text-[#00906D]" />
                                Instructors
                            </h3>
                            <div className="space-y-3">
                                {course.instructors.map((instructor, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        {instructor.photo ? (
                                            <img 
                                                src={instructor.photo} 
                                                alt={instructor.name}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                                                <PiUser className="text-gray-600" size={20} />
                                            </div>
                                        )}
                                        <div>
                                            <p className="font-medium text-gray-900">{instructor.name}</p>
                                            <p className="text-sm text-gray-600">{instructor.designation}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Settings */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <PiGear className="text-[#00906D]" />
                            Settings
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Access Type</span>
                                <span className="text-sm font-medium text-gray-900">
                                    {course.settings?.accessType || 'Lifetime'}
                                </span>
                            </div>
                            {course.settings?.enrollmentLimit && (
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Enrollment Limit</span>
                                    <span className="text-sm font-medium text-gray-900">
                                        {course.settings.enrollmentLimit} students
                                    </span>
                                </div>
                            )}
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Certificate</span>
                                <span className={`text-sm font-medium ${course.settings?.certificateEnabled ? 'text-green-600' : 'text-gray-400'}`}>
                                    {course.settings?.certificateEnabled ? 'Enabled' : 'Disabled'}
                                </span>
                            </div>
                            {course.settings?.passingScore && (
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Passing Score</span>
                                    <span className="text-sm font-medium text-gray-900">
                                        {course.settings.passingScore}%
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Categories & Tags */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold mb-4">Categories & Tags</h3>
                        {course.categories && course.categories.length > 0 && (
                            <div className="mb-4">
                                <p className="text-sm font-medium text-gray-700 mb-2">Categories</p>
                                <div className="flex flex-wrap gap-2">
                                    {course.categories.map((category, index) => (
                                        <span key={index} className="px-3 py-1 bg-[#00906D]/10 text-[#00906D] rounded-full text-sm">
                                            {category}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                        {course.tags && course.tags.length > 0 && (
                            <div>
                                <p className="text-sm font-medium text-gray-700 mb-2">Tags</p>
                                <div className="flex flex-wrap gap-2">
                                    {course.tags.map((tag, index) => (
                                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {/* SEO Information */}
                    {course.seo && (course.seo.metaTitle || course.seo.metaDescription) && (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold mb-4">SEO Information</h3>
                            <div className="space-y-3">
                                {course.seo.metaTitle && (
                                    <div>
                                        <p className="text-xs font-medium text-gray-500">Meta Title</p>
                                        <p className="text-sm text-gray-900">{course.seo.metaTitle}</p>
                                    </div>
                                )}
                                {course.seo.metaDescription && (
                                    <div>
                                        <p className="text-xs font-medium text-gray-500">Meta Description</p>
                                        <p className="text-sm text-gray-900">{course.seo.metaDescription}</p>
                                    </div>
                                )}
                                {course.seo.metaKeywords && course.seo.metaKeywords.length > 0 && (
                                    <div>
                                        <p className="text-xs font-medium text-gray-500 mb-1">Meta Keywords</p>
                                        <div className="flex flex-wrap gap-1">
                                            {course.seo.metaKeywords.map((keyword, index) => (
                                                <span key={index} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                                                    {keyword}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    
                    {/* Course Metadata */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold mb-4">Course Information</h3>
                        <div className="space-y-3 text-sm">
                            {course.createdBy && (
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Created By</span>
                                    <span className="font-medium text-gray-900">
                                        {course.createdBy.name || course.createdBy.email}
                                    </span>
                                </div>
                            )}
                            {course.updatedBy && (
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Updated By</span>
                                    <span className="font-medium text-gray-900">
                                        {course.updatedBy.name || course.updatedBy.email}
                                    </span>
                                </div>
                            )}
                            {course.createdAt && (
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Created</span>
                                    <span className="font-medium text-gray-900">
                                        {new Date(course.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            )}
                            {course.updatedAt && (
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-600">Last Updated</span>
                                    <span className="font-medium text-gray-900">
                                        {new Date(course.updatedAt).toLocaleDateString()}
                                    </span>
                                </div>
                            )}
                            {course._id && (
                                <div className="pt-2 border-t border-gray-200">
                                    <span className="text-xs text-gray-500">Course ID: {course._id}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseViewPage;