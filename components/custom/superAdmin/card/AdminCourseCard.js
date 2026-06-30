// components/custom/superAdmin/card/AdminCourseCard.js
"use client";

import React from 'react';
import Image from 'next/image';
import { 
    PiPencilSimple, PiEye, PiToggleLeft, PiToggleRight, PiTrash, 
    PiUsers, PiCalendarDots, PiClock, PiCopySimple 
} from 'react-icons/pi';

const AdminCourseCard = ({ course, onEdit, onToggleActive, onDelete, onView, onClone, onViewInquiries }) => {
    if (!course) return null;

    const isActive = course.isActive !== false; // Default to true if not set
    const cardBg = isActive ? 'bg-white' : 'bg-gray-100 opacity-80';
    const statusColor = isActive ? 'text-green-600' : 'text-red-600';
    const statusText = isActive ? 'Active' : 'Inactive';

    // Get instructor names
    const instructorNames = course.instructor?.map(inst => inst.name).join(', ') || 'N/A';
    
    // Count upcoming batches
    const upcomingBatchCount = course.upcomingBatches?.length || 0;
    
    // Inquiry count if available
    const inquiryCount = course.inquiryCount || 0;

    return (
        <div className={`rounded-lg shadow-lg overflow-hidden border border-gray-200/80 hover:shadow-xl transition-all duration-300 ease-in-out flex flex-col h-full ${cardBg}`}>
            <div className="p-5 flex flex-col flex-grow">
                {/* Course Title and ID */}
                <div className="mb-3">
                    <h3
                        className="text-lg font-bold text-gray-800 hover:text-[#00906D] transition-colors duration-200 line-clamp-2 mb-1 cursor-pointer"
                        onClick={() => onView(course.courseId)}
                        title={course.courseTitle}
                    >
                        {course.courseTitle || 'Untitled Course'}
                    </h3>
                    <p className="text-xs text-gray-500">
                        ID: <span className="font-mono font-medium text-gray-600">{course.courseId}</span>
                    </p>
                </div>

                {/* Course Details */}
                <div className="space-y-2 text-sm mb-4 flex-grow">
                    <div className="flex items-center text-gray-600">
                        <PiUsers size={16} className="mr-2 text-gray-400" />
                        <span className="font-medium">Instructors:</span>
                        <span className="ml-1 text-gray-700 line-clamp-1" title={instructorNames}>
                            {instructorNames}
                        </span>
                    </div>
                    
                    {course.durationText && (
                        <div className="flex items-center text-gray-600">
                            <PiClock size={16} className="mr-2 text-gray-400" />
                            <span className="font-medium">Duration:</span>
                            <span className="ml-1 text-gray-700">{course.durationText}</span>
                        </div>
                    )}
                    
                    <div className="flex items-center text-gray-600">
                        <PiCalendarDots size={16} className="mr-2 text-gray-400" />
                        <span className="font-medium">Upcoming Batches:</span>
                        <span className="ml-1 text-gray-700">{upcomingBatchCount}</span>
                    </div>

                    {inquiryCount > 0 && (
                        <div className="flex items-center text-gray-600">
                            <span className="font-medium">Inquiries:</span>
                            <span className="ml-1 font-semibold text-[#00906D]">{inquiryCount}</span>
                        </div>
                    )}
                </div>

                {/* Status Badge */}
                <div className="mb-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                        isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                        <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500' : 'bg-red-500'}`}></span>
                        {statusText}
                    </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-auto pt-3 border-t border-gray-200/70">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        {/* Primary Actions */}
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => onView(course.courseId)}
                                title="View Live Page"
                                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-[#00906D] transition-colors"
                            >
                                <PiEye size={18} />
                            </button>
                            <button
                                onClick={() => onEdit(course.courseId)}
                                title="Edit Course"
                                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-blue-600 transition-colors"
                            >
                                <PiPencilSimple size={18} />
                            </button>
                            <button
                                onClick={() => onClone(course.courseId, course.courseTitle)}
                                title="Clone Course"
                                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-purple-600 transition-colors"
                            >
                                <PiCopySimple size={18} />
                            </button>
                        </div>

                        {/* Secondary Actions */}
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => onToggleActive(course.courseId, !isActive)}
                                title={isActive ? "Deactivate Course" : "Activate Course"}
                                className={`p-2 rounded-md transition-colors text-xs font-medium flex items-center gap-1.5
                                    ${isActive ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'}`}
                            >
                                {isActive ? <PiToggleRight size={16} /> : <PiToggleLeft size={16} />}
                                {isActive ? 'Deactivate' : 'Activate'}
                            </button>
                            <button
                                onClick={() => onDelete(course.courseId)}
                                title="Delete Course"
                                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-red-600 transition-colors"
                            >
                                <PiTrash size={18} />
                            </button>
                        </div>
                    </div>

                    {/* View Inquiries Button */}
                    {inquiryCount > 0 && (
                        <button
                            onClick={() => onViewInquiries(course.courseId)}
                            className="mt-2 w-full py-1.5 text-xs font-medium text-[#00906D] bg-[#00906D]/10 rounded-md hover:bg-[#00906D]/20 transition-colors"
                        >
                            View {inquiryCount} Inquiries
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminCourseCard;