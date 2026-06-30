'use client';

import React, { useState, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';
import {
    PiTestTube,
    PiPlus,
    PiTrash,
    PiLink,
    PiClock,
    PiListChecks,
    PiWarning
} from 'react-icons/pi';
import { useGetTestsQuery } from '@/app/lib/redux/features/tests/testsAPi';

const TestManager = ({ moduleIndex }) => {
    const { watch, setValue } = useFormContext();
    const [testMode, setTestMode] = useState('none'); // 'none', 'existing', 'create'
    
    const moduleName = `modules.${moduleIndex}`;
    const moduleData = watch(moduleName);
    const moduleTest = moduleData?.test;

    // Fetch available tests for linking
    const { data: availableTests, isLoading: isLoadingTests } = useGetTestsQuery();

    useEffect(() => {
        if (moduleTest) {
            setTestMode(moduleTest.type === 'linked' ? 'existing' : 'create');
        }
    }, [moduleTest]);

    const handleTestModeChange = (mode) => {
        setTestMode(mode);
        
        if (mode === 'none') {
            setValue(`${moduleName}.test`, null);
        } else if (mode === 'existing') {
            setValue(`${moduleName}.test`, {
                type: 'linked',
                testId: null,
                title: '',
                duration: 0,
                questions: 0
            });
        } else if (mode === 'create') {
            setValue(`${moduleName}.test`, {
                type: 'custom',
                title: '',
                description: '',
                duration: 30,
                questions: [],
                passingScore: 70,
                attempts: 1
            });
        }
    };

    const testOptions = availableTests?.tests?.map(test => ({
        value: test._id || test.id,
        label: `${test.title} (${test.questions?.length || 0} questions, ${test.duration} min)`
    })) || [];

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-base font-medium text-gray-900 flex items-center">
                    <PiTestTube className="w-4 h-4 mr-2 text-[#00906D]" />
                    Module Test
                </h4>
            </div>

            {/* Test Mode Selection */}
            <div className="space-y-4">
                <div className="flex space-x-4">
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="radio"
                            name={`test-mode-${moduleIndex}`}
                            checked={testMode === 'none'}
                            onChange={() => handleTestModeChange('none')}
                            className="mr-2"
                        />
                        <span className="text-sm text-gray-700">No Test</span>
                    </label>
                    
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="radio"
                            name={`test-mode-${moduleIndex}`}
                            checked={testMode === 'existing'}
                            onChange={() => handleTestModeChange('existing')}
                            className="mr-2"
                        />
                        <span className="text-sm text-gray-700">Link Existing Test</span>
                    </label>
                    
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="radio"
                            name={`test-mode-${moduleIndex}`}
                            checked={testMode === 'create'}
                            onChange={() => handleTestModeChange('create')}
                            className="mr-2"
                        />
                        <span className="text-sm text-gray-700">Create New Test</span>
                    </label>
                </div>

                {/* Link Existing Test */}
                {testMode === 'existing' && (
                    <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                        <FormField
                            type="select"
                            name={`${moduleName}.test.testId`}
                            label="Select Test"
                            placeholder="Choose a test from the library"
                            options={testOptions}
                            rules={{ required: 'Please select a test' }}
                            isLoading={isLoadingTests}
                        />
                        
                        {watch(`${moduleName}.test.testId`) && (
                            <div className="bg-white rounded-lg p-3 border border-gray-200">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <PiTestTube className="w-5 h-5 text-[#00906D]" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                {testOptions.find(t => t.value === watch(`${moduleName}.test.testId`))?.label}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                This test will be available at the end of the module
                                            </p>
                                        </div>
                                    </div>
                                    <a
                                        href={`/superadmin/tests/${watch(`${moduleName}.test.testId`)}/edit`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-[#00906D] hover:text-[#00906D]/80 flex items-center"
                                    >
                                        <PiLink className="w-4 h-4 mr-1" />
                                        View Test
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Create New Test */}
                {testMode === 'create' && (
                    <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                type="text"
                                name={`${moduleName}.test.title`}
                                label="Test Title"
                                placeholder="e.g., Module 1 Assessment"
                                rules={{ required: 'Test title is required' }}
                            />
                            
                            <FormField
                                type="number"
                                name={`${moduleName}.test.duration`}
                                label="Duration (minutes)"
                                placeholder="30"
                                icon={PiClock}
                                rules={{ 
                                    required: 'Duration is required',
                                    min: { value: 5, message: 'Minimum 5 minutes' }
                                }}
                            />
                        </div>

                        <FormField
                            type="textarea"
                            name={`${moduleName}.test.description`}
                            label="Test Description"
                            placeholder="Describe what this test covers"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                type="number"
                                name={`${moduleName}.test.passingScore`}
                                label="Passing Score (%)"
                                placeholder="70"
                                rules={{ 
                                    required: 'Passing score is required',
                                    min: { value: 0, message: 'Must be at least 0' },
                                    max: { value: 100, message: 'Cannot exceed 100' }
                                }}
                            />
                            
                            <FormField
                                type="number"
                                name={`${moduleName}.test.attempts`}
                                label="Max Attempts"
                                placeholder="1"
                                rules={{ 
                                    required: 'Max attempts is required',
                                    min: { value: 1, message: 'At least 1 attempt required' }
                                }}
                            />
                        </div>

                        {/* Question Management */}
                        <div className="border-t pt-4">
                            <div className="flex items-center justify-between mb-3">
                                <h5 className="text-sm font-medium text-gray-900 flex items-center">
                                    <PiListChecks className="w-4 h-4 mr-2" />
                                    Questions ({watch(`${moduleName}.test.questions`)?.length || 0})
                                </h5>
                                
                                <button
                                    type="button"
                                    onClick={() => {
                                        // Navigate to question builder
                                        window.open('/superadmin/tests/create?embedded=true', '_blank');
                                    }}
                                    className="px-3 py-1.5 bg-[#00906D] text-white text-sm rounded-lg hover:bg-[#00906D]/90 transition-colors flex items-center"
                                >
                                    <PiPlus className="w-4 h-4 mr-1" />
                                    Add Questions
                                </button>
                            </div>

                            {(!watch(`${moduleName}.test.questions`) || watch(`${moduleName}.test.questions`).length === 0) ? (
                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                    <div className="flex items-start">
                                        <PiWarning className="w-5 h-5 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm text-yellow-800">
                                                No questions added yet
                                            </p>
                                            <p className="text-xs text-yellow-600 mt-1">
                                                You&apos;ll need to add questions before publishing this module
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-white rounded-lg border border-gray-200 p-3">
                                    <ul className="space-y-2">
                                        {watch(`${moduleName}.test.questions`).map((question, index) => (
                                            <li key={index} className="flex items-center justify-between text-sm">
                                                <span className="text-gray-700">
                                                    {index + 1}. {question.title}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {question.type} • {question.points} pts
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Test Settings */}
                        <div className="border-t pt-4">
                            <h5 className="text-sm font-medium text-gray-900 mb-3">Test Settings</h5>
                            <div className="space-y-3">
                                <FormField
                                    type="switch"
                                    name={`${moduleName}.test.shuffleQuestions`}
                                    label="Shuffle Questions"
                                    subLabel="Randomize question order for each attempt"
                                />
                                
                                <FormField
                                    type="switch"
                                    name={`${moduleName}.test.showResults`}
                                    label="Show Results Immediately"
                                    subLabel="Display score and answers after submission"
                                />
                                
                                <FormField
                                    type="switch"
                                    name={`${moduleName}.test.requiredToProgress`}
                                    label="Required to Progress"
                                    subLabel="Students must pass this test to access next module"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TestManager;