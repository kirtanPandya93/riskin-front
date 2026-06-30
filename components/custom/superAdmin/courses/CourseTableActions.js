'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
    PiDotsThreeVertical,
    PiEye,
    PiPencilSimple,
    PiChartBar,
    PiCopy,
    PiToggleLeft,
    PiToggleRight,
    PiTrash,
    PiUsers,
    PiDownloadSimple
} from 'react-icons/pi';
import { COURSE_STATUS } from '@/app/lib/constants/courseConstants';

const CourseTableActions = ({ 
    course, 
    onView, 
    onEdit, 
    onAnalytics, 
    onClone, 
    onTogglePublish, 
    onDelete,
    onViewStudents,
    onExportData 
}) => {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);
    
    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };
        
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    
    const isPublished = course.status === COURSE_STATUS.PUBLISHED;
    const hasEnrollments = course.enrollmentCount > 0;
    
    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
                <PiDotsThreeVertical size={20} />
            </button>
            
            {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                        {/* View */}
                        <button
                            onClick={() => {
                                onView();
                                setShowMenu(false);
                            }}
                            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                            <PiEye size={16} />
                            View Course
                        </button>
                        
                        {/* Edit */}
                        <button
                            onClick={() => {
                                onEdit();
                                setShowMenu(false);
                            }}
                            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                            <PiPencilSimple size={16} />
                            Edit Course
                        </button>
                        
                        {/* Analytics */}
                        <button
                            onClick={() => {
                                onAnalytics();
                                setShowMenu(false);
                            }}
                            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                            <PiChartBar size={16} />
                            View Analytics
                        </button>
                        
                        {/* View Students */}
                        {hasEnrollments && (
                            <button
                                onClick={() => {
                                    onViewStudents && onViewStudents();
                                    setShowMenu(false);
                                }}
                                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <PiUsers size={16} />
                                View Students ({course.enrollmentCount})
                            </button>
                        )}
                        
                        <div className="border-t border-gray-100 my-1"></div>
                        
                        {/* Clone */}
                        <button
                            onClick={() => {
                                onClone();
                                setShowMenu(false);
                            }}
                            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                            <PiCopy size={16} />
                            Clone Course
                        </button>
                        
                        {/* Toggle Publish */}
                        <button
                            onClick={() => {
                                onTogglePublish();
                                setShowMenu(false);
                            }}
                            className={`flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-50 ${
                                isPublished ? 'text-yellow-600' : 'text-green-600'
                            }`}
                        >
                            {isPublished ? (
                                <>
                                    <PiToggleLeft size={16} />
                                    Unpublish
                                </>
                            ) : (
                                <>
                                    <PiToggleRight size={16} />
                                    Publish
                                </>
                            )}
                        </button>
                        
                        {/* Export Data */}
                        {onExportData && (
                            <button
                                onClick={() => {
                                    onExportData();
                                    setShowMenu(false);
                                }}
                                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <PiDownloadSimple size={16} />
                                Export Data
                            </button>
                        )}
                        
                        <div className="border-t border-gray-100 my-1"></div>
                        
                        {/* Delete */}
                        <button
                            onClick={() => {
                                onDelete();
                                setShowMenu(false);
                            }}
                            disabled={hasEnrollments}
                            className={`flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-red-50 ${
                                hasEnrollments 
                                    ? 'text-gray-400 cursor-not-allowed' 
                                    : 'text-red-600'
                            }`}
                            title={hasEnrollments ? 'Cannot delete course with enrollments' : 'Delete course'}
                        >
                            <PiTrash size={16} />
                            Delete Course
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseTableActions;