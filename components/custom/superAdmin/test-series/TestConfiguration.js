// components/custom/superAdmin/test-series/TestConfiguration.js
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
    PiX,
    PiCalendarBlank,
    PiLockSimple,
    PiWarning,
    PiInfo
} from 'react-icons/pi';

const TestConfiguration = ({ test, allTests, onSave, onClose }) => {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors }
    } = useForm({
        defaultValues: {
            unlockDate: test.unlockDate || '',
            expiryDate: test.expiryDate || '',
            isMandatory: test.isMandatory || false,
            prerequisites: test.prerequisites || [],
            attemptLimit: test.attemptLimit || 1,
            passPercentage: test.passPercentage || 0,
            showResultsImmediately: test.showResultsImmediately !== false,
            allowReview: test.allowReview !== false,
            shuffleQuestions: test.shuffleQuestions || false,
            shuffleOptions: test.shuffleOptions || false,
            negativeMarking: test.negativeMarking || false,
            negativeMarkingValue: test.negativeMarkingValue || 0.25,
        }
    });

    const isMandatory = watch('isMandatory');
    const negativeMarking = watch('negativeMarking');
    
    // Get available tests for prerequisites (exclude current test)
    const availablePrerequisites = allTests.filter(t => t.id !== test.id);

    const onSubmit = (data) => {
        // Clean up data
        const updates = {
            ...data,
            unlockDate: data.unlockDate || null,
            expiryDate: data.expiryDate || null,
            attemptLimit: parseInt(data.attemptLimit) || 1,
            passPercentage: parseFloat(data.passPercentage) || 0,
            negativeMarkingValue: negativeMarking ? parseFloat(data.negativeMarkingValue) : 0,
        };
        
        onSave(updates);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">Configure Test</h2>
                        <p className="text-sm text-gray-600 mt-1">{test.title}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <PiX size={20} />
                    </button>
                </div>

                {/* Content */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                    {/* Schedule Settings */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                            <PiCalendarBlank size={20} />
                            Schedule Settings
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Unlock Date
                                </label>
                                <input
                                    type="datetime-local"
                                    {...register('unlockDate')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    When students can start attempting this test
                                </p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Expiry Date
                                </label>
                                <input
                                    type="datetime-local"
                                    {...register('expiryDate', {
                                        validate: value => {
                                            if (value && watch('unlockDate') && value < watch('unlockDate')) {
                                                return 'Expiry date must be after unlock date';
                                            }
                                            return true;
                                        }
                                    })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                />
                                {errors.expiryDate && (
                                    <p className="text-xs text-red-600 mt-1">{errors.expiryDate.message}</p>
                                )}
                                <p className="text-xs text-gray-500 mt-1">
                                    After this date, test cannot be attempted
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Access Control */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                            <PiLockSimple size={20} />
                            Access Control
                        </h3>
                        
                        <div className="space-y-3">
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('isMandatory')}
                                    className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                                />
                                <div>
                                    <span className="text-sm font-medium text-gray-700">Mandatory Test</span>
                                    <p className="text-xs text-gray-500">
                                        Students must complete this test to proceed in the series
                                    </p>
                                </div>
                            </label>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Prerequisites
                                </label>
                                <select
                                    multiple
                                    {...register('prerequisites')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D] min-h-[100px]"
                                >
                                    {availablePrerequisites.map(prereqTest => (
                                        <option key={prereqTest.id} value={prereqTest.id}>
                                            {prereqTest.title}
                                        </option>
                                    ))}
                                </select>
                                <p className="text-xs text-gray-500 mt-1">
                                    Hold Ctrl/Cmd to select multiple prerequisites
                                </p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Attempt Limit
                                    </label>
                                    <input
                                        type="number"
                                        {...register('attemptLimit', {
                                            required: 'Attempt limit is required',
                                            min: { value: 1, message: 'Minimum 1 attempt' },
                                            max: { value: 10, message: 'Maximum 10 attempts' }
                                        })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                    />
                                    {errors.attemptLimit && (
                                        <p className="text-xs text-red-600 mt-1">{errors.attemptLimit.message}</p>
                                    )}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Pass Percentage
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        {...register('passPercentage', {
                                            min: { value: 0, message: 'Cannot be negative' },
                                            max: { value: 100, message: 'Cannot exceed 100%' }
                                        })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                    />
                                    {errors.passPercentage && (
                                        <p className="text-xs text-red-600 mt-1">{errors.passPercentage.message}</p>
                                    )}
                                    <p className="text-xs text-gray-500 mt-1">
                                        0% means no pass/fail criteria
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Test Settings */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                            <PiInfo size={20} />
                            {`Test Settings `}
                        </h3>
                        
                        <div className="space-y-3">
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('showResultsImmediately')}
                                    className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                                />
                                <div>
                                    <span className="text-sm font-medium text-gray-700">Show Results Immediately</span>
                                    <p className="text-xs text-gray-500">
                                        Display score and answers right after submission
                                    </p>
                                </div>
                            </label>
                            
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('allowReview')}
                                    className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                                />
                                <div>
                                    <span className="text-sm font-medium text-gray-700">Allow Review</span>
                                    <p className="text-xs text-gray-500">
                                        Students can review their answers after submission
                                    </p>
                                </div>
                            </label>
                            
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('shuffleQuestions')}
                                    className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                                />
                                <div>
                                    <span className="text-sm font-medium text-gray-700">Shuffle Questions</span>
                                    <p className="text-xs text-gray-500">
                                        Randomize question order for each student
                                    </p>
                                </div>
                            </label>
                            
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('shuffleOptions')}
                                    className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                                />
                                <div>
                                    <span className="text-sm font-medium text-gray-700">Shuffle Options</span>
                                    <p className="text-xs text-gray-500">
                                        Randomize MCQ option order
                                    </p>
                                </div>
                            </label>
                            
                            <div>
                                <label className="flex items-center gap-3 mb-2">
                                    <input
                                        type="checkbox"
                                        {...register('negativeMarking')}
                                        className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                                    />
                                    <span className="text-sm font-medium text-gray-700">Enable Negative Marking</span>
                                </label>
                                
                                {negativeMarking && (
                                    <div className="ml-7">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Negative Marks per Wrong Answer
                                        </label>
                                        <input
                                            type="number"
                                            step="0.25"
                                            {...register('negativeMarkingValue', {
                                                min: { value: 0, message: 'Cannot be negative' },
                                                max: { value: 1, message: 'Cannot exceed 1 mark' }
                                            })}
                                            className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        />
                                        {errors.negativeMarkingValue && (
                                            <p className="text-xs text-red-600 mt-1">{errors.negativeMarkingValue.message}</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Warning for Mandatory Tests */}
                    {isMandatory && (
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <PiWarning className="text-orange-600 mt-0.5" size={20} />
                                <div className="text-sm text-orange-800">
                                    <p className="font-medium mb-1">Mandatory Test Selected</p>
                                    <p>Students must complete this test before proceeding to subsequent tests in the series. Make sure this is intentional.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </form>

                {/* Footer */}
                <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit(onSubmit)}
                        className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                    >
                        Save Configuration
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TestConfiguration;