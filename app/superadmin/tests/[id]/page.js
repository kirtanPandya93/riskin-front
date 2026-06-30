'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    PiArrowLeft,
    PiPencilSimple,
    PiTrash,
    PiEye,
    PiChartBar,
    PiClock,
    PiListNumbers,
    PiCalendarBlank,
    PiLockSimple,
    PiLockSimpleOpen,
    PiUsers,
    PiCheckCircle,
    PiXCircle,
    PiMinusCircle,
    PiInfo,
    PiGear,
    PiSpinnerGap,
    PiDownloadSimple,
    PiUploadSimple
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import {
    useGetTestByIdAdminQuery,
    useDeleteTestMutation,
    useToggleTestStatusMutation
} from '@/app/lib/redux/features/tests/testsAPi';

const TestDetailsPage = () => {
    const params = useParams();
    const router = useRouter();
    const testId = params.id;
    
    const [activeTab, setActiveTab] = useState('overview');
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    
    // API Queries
    const { data: testData, isLoading, refetch } = useGetTestByIdAdminQuery(testId);
    const [deleteTest, { isLoading: isDeleting }] = useDeleteTestMutation();
    const [toggleStatus, { isLoading: isToggling }] = useToggleTestStatusMutation();
    
    const test = testData?.test || testData;
    
    // Handle Delete
    const handleDelete = async () => {
        try {
            await deleteTest(testId).unwrap();
            toast.success('Test deleted successfully');
            router.push('/superadmin/tests');
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to delete test');
        }
        setShowDeleteModal(false);
    };
    
    // Handle Status Toggle
    const handleToggleStatus = async () => {
        try {
            await toggleStatus(testId).unwrap();
            toast.success(`Test ${test.status === 'Published' ? 'unpublished' : 'published'} successfully`);
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to update status');
        }
    };
    
    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'Published':
            case 'Live':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'Draft':
                return 'bg-gray-100 text-gray-800 border-gray-200';
            case 'Scheduled':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Completed':
                return 'bg-purple-100 text-purple-800 border-purple-200';
            default:
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        }
    };
    
    // Get difficulty color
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
    
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading test details...</p>
                </div>
            </div>
        );
    }
    
    if (!test) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <p className="text-gray-600 mb-4">Test not found</p>
                    <Link
                        href="/superadmin/tests"
                        className="text-[#00906D] hover:underline"
                    >
                        Back to Tests
                    </Link>
                </div>
            </div>
        );
    }
    
    const tabs = [
        { id: 'overview', label: 'Overview', icon: PiInfo },
        { id: 'questions', label: 'Questions', icon: PiListNumbers },
        { id: 'settings', label: 'Settings', icon: PiGear },
        { id: 'analytics', label: 'Analytics', icon: PiChartBar },
        { id: 'attempts', label: 'Attempts', icon: PiUsers }
    ];
    
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b">
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/superadmin/tests"
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    <PiArrowLeft size={20} />
                                </Link>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">{test.title}</h1>
                                    <div className="flex items-center gap-4 mt-2">
                                        <span className="text-sm text-gray-500">Code: {test.code}</span>
                                        <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(test.status)}`}>
                                            {test.status}
                                        </span>
                                        <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(test.difficulty)}`}>
                                            {test.difficulty}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={handleToggleStatus}
                                    disabled={isToggling}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                                >
                                    {isToggling ? (
                                        <PiSpinnerGap className="animate-spin" size={18} />
                                    ) : test.status === 'Published' || test.status === 'Live' ? (
                                        <span className="flex items-center gap-2">
                                            <PiLockSimple size={18} />
                                            Unpublish
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <PiLockSimpleOpen size={18} />
                                            Publish
                                        </span>
                                    )}
                                </button>

                                <Link
                                    href={`/superadmin/tests/${testId}/edit`}
                                    className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] flex items-center gap-2"
                                >
                                    <PiPencilSimple size={18} />
                                    Edit Test
                                </Link>

                                <button
                                    onClick={() => setShowDeleteModal(true)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                    <PiTrash size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Navigation Tabs */}
            <div className="bg-white border-b">
                <div className="px-4 sm:px-6 lg:px-8">
                    <nav className="flex space-x-8 overflow-x-auto" aria-label="Tabs">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                                        py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 whitespace-nowrap
                                        ${activeTab === tab.id
                                            ? 'border-[#00906D] text-[#00906D]'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }
                                    `}
                                >
                                    <Icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </div>
            
            {/* Content */}
            <div className="px-4 sm:px-6 lg:px-8 py-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Info */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Description */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Description</h3>
                                <p className="text-gray-600">
                                    {test.description || 'No description provided'}
                                </p>
                            </div>
                            
                            {/* Instructions */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Instructions</h3>
                                <div className="prose max-w-none text-gray-600">
                                    {test.instructions?.general ? (
                                        <div dangerouslySetInnerHTML={{ __html: test.instructions.general }} />
                                    ) : (
                                        <p>No instructions provided</p>
                                    )}
                                </div>
                            </div>
                            
                            {/* Sections */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Test Sections</h3>
                                <div className="space-y-3">
                                    {test.sections?.map((section, index) => (
                                        <div key={section._id || index} className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h4 className="font-medium text-gray-900">
                                                        {section.name}
                                                    </h4>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {section.questions?.length || 0} questions • {section.marks || 0} marks
                                                    </p>
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Order: {section.order}
                                                </div>
                                            </div>
                                        </div>
                                    )) || (
                                        <p className="text-gray-500">No sections defined</p>
                                    )}
                                </div>
                            </div>
                            
                            {/* Marking Scheme */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Marking Scheme</h3>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center p-4 bg-green-50 rounded-lg">
                                        <PiCheckCircle className="text-green-600 mx-auto mb-2" size={24} />
                                        <p className="text-sm text-gray-600">Correct Answer</p>
                                        <p className="text-xl font-bold text-green-600">
                                            +{test.markingScheme?.correct || 0}
                                        </p>
                                    </div>
                                    <div className="text-center p-4 bg-red-50 rounded-lg">
                                        <PiXCircle className="text-red-600 mx-auto mb-2" size={24} />
                                        <p className="text-sm text-gray-600">Incorrect Answer</p>
                                        <p className="text-xl font-bold text-red-600">
                                            {test.markingScheme?.incorrect || 0}
                                        </p>
                                    </div>
                                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                                        <PiMinusCircle className="text-gray-600 mx-auto mb-2" size={24} />
                                        <p className="text-sm text-gray-600">Unattempted</p>
                                        <p className="text-xl font-bold text-gray-600">
                                            {test.markingScheme?.unattempted || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Stats */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Stats</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Type</span>
                                        <span className="text-sm font-medium">{test.testType}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Category</span>
                                        <span className="text-sm font-medium">{test.category}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Duration</span>
                                        <span className="text-sm font-medium">{test.duration} mins</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Total Questions</span>
                                        <span className="text-sm font-medium">{test.totalQuestions || 0}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Total Marks</span>
                                        <span className="text-sm font-medium">{test.totalMarks || 0}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Passing %</span>
                                        <span className="text-sm font-medium">{test.passingPercentage || 0}%</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Schedule Info */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Schedule</h3>
                                <div className="space-y-4">
                                    {test.startTime && (
                                        <div>
                                            <p className="text-sm text-gray-600">Start Time</p>
                                            <p className="text-sm font-medium">
                                                {new Date(test.startTime).toLocaleString()}
                                            </p>
                                        </div>
                                    )}
                                    {test.endTime && (
                                        <div>
                                            <p className="text-sm text-gray-600">End Time</p>
                                            <p className="text-sm font-medium">
                                                {new Date(test.endTime).toLocaleString()}
                                            </p>
                                        </div>
                                    )}
                                    {!test.startTime && !test.endTime && (
                                        <p className="text-sm text-gray-500">No schedule set</p>
                                    )}
                                </div>
                            </div>
                            
                            {/* Access Info */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Access Control</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        {test.accessMode === 'open' ? (
                                            <>
                                                <PiLockSimpleOpen className="text-green-600" size={20} />
                                                <span className="text-sm">Public Access</span>
                                            </>
                                        ) : (
                                            <>
                                                <PiLockSimple className="text-orange-600" size={20} />
                                                <span className="text-sm">Enrolled Students Only</span>
                                            </>
                                        )}
                                    </div>
                                    {test.isTimeBound && (
                                        <div className="flex items-center gap-2">
                                            <PiClock className="text-blue-600" size={20} />
                                            <span className="text-sm">Time Bound Test</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Questions Tab */}
                {activeTab === 'questions' && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-medium text-gray-900">Test Questions</h3>
                            <Link
                                href={`/superadmin/tests/${testId}/edit?tab=questions`}
                                className="text-[#00906D] hover:underline text-sm"
                            >
                                Edit Questions
                            </Link>
                        </div>
                        
                        {test?.sections?.map((section, sectionIndex) => (
                            <div key={section._id || sectionIndex} className="mb-8">
                                <h4 className="font-medium text-gray-900 mb-4">
                                    {section?.name} ({section?.questions?.length || 0} questions)
                                </h4>
                                <div className="space-y-3">
                                    {section?.questions?.map((questionId, qIndex) => (
                                        <div key={questionId?._id} className="border border-gray-200 rounded-lg p-4">
                                            <p className="text-sm text-gray-600">
                                                Q{qIndex + 1} : {questionId?.questionText}
                                            </p>
                                        </div>
                                    )) || (
                                        <p className="text-gray-500 text-sm">No questions in this section</p>
                                    )}
                                </div>
                            </div>
                        )) || (
                            <p className="text-gray-500">No sections found</p>
                        )}
                    </div>
                )}
                
                {/* Settings Tab */}
                {activeTab === 'settings' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Test Settings</h3>
                            <div className="space-y-3">
                                <SettingItem 
                                    label="Shuffle Questions" 
                                    value={test.shuffleQuestions} 
                                />
                                <SettingItem 
                                    label="Shuffle Options" 
                                    value={test.shuffleOptions} 
                                />
                                <SettingItem 
                                    label="Show Question Palette" 
                                    value={test.showQuestionPalette} 
                                />
                                <SettingItem 
                                    label="Allow Navigation" 
                                    value={test.allowQuestionNavigation} 
                                />
                                <SettingItem 
                                    label="Auto Submit" 
                                    value={test.autoSubmit} 
                                />
                            </div>
                        </div>
                        
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Solution Settings</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Solution Available</span>
                                    <span className="text-sm font-medium">
                                        {test.solutionAvailable ? 'Yes' : 'No'}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Release Mode</span>
                                    <span className="text-sm font-medium">
                                        {test.solutionReleaseMode || 'Not set'}
                                    </span>
                                </div>
                                <SettingItem 
                                    label="Show Correct Answers" 
                                    value={test.showCorrectAnswers} 
                                />
                                <SettingItem 
                                    label="Show Explanations" 
                                    value={test.showExplanations} 
                                />
                                <SettingItem 
                                    label="Show Score Breakdown" 
                                    value={test.showScoreBreakdown} 
                                />
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Analytics Tab */}
                {activeTab === 'analytics' && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Test Analytics</h3>
                        <p className="text-gray-500">Analytics data will be displayed here</p>
                    </div>
                )}
                
                {/* Attempts Tab */}
                {activeTab === 'attempts' && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Student Attempts</h3>
                        <p className="text-gray-500">Student attempts will be displayed here</p>
                    </div>
                )}
            </div>
            
            {/* Delete Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Delete Test</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete &quot;{test.title}&quot;? This action cannot be undone.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                            >
                                {isDeleting ? (
                                    <PiSpinnerGap className="animate-spin" size={18} />
                                ) : (
                                    'Delete Test'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Helper component for settings display
const SettingItem = ({ label, value }) => (
    <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{label}</span>
        <span className={`text-sm font-medium ${value ? 'text-green-600' : 'text-gray-400'}`}>
            {value ? 'Enabled' : 'Disabled'}
        </span>
    </div>
);

export default TestDetailsPage;