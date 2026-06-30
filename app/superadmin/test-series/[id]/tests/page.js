'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { 
    PiArrowLeft,
    PiPlus,
    PiPencilSimple,
    PiTrash,
    PiEye,
    PiDotsSixVertical,
    PiClock,
    PiListNumbers,
    PiChartBar,
    PiLockSimple,
    PiLockSimpleOpen,
    PiCalendarBlank
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { 
    useGetTestSeriesByIdQuery,
    useGetTestsInSeriesQuery,
    useRemoveTestFromSeriesMutation,
    useReorderTestsInSeriesMutation
} from '@/app/lib/redux/features/test-series/testSeriesApiSlice';

const TestManagementPage = () => {
    const params = useParams();
    const router = useRouter();
    const seriesId = params.id;
    
    const { data: seriesData, isLoading: isLoadingSeries } = useGetTestSeriesByIdQuery(seriesId);
    const { data: testsData, isLoading: isLoadingTests, refetch } = useGetTestsInSeriesQuery(seriesId);
    const [removeTest] = useRemoveTestFromSeriesMutation();
    const [reorderTests] = useReorderTestsInSeriesMutation();
    
    const [expandedTests, setExpandedTests] = useState({});

    // Toggle test expansion
    const toggleTestExpansion = (testId) => {
        setExpandedTests(prev => ({
            ...prev,
            [testId]: !prev[testId]
        }));
    };

    // Handle test removal
    const handleRemoveTest = async (testId, testTitle) => {
        if (window.confirm(`Are you sure you want to remove "${testTitle}" from this test series?`)) {
            try {
                await removeTest({ seriesId, testId }).unwrap();
                toast.success('Test removed successfully');
                refetch();
            } catch (error) {
                toast.error(error?.data?.message || 'Failed to remove test');
            }
        }
    };

    // Handle drag end
    const handleDragEnd = async (result) => {
        if (!result.destination) return;

        const items = Array.from(testsData?.tests || []);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        // Update order numbers
        const testOrder = items.map((test, index) => ({
            testId: test._id,
            order: index + 1
        }));

        try {
            await reorderTests({ seriesId, testOrder }).unwrap();
            toast.success('Test order updated successfully');
            refetch();
        } catch (error) {
            toast.error(error?.data?.message || 'Failed to reorder tests');
        }
    };

    // Get status badge color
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

    // Get difficulty badge color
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

    if (isLoadingSeries || isLoadingTests) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00906D] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading tests...</p>
                </div>
            </div>
        );
    }

    const testSeries = seriesData?.testSeries;
    const tests = testsData?.tests || [];

    return (
        <div className="p-6">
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
                        <h1 className="text-2xl font-bold text-gray-900">Manage Tests</h1>
                        <p className="text-sm text-gray-600 mt-1">{testSeries?.title}</p>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href={`/superadmin/test-series/${seriesId}/edit`}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                            Edit Series
                        </Link>
                        <Link
                            href={`/superadmin/tests/create?seriesId=${seriesId}`}
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                        >
                            <PiPlus size={18} />
                            <span>Add Test</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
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
                            <p className="text-sm text-gray-600">Total Questions</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {tests.reduce((sum, test) => sum + (test.totalQuestions || 0), 0)}
                            </p>
                        </div>
                        <PiListNumbers className="text-blue-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Duration</p>
                            <p className="text-2xl font-bold text-green-600">
                                {Math.round(tests.reduce((sum, test) => sum + (test.duration || 0), 0) / 60)}h
                            </p>
                        </div>
                        <PiClock className="text-green-400" size={32} />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Live Tests</p>
                            <p className="text-2xl font-bold text-purple-600">
                                {tests.filter(test => test.status === 'Live' || test.status === 'Published').length}
                            </p>
                        </div>
                        <PiChartBar className="text-purple-400" size={32} />
                    </div>
                </div>
            </div>

            {/* Tests List */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-4 border-b">
                    <h2 className="text-lg font-semibold text-gray-900">Tests in this Series</h2>
                    <p className="text-sm text-gray-600 mt-1">Drag and drop to reorder tests</p>
                </div>

                <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="tests">
                        {(provided) => (
                            <div
                                {...provided.droppableProps}
                                ref={provided.innerRef}
                                className="divide-y divide-gray-200"
                            >
                                {tests.length === 0 ? (
                                    <div className="p-12 text-center">
                                        <p className="text-gray-500 mb-4">No tests added yet</p>
                                        <Link
                                            href={`/superadmin/tests/create?seriesId=${seriesId}`}
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                        >
                                            <PiPlus size={18} />
                                            <span>Add First Test</span>
                                        </Link>
                                    </div>
                                ) : (
                                    tests.map((test, index) => (
                                        <Draggable
                                            key={test._id}
                                            draggableId={test._id}
                                            index={index}
                                        >
                                            {(provided, snapshot) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    className={`${
                                                        snapshot.isDragging ? 'bg-gray-50 shadow-lg' : ''
                                                    }`}
                                                >
                                                    <div className="p-4">
                                                        <div className="flex items-center gap-4">
                                                            <div
                                                                {...provided.dragHandleProps}
                                                                className="cursor-move text-gray-400"
                                                            >
                                                                <PiDotsSixVertical size={20} />
                                                            </div>

                                                            <div className="flex-1">
                                                                <div className="flex items-start justify-between">
                                                                    <div>
                                                                        <h3 className="font-medium text-gray-900">
                                                                            {test.title}
                                                                        </h3>
                                                                        <p className="text-sm text-gray-500 mt-1">
                                                                            Code: {test.code} • {test.testType}
                                                                        </p>
                                                                    </div>
                                                                    <div className="flex items-center gap-2">
                                                                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(test.status)}`}>
                                                                            {test.status}
                                                                        </span>
                                                                        <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(test.difficulty)}`}>
                                                                            {test.difficulty}
                                                                        </span>
                                                                    </div>
                                                                </div>

                                                                <div className="mt-3 flex items-center gap-6 text-sm text-gray-600">
                                                                    <div className="flex items-center gap-1">
                                                                        <PiListNumbers size={16} />
                                                                        <span>{test.totalQuestions} questions</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-1">
                                                                        <PiClock size={16} />
                                                                        <span>{test.duration} minutes</span>
                                                                    </div>
                                                                    {test.startTime && (
                                                                        <div className="flex items-center gap-1">
                                                                            <PiCalendarBlank size={16} />
                                                                            <span>
                                                                                {new Date(test.startTime).toLocaleDateString()}
                                                                            </span>
                                                                        </div>
                                                                    )}
                                                                    <div className="flex items-center gap-1">
                                                                        {test.unlocked ? (
                                                                            <>
                                                                                <PiLockSimpleOpen size={16} className="text-green-600" />
                                                                                <span className="text-green-600">Unlocked</span>
                                                                            </>
                                                                        ) : (
                                                                            <>
                                                                                <PiLockSimple size={16} className="text-red-600" />
                                                                                <span className="text-red-600">Locked</span>
                                                                            </>
                                                                        )}
                                                                    </div>
                                                                </div>

                                                                {test.prerequisites && test.prerequisites.length > 0 && (
                                                                    <div className="mt-2 text-sm text-gray-600">
                                                                        <span className="font-medium">Prerequisites:</span> {test.prerequisites.length} tests
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <div className="flex items-center gap-2">
                                                                <Link
                                                                    href={`/superadmin/tests/${test._id}`}
                                                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                                                                    title="View Test"
                                                                >
                                                                    <PiEye size={18} />
                                                                </Link>
                                                                <Link
                                                                    href={`/superadmin/tests/${test._id}/edit`}
                                                                    className="p-2 text-green-600 hover:bg-green-50 rounded"
                                                                    title="Edit Test"
                                                                >
                                                                    <PiPencilSimple size={18} />
                                                                </Link>
                                                                <Link
                                                                    href={`/superadmin/tests/${test._id}/analytics`}
                                                                    className="p-2 text-orange-600 hover:bg-orange-50 rounded"
                                                                    title="View Analytics"
                                                                >
                                                                    <PiChartBar size={18} />
                                                                </Link>
                                                                <button
                                                                    onClick={() => handleRemoveTest(test._id, test.title)}
                                                                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                                                                    title="Remove from Series"
                                                                >
                                                                    <PiTrash size={18} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </Draggable>
                                    ))
                                )}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </DragDropContext>
            </div>

            {/* Test Configuration Info */}
            <div className="mt-6 bg-blue-50 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">Test Configuration</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Attempt Limit per Test: {testSeries?.attemptLimits?.perTest === -1 ? 'Unlimited' : testSeries?.attemptLimits?.perTest}</li>
                    <li>• Total Attempt Limit: {testSeries?.attemptLimits?.total === -1 ? 'Unlimited' : testSeries?.attemptLimits?.total}</li>
                    <li>• Validity Period: {testSeries?.validityPeriod?.value} {testSeries?.validityPeriod?.unit}</li>
                    <li>• Certificate Enabled: {testSeries?.certificateEnabled ? 'Yes' : 'No'}</li>
                    {testSeries?.certificateEnabled && (
                        <li>• Passing Criteria: {testSeries?.passingCriteria?.value}% {testSeries?.passingCriteria?.type}</li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default TestManagementPage;