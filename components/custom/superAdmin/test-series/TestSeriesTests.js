// components/superadmin/test-series/TestSeriesTests.js
import React, { useState, useEffect, forwardRef, useImperativeHandle, useCallback, useMemo } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import {
    PiPlus,
    PiTrash,
    PiDotsSixVertical,
    PiClock,
    PiListNumbers,
    PiCalendarBlank,
    PiLockSimple,
    PiLockSimpleOpen,
    PiPencilSimple,
    PiWarning,
    PiCheckCircle,
    PiQuestionBold,
    PiSpinnerGap
} from 'react-icons/pi';
import { useGetTestsQuery } from '@/app/lib/redux/features/tests/testsAPi';
import { 
    useGetTestsInSeriesQuery,
    useAddTestToSeriesMutation,
    useRemoveTestFromSeriesMutation,
    useReorderTestsInSeriesMutation 
} from '@/app/lib/redux/features/test-series/testSeriesApiSlice';
import { toast } from 'react-hot-toast';
import TestSelector from './TestSelector';
import TestConfiguration from './TestConfiguration';

const TestSeriesTests = forwardRef(({ testSeriesId, mode = 'create', onTestsChange, initialTests = [] }, ref) => {
    const [showTestSelector, setShowTestSelector] = useState(false);
    const [editingTest, setEditingTest] = useState(null);
    const [showConfiguration, setShowConfiguration] = useState(false);
    const [localTests, setLocalTests] = useState(() => initialTests);
    const [isInitialized, setIsInitialized] = useState(false);
    
    // Get available tests
    const { data: availableTestsData, isLoading: isLoadingAvailable } = useGetTestsQuery({
        page: 1,
        limit: 100,
        status: 'Published'
    });
    
    // Get tests already in series (for edit mode) - but skip the query to prevent refetching
    const { 
        data: seriesTestsData, 
        isLoading: isLoadingSeriesTests,
    } = useGetTestsInSeriesQuery(testSeriesId, {
        skip: !testSeriesId || mode === 'create' || localTests.length > 0 // Skip if we already have local tests
    });
    
    // API mutations
    const [addTestToSeries] = useAddTestToSeriesMutation();
    const [removeTestFromSeries] = useRemoveTestFromSeriesMutation();
    const [reorderTestsInSeries] = useReorderTestsInSeriesMutation();
    
    // Initialize local tests from initialTests prop only once
    useEffect(() => {
        if (!isInitialized && initialTests && initialTests.length > 0) {
            setLocalTests(initialTests);
            setIsInitialized(true);
        }
    }, [initialTests, isInitialized]);
    
    // Initialize local tests from server data when in edit mode (only once)
    useEffect(() => {
        if (!isInitialized && mode === 'edit' && seriesTestsData?.tests && localTests.length === 0) {
            const formattedTests = seriesTestsData.tests.map((test, index) => ({
                ...test,
                order: index + 1,
                _id: test._id || test.id,
                isExisting: true
            }));
            setLocalTests(formattedTests);
            setIsInitialized(true);
            if (onTestsChange) {
                onTestsChange(formattedTests);
            }
        }
    }, [mode, seriesTestsData, isInitialized]);
    
    // Debounced callback for updating parent
    const updateParent = useCallback((tests) => {
        if (onTestsChange) {
            // Use setTimeout to debounce the update
            const timer = setTimeout(() => {
                onTestsChange(tests);
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [onTestsChange]);
    
    const availableTests = availableTestsData?.tests || [];
    
    // Filter out already added tests
    const filteredAvailableTests = availableTests.filter(
        test => !localTests.find(t => t._id === test._id)
    );
    
    // Handle drag end for questions
    const handleTestDragEnd = useCallback(async (result) => {
        if (!result.destination) return;
        
        const items = Array.from(localTests);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);
        
        // Update order numbers
        const updatedTests = items.map((test, index) => ({
            ...test,
            order: index + 1
        }));
        
        setLocalTests(updatedTests);
        updateParent(updatedTests);
        
        // Don't make API call in edit mode - just update local state
        // The actual update will happen when the form is saved
        if (mode === 'edit' && testSeriesId) {
            toast.success('Test order updated (will save with form)');
        }
    }, [localTests, mode, testSeriesId, updateParent]);
    
    // Add tests to series
    const handleAddTests = useCallback(async (selectedTests) => {
        const newTests = selectedTests.map((test, index) => ({
            _id: test._id,
            title: test.title,
            code: test.code,
            duration: test.duration,
            totalQuestions: test.totalQuestions,
            totalMarks: test.totalMarks || test.totalQuestions * 4,
            difficulty: test.difficulty,
            order: localTests.length + index + 1,
            testType: test.testType,
            sections: test.sections?.length || 0,
            status: test.status,
            category: test.category,
            isNew: true
        }));
        
        const updatedTests = [...localTests, ...newTests];
        setLocalTests(updatedTests);
        updateParent(updatedTests);
        setShowTestSelector(false);
        
        // Don't make API call in edit mode - just update local state
        toast.success(`${newTests.length} test(s) added to series`);
    }, [localTests, updateParent]);
    
    // Remove test from series
    const handleRemoveTest = useCallback(async (testId, testTitle) => {
        if (!confirm(`Remove "${testTitle}" from this series?`)) return;
        
        const updatedTests = localTests.filter(t => t._id !== testId);
        // Update order numbers
        updatedTests.forEach((test, index) => {
            test.order = index + 1;
        });
        
        setLocalTests(updatedTests);
        updateParent(updatedTests);
        
        // Don't make API call in edit mode - just update local state
        toast.success('Test removed from series (will save with form)');
    }, [localTests, updateParent]);
    
    // Update test configuration
    const handleUpdateTest = useCallback((testId, updates) => {
        const updatedTests = localTests.map(test => 
            test._id === testId ? { ...test, ...updates } : test
        );
        setLocalTests(updatedTests);
        updateParent(updatedTests);
        setShowConfiguration(false);
        setEditingTest(null);
        toast.success('Test configuration updated');
    }, [localTests, updateParent]);
    
    // Get tests for parent component
    const getTestsForSubmission = () => {
        return localTests.map(test => ({
            testId: test._id,
            order: test.order,
            configuration: {
                unlockDate: test.unlockDate,
                expiryDate: test.expiryDate,
                isMandatory: test.isMandatory,
                prerequisites: test.prerequisites,
                attemptLimit: test.attemptLimit,
                passPercentage: test.passPercentage
            }
        }));
    };
    
    // Expose method to parent
    useImperativeHandle(ref, () => ({
        getTests: getTestsForSubmission
    }));
    
    // Calculate section stats - memoize to prevent recalculation
    const stats = useMemo(() => {
        const totalTests = localTests.length;
        const totalQuestions = localTests.reduce((sum, test) => sum + (test.totalQuestions || 0), 0);
        const totalDuration = localTests.reduce((sum, test) => sum + (test.duration || 0), 0);
        const totalMarks = localTests.reduce((sum, test) => sum + (test.totalMarks || 0), 0);
        
        return { totalTests, totalQuestions, totalDuration, totalMarks };
    }, [localTests]);
    const isLoading = isLoadingAvailable || (mode === 'edit' && isLoadingSeriesTests && localTests.length === 0);
    
    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-12">
                <PiSpinnerGap className="animate-spin text-[#00906D]" size={32} />
                <span className="ml-2 text-gray-600">Loading tests...</span>
            </div>
        );
    }
    
    return (
        <div className="space-y-6">
            {/* Overview Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className="text-lg font-semibold">Tests Configuration</h2>
                        <p className="text-sm text-gray-600 mt-1">
                            Add and configure tests for this series. Drag to reorder.
                        </p>
                        {mode === 'edit' && (
                            <p className="text-xs text-orange-600 mt-1">
                                Note: Changes to tests will be saved when you update the test series.
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowTestSelector(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                    >
                        <PiPlus size={18} />
                        Add Tests
                    </button>
                </div>
                
                {/* Summary Stats */}
                {stats.totalTests > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">Total Tests</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalTests}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">Total Questions</p>
                            <p className="text-2xl font-bold text-blue-600">{stats.totalQuestions}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">Total Duration</p>
                            <p className="text-2xl font-bold text-green-600">
                                {Math.round(stats.totalDuration / 60)}h
                            </p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-600">Total Marks</p>
                            <p className="text-2xl font-bold text-purple-600">{stats.totalMarks}</p>
                        </div>
                    </div>
                )}
                
                {/* Tests List */}
                {localTests.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg">
                        <PiQuestionBold className="mx-auto text-gray-400 mb-4" size={48} />
                        <p className="text-gray-500 mb-4">No tests added yet</p>
                        <button
                            type="button"
                            onClick={() => setShowTestSelector(true)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                        >
                            <PiPlus size={18} />
                            Add Your First Test
                        </button>
                    </div>
                ) : (
                    <DragDropContext onDragEnd={handleTestDragEnd}>
                        <Droppable droppableId="tests">
                            {(provided) => (
                                <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className="space-y-3"
                                >
                                    {localTests.map((test, index) => (
                                        <Draggable
                                            key={test._id}
                                            draggableId={test._id}
                                            index={index}
                                        >
                                            {(provided, snapshot) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    className={`bg-white border rounded-lg p-4 ${
                                                        snapshot.isDragging ? 'shadow-lg' : ''
                                                    }`}
                                                >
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
                                                                    <div className="flex items-center gap-2">
                                                                        <h3 className="font-medium text-gray-900">
                                                                            {index + 1}. {test.title}
                                                                        </h3>
                                                                        {test.isMandatory && (
                                                                            <span className="px-2 py-0.5 text-xs bg-orange-100 text-orange-700 rounded-full">
                                                                                Mandatory
                                                                            </span>
                                                                        )}
                                                                        {test.isNew && (
                                                                            <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">
                                                                                New
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <p className="text-sm text-gray-500 mt-1">
                                                                        Code: {test.code} • {test.testType}
                                                                    </p>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                                                        test.status === 'Published' || test.status === 'Live' 
                                                                            ? 'bg-green-100 text-green-700'
                                                                            : 'bg-gray-100 text-gray-700'
                                                                    }`}>
                                                                        {test.status}
                                                                    </span>
                                                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                                                        test.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                                                        test.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                                        test.difficulty === 'Hard' ? 'bg-red-100 text-red-700' :
                                                                        'bg-purple-100 text-purple-700'
                                                                    }`}>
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
                                                                {test.unlockDate && (
                                                                    <div className="flex items-center gap-1">
                                                                        <PiCalendarBlank size={16} />
                                                                        <span>
                                                                            Unlocks: {new Date(test.unlockDate).toLocaleDateString()}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                                <div className="flex items-center gap-1">
                                                                    {test.prerequisites?.length > 0 ? (
                                                                        <>
                                                                            <PiLockSimple size={16} className="text-orange-600" />
                                                                            <span className="text-orange-600">
                                                                                {test.prerequisites.length} prerequisites
                                                                            </span>
                                                                        </>
                                                                    ) : (
                                                                        <>
                                                                            <PiLockSimpleOpen size={16} className="text-green-600" />
                                                                            <span className="text-green-600">No prerequisites</span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            
                                                            {test.expiryDate && (
                                                                <div className="mt-2 flex items-center gap-1 text-sm text-red-600">
                                                                    <PiWarning size={16} />
                                                                    <span>
                                                                        Expires: {new Date(test.expiryDate).toLocaleDateString()}
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                        
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setEditingTest(test);
                                                                    setShowConfiguration(true);
                                                                }}
                                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                                                                title="Configure Test"
                                                            >
                                                                <PiPencilSimple size={18} />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleRemoveTest(test._id, test.title)}
                                                                className="p-2 text-red-600 hover:bg-red-50 rounded"
                                                                title="Remove from Series"
                                                            >
                                                                <PiTrash size={18} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </DragDropContext>
                )}
            </div>
            
            {/* Test Access Rules */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <PiWarning className="text-blue-600 mt-0.5" size={20} />
                    <div className="text-sm text-blue-800">
                        <p className="font-medium mb-1">Test Access Rules</p>
                        <ul className="space-y-1">
                            <li>• Tests are accessed in order unless prerequisites are set</li>
                            <li>• Mandatory tests must be completed before proceeding</li>
                            <li>• Scheduled tests unlock automatically on the specified date</li>
                            <li>• Expired tests cannot be attempted but results remain accessible</li>
                        </ul>
                    </div>
                </div>
            </div>
            
            {/* Test Selector Modal */}
            {showTestSelector && (
                <TestSelector
                    availableTests={filteredAvailableTests}
                    onSelect={handleAddTests}
                    onClose={() => setShowTestSelector(false)}
                    isLoading={isLoadingAvailable}
                />
            )}
            
            {/* Test Configuration Modal */}
            {showConfiguration && editingTest && (
                <TestConfiguration
                    test={editingTest}
                    allTests={localTests}
                    onSave={(updates) => handleUpdateTest(editingTest._id, updates)}
                    onClose={() => {
                        setShowConfiguration(false);
                        setEditingTest(null);
                    }}
                />
            )}
        </div>
    );
});

TestSeriesTests.displayName = 'TestSeriesTests';

export default TestSeriesTests;