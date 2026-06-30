'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
    PiPlus,
    PiPencilSimple,
    PiTrash,
    PiEye,
    PiChartBar,
    PiClock,
    PiListNumbers,
    PiCalendarBlank,
    PiLockSimple,
    PiLockSimpleOpen,
    PiMagnifyingGlass,
    PiFunnel,
    PiDownloadSimple,
    PiCopy
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useGetTestsQuery, useDeleteTestMutation } from '@/app/lib/redux/features/tests/testsAPi';

const TestListPage = () => {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterDifficulty, setFilterDifficulty] = useState('all');
    const [filterType, setFilterType] = useState('all');
    
    const { data: testsData, isLoading, refetch } = useGetTestsQuery({
        search: searchTerm,
        status: filterStatus !== 'all' ? filterStatus : undefined,
        difficulty: filterDifficulty !== 'all' ? filterDifficulty : undefined,
        testType: filterType !== 'all' ? filterType : undefined
    });
    
    const [deleteTest] = useDeleteTestMutation();
    
    const handleDeleteTest = async (testId, testTitle) => {
        if (window.confirm(`Are you sure you want to delete "${testTitle}"? This action cannot be undone.`)) {
            try {
                await deleteTest(testId).unwrap();
                toast.success('Test deleted successfully');
                refetch();
            } catch (error) {
                toast.error(error?.data?.message || 'Failed to delete test');
            }
        }
    };
    
    const handleDuplicateTest = async (testId) => {
        // TODO: Implement test duplication
        toast.info('Test duplication feature coming soon');
    };
    
    const getStatusColor = (status) => {
        switch (status) {
            case 'Published':
            case 'Live':
                return 'bg-green-100 text-green-800';
            case 'Draft':
                return 'bg-gray-100 text-gray-800';
            case 'Scheduled':
                return 'bg-blue-100 text-blue-800';
            case 'Completed':
                return 'bg-purple-100 text-purple-800';
            default:
                return 'bg-yellow-100 text-yellow-800';
        }
    };
    
    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy':
                return 'bg-green-100 text-green-800';
            case 'Medium':
                return 'bg-yellow-100 text-yellow-800';
            case 'Hard':
                return 'bg-red-100 text-red-800';
            case 'Expert':
                return 'bg-purple-100 text-purple-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    
    const getTypeColor = (type) => {
        switch (type) {
            case 'Practice':
                return 'bg-blue-100 text-blue-800';
            case 'Mock':
                return 'bg-indigo-100 text-indigo-800';
            case 'Diagnostic':
                return 'bg-orange-100 text-orange-800';
            case 'Chapter':
                return 'bg-teal-100 text-teal-800';
            case 'Full Length':
                return 'bg-purple-100 text-purple-800';
            case 'Sectional':
                return 'bg-pink-100 text-pink-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00906D] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading tests...</p>
                </div>
            </div>
        );
    }
    
    const tests = testsData?.tests || [];
    
    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Test Management</h1>
                        <p className="text-sm text-gray-600 mt-1">Manage all tests across the platform</p>
                    </div>
                    <div className="flex gap-3">
                        {/* <Link
                            href="/superadmin/questions"
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                            Question Bank
                        </Link> */}
                        <Link
                            href="/superadmin/tests/create"
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                        >
                            <PiPlus size={18} />
                            <span>Create Test</span>
                        </Link>
                    </div>
                </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Tests</p>
                            <p className="text-2xl font-bold text-gray-900">{tests.length}</p>
                        </div>
                        <PiListNumbers className="text-gray-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Live Tests</p>
                            <p className="text-2xl font-bold text-green-600">
                                {tests.filter(t => t.status === 'Live' || t.status === 'Published').length}
                            </p>
                        </div>
                        <PiLockSimpleOpen className="text-green-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Draft Tests</p>
                            <p className="text-2xl font-bold text-gray-600">
                                {tests.filter(t => t.status === 'Draft').length}
                            </p>
                        </div>
                        <PiLockSimple className="text-gray-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Questions</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {tests.reduce((sum, test) => sum + (test.totalQuestions || 0), 0)}
                            </p>
                        </div>
                        <PiListNumbers className="text-blue-400" size={32} />
                    </div>
                </div>
            </div>
            
            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search tests..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            />
                        </div>
                    </div>
                    
                    {/* Status Filter */}
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                        >
                            <option value="all">All Status</option>
                            <option value="Draft">Draft</option>
                            <option value="Published">Published</option>
                            <option value="Live">Live</option>
                            <option value="Scheduled">Scheduled</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    
                    {/* Difficulty Filter */}
                    <div>
                        <select
                            value={filterDifficulty}
                            onChange={(e) => setFilterDifficulty(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                        >
                            <option value="all">All Difficulty</option>
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                            <option value="Expert">Expert</option>
                        </select>
                    </div>
                    
                    {/* Type Filter */}
                    <div>
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                        >
                            <option value="all">All Types</option>
                            <option value="Practice">Practice</option>
                            <option value="Mock">Mock</option>
                            <option value="Diagnostic">Diagnostic</option>
                            <option value="Chapter">Chapter</option>
                            <option value="Full Length">Full Length</option>
                            <option value="Sectional">Sectional</option>
                        </select>
                    </div>
                </div>
            </div>
            
            {/* Tests Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Test Details
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Type & Difficulty
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Questions & Duration
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Schedule
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {tests.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center">
                                        <p className="text-gray-500 mb-4">No tests found</p>
                                        <Link
                                            href="/superadmin/tests/create"
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                        >
                                            <PiPlus size={18} />
                                            <span>Create First Test</span>
                                        </Link>
                                    </td>
                                </tr>
                            ) : (
                                tests.map((test) => (
                                    <tr key={test._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{test.title}</p>
                                                <p className="text-sm text-gray-500">Code: {test.code}</p>
                                                {test.description && (
                                                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                                                        {test.description}
                                                    </p>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-2">
                                                <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getTypeColor(test.testType)}`}>
                                                    {test.testType}
                                                </span>
                                                <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getDifficultyColor(test.difficulty)}`}>
                                                    {test.difficulty}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            <div className="flex flex-col gap-1">
                                                <span className="flex items-center gap-1">
                                                    <PiListNumbers size={16} />
                                                    {test.totalQuestions} questions
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <PiClock size={16} />
                                                    {test.duration} mins
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(test.status)}`}>
                                                {test.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {test.startTime ? (
                                                <div className="flex flex-col gap-1">
                                                    <span className="flex items-center gap-1">
                                                        <PiCalendarBlank size={16} />
                                                        {new Date(test.startTime).toLocaleDateString()}
                                                    </span>
                                                    <span className="text-xs">
                                                        {new Date(test.startTime).toLocaleTimeString()}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400">Not scheduled</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href={`/superadmin/tests/${test._id}`}
                                                    className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                                                    title="View Test"
                                                >
                                                    <PiEye size={18} />
                                                </Link>
                                                <Link
                                                    href={`/superadmin/tests/${test._id}/edit`}
                                                    className="p-1 text-green-600 hover:bg-green-50 rounded"
                                                    title="Edit Test"
                                                >
                                                    <PiPencilSimple size={18} />
                                                </Link>
                                                <Link
                                                    href={`/superadmin/tests/${test._id}/analytics`}
                                                    className="p-1 text-orange-600 hover:bg-orange-50 rounded"
                                                    title="Analytics"
                                                >
                                                    <PiChartBar size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => handleDuplicateTest(test._id)}
                                                    className="p-1 text-purple-600 hover:bg-purple-50 rounded"
                                                    title="Duplicate Test"
                                                >
                                                    <PiCopy size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteTest(test._id, test.title)}
                                                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                                                    title="Delete Test"
                                                >
                                                    <PiTrash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TestListPage;