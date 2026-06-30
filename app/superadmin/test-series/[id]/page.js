// app/superadmin/test-series/[id]/page.js
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    PiArrowLeft,
    PiPencilSimple,
    PiTrash,
    PiClock,
    PiUsers,
    PiListNumbers,
    PiCurrencyDollar,
    PiCalendarBlank,
    PiTag,
    PiCheckCircle,
    PiXCircle,
    PiToggleLeft,
    PiToggleRight,
    PiSpinnerGap,
    PiChartBar,
    PiCertificate,
    PiTimer,
    PiLockSimple,
    PiLockSimpleOpen,
    PiEye,
    PiBookOpen,
    PiGraduationCap,
    PiTrophy,
    PiWarning,
    PiCopy,
    PiShareNetwork,
    PiGear
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { 
    useGetTestSeriesByIdQuery,
    useDeleteTestSeriesMutation,
    useToggleTestSeriesStatusMutation,
    useGetTestsInSeriesQuery
} from '@/app/lib/redux/features/test-series/testSeriesApiSlice';

const TestSeriesViewPage = () => {
    const params = useParams();
    const router = useRouter();
    const testSeriesId = params.id;
    const [activeTab, setActiveTab] = useState('overview');
    
    // API Queries
    const { data, isLoading, refetch } = useGetTestSeriesByIdQuery(testSeriesId);
    // const { data: testsData } = useGetTestsInSeriesQuery(testSeriesId);
    const [deleteTestSeries] = useDeleteTestSeriesMutation();
    const [toggleStatus] = useToggleTestSeriesStatusMutation();
    
    const testSeries = data?.testSeries;
    const tests = testSeries?.tests || [];
    
    // Parse description if it's a Lexical JSON string
    const parseDescription = (description) => {
        if (!description) return '';
        try {
            const parsed = JSON.parse(description);
            // Extract text from Lexical format
            const extractText = (node) => {
                if (node.type === 'text') return node.text;
                if (node.children) {
                    return node.children.map(extractText).join(' ');
                }
                return '';
            };
            return extractText(parsed.root);
        } catch (e) {
            // If it's not JSON, return as is
            return description;
        }
    };
    
    // Handle Delete
    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete "${testSeries?.title}"? This action cannot be undone.`)) {
            try {
                await deleteTestSeries(testSeriesId).unwrap();
                toast.success('Test series deleted successfully');
                router.push('/superadmin/test-series');
            } catch (error) {
                toast.error(error?.data?.message || 'Failed to delete test series');
            }
        }
    };
    
    // Handle Status Toggle
    const handleToggleStatus = async () => {
        try {
            await toggleStatus(testSeriesId).unwrap();
            const isPublished = testSeries?.status?.toLowerCase() === 'published';
            toast.success(`Test series ${isPublished ? 'unpublished' : 'published'} successfully`);
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to update status');
        }
    };
    
    // Copy to clipboard
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        toast.success('Copied to clipboard!');
    };
    
    // Get status color
    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'published':
            case 'active':
                return 'bg-green-100 text-green-800';
            case 'draft':
                return 'bg-gray-100 text-gray-800';
            case 'archived':
                return 'bg-red-100 text-red-800';
            case 'upcoming':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-yellow-100 text-yellow-800';
        }
    };
    
    // Get difficulty color
    const getDifficultyColor = (difficulty) => {
        switch (difficulty?.toLowerCase()) {
            case 'beginner':
                return 'bg-green-100 text-green-800';
            case 'intermediate':
                return 'bg-yellow-100 text-yellow-800';
            case 'advanced':
                return 'bg-orange-100 text-orange-800';
            case 'expert':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading test series details...</p>
                </div>
            </div>
        );
    }
    
    if (!testSeries) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <p className="text-gray-600 mb-4">Test series not found</p>
                    <Link
                        href="/superadmin/test-series"
                        className="text-[#00906D] hover:underline"
                    >
                        Back to Test Series
                    </Link>
                </div>
            </div>
        );
    }
    
    return (
        <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6">
                <Link
                    href="/superadmin/test-series"
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
                >
                    <PiArrowLeft size={20} />
                    <span>Back to Test Series</span>
                </Link>
                
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{testSeries.title}</h1>
                        <div className="flex items-center gap-4 mt-2">
                            <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(testSeries.status)}`}>
                                {testSeries.status}
                            </span>
                            <span className={`px-3 py-1 text-sm rounded-full ${getDifficultyColor(testSeries.difficulty || testSeries.metadata?.difficulty)}`}>
                                {testSeries.difficulty || testSeries.metadata?.difficulty}
                            </span>
                            {testSeries.pricing?.isFree ? (
                                <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-800">
                                    Free
                                </span>
                            ) : (
                                <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800">
                                    ₹{testSeries.pricing?.discountedPrice || testSeries.pricing?.price}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handleToggleStatus}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                                testSeries.status?.toLowerCase() === 'published'
                                    ? 'border-yellow-500 text-yellow-700 hover:bg-yellow-50'
                                    : 'border-green-500 text-green-700 hover:bg-green-50'
                            }`}
                        >
                            {testSeries.status?.toLowerCase() === 'published' ? (
                                <>
                                    <PiToggleRight size={20} />
                                    <span>Unpublish</span>
                                </>
                            ) : (
                                <>
                                    <PiToggleLeft size={20} />
                                    <span>Publish</span>
                                </>
                            )}
                        </button>
                        <Link
                            href={`/superadmin/test-series/${testSeriesId}/edit`}
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                        >
                            <PiPencilSimple size={18} />
                            <span>Edit</span>
                        </Link>
                        <button
                            onClick={handleDelete}
                            className="flex items-center gap-2 px-4 py-2 border border-red-500 text-red-600 rounded-lg hover:bg-red-50"
                            disabled={testSeries.stats?.totalEnrollments > 0}
                        >
                            <PiTrash size={18} />
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Tests</p>
                            <p className="text-2xl font-bold text-gray-900">{testSeries.stats?.totalTests || 0}</p>
                        </div>
                        <PiListNumbers className="text-gray-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Questions</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {testSeries.stats?.totalQuestions || 0}
                            </p>
                        </div>
                        <PiBookOpen className="text-blue-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Marks</p>
                            <p className="text-2xl font-bold text-indigo-600">
                                {testSeries.stats?.totalMarks || 0}
                            </p>
                        </div>
                        <PiTag className="text-indigo-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Enrollments</p>
                            <p className="text-2xl font-bold text-green-600">{testSeries.stats?.totalEnrollments || 0}</p>
                        </div>
                        <PiUsers className="text-green-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Attempts</p>
                            <p className="text-2xl font-bold text-orange-600">{testSeries.stats?.totalAttempts || 0}</p>
                        </div>
                        <PiPencilSimple className="text-orange-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Avg Score</p>
                            <p className="text-2xl font-bold text-purple-600">{testSeries.stats?.averageScore || 0}%</p>
                        </div>
                        <PiChartBar className="text-purple-400" size={32} />
                    </div>
                </div>
            </div>
            
            {/* Navigation Tabs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
                <div className="border-b">
                    <nav className="flex space-x-8 px-6" aria-label="Tabs">
                        {[
                            { id: 'overview', label: 'Overview', icon: PiEye },
                            { id: 'tests', label: 'Tests', icon: PiListNumbers },
                            { id: 'pricing', label: 'Pricing & Access', icon: PiCurrencyDollar },
                            { id: 'settings', label: 'Settings', icon: PiGear },
                        ].map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                                        py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2
                                        ${activeTab === tab.id
                                            ? 'border-[#00906D] text-[#00906D]'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }
                                    `}
                                >
                                    <Icon size={18} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>
                
                {/* Tab Content */}
                <div className="p-6">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Basic Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Category</p>
                                        <p className="font-medium">{testSeries.category}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Subcategory</p>
                                        <p className="font-medium">{testSeries.subcategory || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Target Exam</p>
                                        <p className="font-medium">{testSeries.metadata?.targetExam || testSeries.targetExam || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Language</p>
                                        <p className="font-medium">{testSeries.metadata?.language || 'English'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Created On</p>
                                        <p className="font-medium">
                                            {new Date(testSeries.createdAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Last Updated</p>
                                        <p className="font-medium">
                                            {new Date(testSeries.updatedAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    {testSeries.publishedAt && (
                                        <div>
                                            <p className="text-sm text-gray-600">Published On</p>
                                            <p className="font-medium">
                                                {new Date(testSeries.publishedAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    )}
                                    <div>
                                        <p className="text-sm text-gray-600">Completion Rate</p>
                                        <p className="font-medium">
                                            {testSeries.stats?.completionRate || 0}%
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Description</h3>
                                <div className="prose max-w-none">
                                    <p className="text-gray-700">{parseDescription(testSeries.description)}</p>
                                </div>
                            </div>
                            
                            {testSeries.features && testSeries.features.length > 0 && (
                                <div>
                                    <h3 className="text-lg font-semibold mb-2">Key Features</h3>
                                    <ul className="space-y-2">
                                        {testSeries.features.map((feature, index) => (
                                            <li key={index} className="flex items-start gap-2">
                                                <PiCheckCircle className="text-green-600 mt-0.5" size={20} />
                                                <span className="text-gray-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            
                            {testSeries.tags && testSeries.tags.length > 0 && (
                                <div>
                                    <h3 className="text-lg font-semibold mb-2">Tags</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {testSeries.tags.map((tag, index) => (
                                            <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            <div>
                                <h3 className="text-lg font-semibold mb-2">URL & SEO</h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-gray-600">Slug</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <code className="bg-gray-100 px-3 py-1 rounded text-sm">
                                                /test-series/{testSeries.slug}
                                            </code>
                                            <button
                                                onClick={() => copyToClipboard(`/test-series/${testSeries.slug}`)}
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                <PiCopy size={18} />
                                            </button>
                                        </div>
                                    </div>
                                    {testSeries.metaTitle && (
                                        <div>
                                            <p className="text-sm text-gray-600">Meta Title</p>
                                            <p className="text-gray-700">{testSeries.metaTitle}</p>
                                        </div>
                                    )}
                                    {testSeries.metaDescription && (
                                        <div>
                                            <p className="text-sm text-gray-600">Meta Description</p>
                                            <p className="text-gray-700">{testSeries.metaDescription}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {/* Tests Tab */}
                    {activeTab === 'tests' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Tests in this Series</h3>
                                <Link
                                    href={`/superadmin/test-series/${testSeriesId}/tests`}
                                    className="text-[#00906D] hover:underline text-sm"
                                >
                                    Manage Tests →
                                </Link>
                            </div>
                            
                            {tests.length === 0 ? (
                                <div className="text-center py-8">
                                    <p className="text-gray-500 mb-4">No tests added yet</p>
                                    <Link
                                        href={`/superadmin/test-series/${testSeriesId}/tests`}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                    >
                                        <PiListNumbers size={18} />
                                        <span>Add Tests</span>
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {tests.map((testItem, index) => {
                                        const test = testItem.test; // Access nested test object
                                        return (
                                            <div key={testItem._id} className="border rounded-lg p-4">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="font-medium text-gray-900">
                                                                {testItem.orderIndex}. {test?.title || 'Untitled Test'}
                                                            </h4>
                                                            <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(test?.status)}`}>
                                                                {test?.status || 'N/A'}
                                                            </span>
                                                        </div>
                                                        {test?.code && (
                                                            <p className="text-xs text-gray-500 mt-1">Code: {test.code}</p>
                                                        )}
                                                        {test?.description && (
                                                            <p className="text-sm text-gray-600 mt-1">{test.description}</p>
                                                        )}
                                                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                                                            <span className="flex items-center gap-1">
                                                                <PiListNumbers size={16} />
                                                                {test?.totalQuestions || 0} questions
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <PiClock size={16} />
                                                                {test?.duration || 0} minutes
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <PiTag size={16} />
                                                                {test?.totalMarks || 0} marks
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <PiBookOpen size={16} />
                                                                {test?.testType || 'N/A'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(test?.difficulty)}`}>
                                                            {test?.difficulty || 'N/A'}
                                                        </span>
                                                        {testItem.isLocked ? (
                                                            <PiLockSimple className="text-orange-600" size={20} />
                                                        ) : (
                                                            <PiLockSimpleOpen className="text-green-600" size={20} />
                                                        )}
                                                    </div>
                                                </div>
                                                {(testItem.unlockDate || testItem.dueDate) && (
                                                    <div className="mt-3 pt-3 border-t flex gap-4 text-xs text-gray-600">
                                                        {testItem.unlockDate && (
                                                            <div className="flex items-center gap-1">
                                                                <PiCalendarBlank size={14} />
                                                                <span>Unlocks: {new Date(testItem.unlockDate).toLocaleDateString()}</span>
                                                            </div>
                                                        )}
                                                        {testItem.dueDate && (
                                                            <div className="flex items-center gap-1">
                                                                <PiCalendarBlank size={14} />
                                                                <span>Due: {new Date(testItem.dueDate).toLocaleDateString()}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}
                    
                    {/* Pricing & Access Tab */}
                    {activeTab === 'pricing' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Pricing Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Pricing Model</p>
                                        <p className="font-medium">
                                            {testSeries.pricing?.isFree ? 'Free' : 'Paid'}
                                        </p>
                                    </div>
                                    {!testSeries.pricing?.isFree && (
                                        <>
                                            <div>
                                                <p className="text-sm text-gray-600">Currency</p>
                                                <p className="font-medium">{testSeries.pricing?.currency || 'INR'}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Regular Price</p>
                                                <p className="font-medium">₹{testSeries.pricing?.price}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Discounted Price</p>
                                                <p className="font-medium">
                                                    {testSeries.pricing?.discountedPrice ? 
                                                        `₹${testSeries.pricing.discountedPrice}` : 
                                                        'No discount'
                                                    }
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Access Settings</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Access Type</p>
                                        <p className="font-medium capitalize">{testSeries.access?.type || 'Lifetime'}</p>
                                    </div>
                                    {testSeries.access?.type === 'limited' && (
                                        <div>
                                            <p className="text-sm text-gray-600">Duration</p>
                                            <p className="font-medium">
                                                {testSeries.access?.durationValue} {testSeries.access?.durationUnit}
                                            </p>
                                        </div>
                                    )}
                                    <div>
                                        <p className="text-sm text-gray-600">Enrollment Limit</p>
                                        <p className="font-medium">
                                            {testSeries.enrollmentLimit || testSeries.settings?.enrollmentLimit || 0} 
                                            {(testSeries.enrollmentLimit || testSeries.settings?.enrollmentLimit) === 0 ? ' (Unlimited)' : ''}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Current Enrollments</p>
                                        <p className="font-medium">{testSeries.stats?.totalEnrollments || 0}</p>
                                    </div>
                                </div>
                            </div>
                            
                            {(testSeries.enrollmentStartDate || testSeries.enrollmentEndDate) && (
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Enrollment Period</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {testSeries.enrollmentStartDate && (
                                            <div>
                                                <p className="text-sm text-gray-600">Start Date</p>
                                                <p className="font-medium">
                                                    {new Date(testSeries.enrollmentStartDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        )}
                                        {testSeries.enrollmentEndDate && (
                                            <div>
                                                <p className="text-sm text-gray-600">End Date</p>
                                                <p className="font-medium">
                                                    {new Date(testSeries.enrollmentEndDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    
                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Test Attempt Settings</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Attempts Per Test</p>
                                        <p className="font-medium">
                                            {testSeries.settings?.attemptLimits?.perTest === -1 ? 
                                                'Unlimited' : 
                                                testSeries.settings?.attemptLimits?.perTest || 1
                                            }
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Total Attempts Allowed</p>
                                        <p className="font-medium">
                                            {testSeries.settings?.attemptLimits?.total === -1 ? 
                                                'Unlimited' : 
                                                testSeries.settings?.attemptLimits?.total || 'N/A'
                                            }
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Validity Period</p>
                                        <p className="font-medium">
                                            {testSeries.settings?.validityPeriod?.value} {testSeries.settings?.validityPeriod?.unit || 'days'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Certificate Settings</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        {testSeries.settings?.certificateEnabled ? (
                                            <PiCheckCircle className="text-green-600" size={20} />
                                        ) : (
                                            <PiXCircle className="text-red-600" size={20} />
                                        )}
                                        <span>Certificate {testSeries.settings?.certificateEnabled ? 'Enabled' : 'Disabled'}</span>
                                    </div>
                                    {testSeries.settings?.certificateEnabled && (
                                        <>
                                            <div>
                                                <p className="text-sm text-gray-600">Certificate Template</p>
                                                <p className="font-medium capitalize">
                                                    {testSeries.settings?.certificateTemplate || 'Default'}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Passing Criteria</p>
                                                <p className="font-medium">
                                                    {testSeries.settings?.passingCriteria?.value}% 
                                                    {testSeries.settings?.passingCriteria?.type === 'percentage' ? ' of total marks' : ''}
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Features</h3>
                                <div className="space-y-2">
                                    {[
                                        { key: 'detailedAnalytics', label: 'Detailed Analytics', icon: PiChartBar },
                                        { key: 'compareWithToppers', label: 'Compare with Toppers', icon: PiTrophy },
                                        { key: 'leaderboard', label: 'Leaderboard', icon: PiGraduationCap },
                                        { key: 'discussionForum', label: 'Discussion Forum', icon: PiUsers },
                                    ].map(feature => (
                                        <div key={feature.key} className="flex items-center gap-3">
                                            {testSeries.settings?.features?.[feature.key] ? (
                                                <PiCheckCircle className="text-green-600" size={20} />
                                            ) : (
                                                <PiXCircle className="text-red-600" size={20} />
                                            )}
                                            <feature.icon className="text-gray-400" size={20} />
                                            <span>{feature.label}</span>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="mt-4">
                                    <p className="text-sm text-gray-600">Solution Access</p>
                                    <p className="font-medium capitalize">
                                        {testSeries.settings?.features?.solutionAccess?.replace(/_/g, ' ') || 'After Attempt'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                        <Link
                            href={`/superadmin/test-series/${testSeriesId}/tests`}
                            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                            <PiListNumbers size={18} />
                            <span>Manage Tests</span>
                        </Link>
                        <Link
                            href={`/superadmin/test-series/${testSeriesId}/analytics`}
                            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                            <PiChartBar size={18} />
                            <span>View Analytics</span>
                        </Link>
                    </div>
                    <button
                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        onClick={() => copyToClipboard(window.location.href)}
                    >
                        <PiShareNetwork size={18} />
                        <span>Share</span>
                    </button>
                </div>
            </div>
            
            {/* Warning for Enrolled Series */}
            {testSeries.stats?.totalEnrollments > 0 && (
                <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <PiWarning className="text-yellow-600 mt-0.5" size={20} />
                        <div className="text-sm text-yellow-800">
                            <p className="font-medium mb-1">Active Enrollments</p>
                            <p>This test series has {testSeries.stats.totalEnrollments} active enrollments. Some actions may be restricted to prevent disruption to enrolled students.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestSeriesViewPage;