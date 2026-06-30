'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    PiPlus,
    PiPencil,
    PiTrash,
    PiEye,
    PiMagnifyingGlass,
    PiBookOpen,
    PiFunnel,
    PiDotsThreeVertical,
    PiCopy,
    PiToggleLeft,
    PiToggleRight,
    PiDownloadSimple,
    PiUsers,
    PiClock,
    PiListBullets
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useGetCoursesQuery, useDeleteCourseMutation, useToggleCourseStatusMutation } from '@/app/lib/redux/features/courses/coursesApi';

const CoursesListingPage = () => {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // API queries
    const { 
        data: coursesData, 
        isLoading, 
        refetch 
    } = useGetCoursesQuery({
        page: currentPage,
        limit: itemsPerPage,
        search: searchTerm,
        status: filterStatus !== 'all' ? filterStatus : undefined
    });

    const [deleteCourse] = useDeleteCourseMutation();
    const [toggleCourseStatus] = useToggleCourseStatusMutation();

    const courses = coursesData?.courses || [];
    const totalPages = Math.ceil((coursesData?.total || 0) / itemsPerPage);

    const handleDelete = async (courseId) => {
        if (window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
            try {
                await deleteCourse(courseId).unwrap();
                toast.success('Course deleted successfully');
                refetch();
            } catch (error) {
                toast.error('Failed to delete course');
            }
        }
    };

    const handleToggleStatus = async (courseId, currentStatus) => {
        try {
            const newStatus = currentStatus === 'published' ? 'draft' : 'published';
            await toggleCourseStatus({ id: courseId, status: newStatus }).unwrap();
            toast.success(`Course ${newStatus === 'published' ? 'published' : 'unpublished'} successfully`);
            refetch();
        } catch (error) {
            toast.error('Failed to update course status');
        }
    };

    const handleDuplicate = (courseId) => {
        // Navigate to create page with duplicate flag
        router.push(`/superadmin/courses/create?duplicate=${courseId}`);
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            draft: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Draft' },
            published: { bg: 'bg-green-100', text: 'text-green-700', label: 'Published' },
            archived: { bg: 'bg-red-100', text: 'text-red-700', label: 'Archived' }
        };
        const config = statusConfig[status] || statusConfig.draft;
        
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
                {config.label}
            </span>
        );
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <PiBookOpen className="text-[#00906D]" />
                            Course Management
                        </h1>
                        <p className="text-gray-600 mt-1">Manage and organize your course content</p>
                    </div>
                    <Link
                        href="/superadmin/courses/create"
                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors"
                    >
                        <PiPlus className="w-5 h-5" />
                        Create New Course
                    </Link>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1">
                        <div className="relative">
                            <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <div className="flex items-center gap-2">
                        <PiFunnel className="text-gray-500" />
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                        >
                            <option value="all">All Status</option>
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="archived">Archived</option>
                        </select>
                    </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 mt-4 text-sm text-gray-600">
                    <span>Total: <strong>{coursesData?.total || 0}</strong> courses</span>
                    <span>Published: <strong>{coursesData?.stats?.published || 0}</strong></span>
                    <span>Draft: <strong>{coursesData?.stats?.draft || 0}</strong></span>
                </div>
            </div>

            {/* Courses Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {isLoading ? (
                    <div className="p-8 text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00906D] mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading courses...</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="p-8 text-center">
                        <PiBookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
                        <p className="text-gray-600 mb-4">Start by creating your first course</p>
                        <Link
                            href="/superadmin/courses/create"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90"
                        >
                            <PiPlus className="w-5 h-5" />
                            Create Course
                        </Link>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Course
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Content
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Enrollments
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {courses.map((course) => (
                                    <tr key={course._id || course.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                {course.thumbnail && (
                                                    <img
                                                        src={course.thumbnail}
                                                        alt={course.title}
                                                        className="w-10 h-10 rounded-lg object-cover mr-3"
                                                    />
                                                )}
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {course.title}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {course.categories?.join(', ')}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                <div className="flex items-center gap-3">
                                                    <span className="flex items-center gap-1">
                                                        <PiListBullets className="w-4 h-4" />
                                                        {course.stats?.totalModules || course.modules?.length || 0} modules
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <PiClock className="w-4 h-4" />
                                                        {course.stats?.totalDuration || course.totalDuration || 0} min
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1 text-sm text-gray-900">
                                                <PiUsers className="w-4 h-4" />
                                                {course.stats?.totalEnrollments || course.enrollments || 0}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(course.settings?.status || course.status || 'draft')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                {course.pricing?.isFree ? (
                                                    <span className="text-green-600 font-medium">Free</span>
                                                ) : (
                                                    <span>₹{course.pricing?.price?.INR || course.pricing?.price || 0}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => router.push(`/superadmin/courses/${course._id || course.id}`)}
                                                    className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                                    title="View"
                                                >
                                                    <PiEye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => router.push(`/superadmin/courses/edit/${course._id || course.id}`)}
                                                    className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <PiPencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleToggleStatus(course._id || course.id, course.settings?.status || course.status || 'draft')}
                                                    className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                                    title={(course.settings?.status || course.status) === 'published' ? 'Unpublish' : 'Publish'}
                                                >
                                                    {(course.settings?.status || course.status) === 'published' ? 
                                                        <PiToggleRight className="w-4 h-4 text-green-600" /> : 
                                                        <PiToggleLeft className="w-4 h-4" />
                                                    }
                                                </button>
                                                <button
                                                    onClick={() => handleDuplicate(course._id || course.id)}
                                                    className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                                    title="Duplicate"
                                                >
                                                    <PiCopy className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(course._id || course.id)}
                                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <PiTrash className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i + 1}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-3 py-1 rounded-lg ${
                                currentPage === i + 1
                                    ? 'bg-[#00906D] text-white'
                                    : 'border border-gray-300 hover:bg-gray-50'
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default CoursesListingPage;