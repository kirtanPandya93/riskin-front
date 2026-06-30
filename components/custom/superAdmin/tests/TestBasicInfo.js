'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { 
    PiInfo,
    PiTextT,
    PiBookOpen,
    PiTarget,
    PiClock,
    PiChartBar
} from 'react-icons/pi';

const TestBasicInfo = () => {
    const { register, formState: { errors } } = useFormContext();
    
    const testTypes = [
        { value: 'Practice', label: 'Practice Test', description: 'For regular practice and skill improvement' },
        { value: 'Mock', label: 'Mock Test', description: 'Simulates actual exam conditions' },
        { value: 'Diagnostic', label: 'Diagnostic Test', description: 'Identifies strengths and weaknesses' },
        { value: 'Chapter', label: 'Chapter Test', description: 'Tests specific chapter knowledge' },
        { value: 'Full Length', label: 'Full Length Test', description: 'Complete exam simulation' },
        { value: 'Sectional', label: 'Sectional Test', description: 'Tests specific sections or topics' }
    ];
    
    const difficultyLevels = [
        { value: 'Easy', label: 'Easy', color: 'text-green-600' },
        { value: 'Medium', label: 'Medium', color: 'text-yellow-600' },
        { value: 'Hard', label: 'Hard', color: 'text-red-600' }
    ];
    
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                    <PiInfo className="text-[#00906D]" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
                </div>
                <p className="text-sm text-gray-600">
                    Provide the essential details about your test
                </p>
            </div>
            
            {/* Title and Code */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <span className="flex items-center gap-2">
                                <PiTextT size={16} />
                                Test Title *
                            </span>
                        </label>
                        <input
                            type="text"
                            {...register('title', { required: 'Test title is required' })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                                errors.title ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="e.g., JEE Main Mock Test - Physics"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                        )}
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Test Code
                        </label>
                        <input
                            type="text"
                            {...register('code')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                            placeholder="Auto-generated"
                            readOnly
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            This code will be auto-generated based on the title
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Description and Instructions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <span className="flex items-center gap-2">
                                <PiBookOpen size={16} />
                                Description
                            </span>
                        </label>
                        <textarea
                            {...register('description')}
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="Provide a brief description of what this test covers..."
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Instructions
                        </label>
                        <textarea
                            {...register('instructions')}
                            rows={6}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="Enter test instructions that will be shown to students before they start..."
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            You can use basic HTML for formatting (e.g., &lt;b&gt;, &lt;ul&gt;, &lt;li&gt;)
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Test Type */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <label className="block text-sm font-medium text-gray-700 mb-4">
                    <span className="flex items-center gap-2">
                        <PiTarget size={16} />
                        Test Type *
                    </span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {testTypes.map((type) => (
                        <label
                            key={type.value}
                            className="relative flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
                        >
                            <input
                                type="radio"
                                {...register('testType', { required: 'Test type is required' })}
                                value={type.value}
                                className="mt-1 text-[#00906D] focus:ring-[#00906D]"
                            />
                            <div className="ml-3">
                                <span className="block text-sm font-medium text-gray-900">
                                    {type.label}
                                </span>
                                <span className="block text-xs text-gray-500 mt-1">
                                    {type.description}
                                </span>
                            </div>
                        </label>
                    ))}
                </div>
                {errors.testType && (
                    <p className="mt-2 text-sm text-red-600">{errors.testType.message}</p>
                )}
            </div>
            
            {/* Category */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <label className="block text-sm font-medium text-gray-700 mb-4">
                    <span className="flex items-center gap-2">
                        <PiBookOpen size={16} />
                        Category *
                    </span>
                </label>
                <select
                    {...register('category', { required: 'Category is required' })}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                        errors.category ? 'border-red-500' : 'border-gray-300'
                    }`}
                >
                    <option value="">Select Category</option>
                    <option value="Market Risk">Market Risk</option>
                    <option value="Credit Risk">Credit Risk</option>
                    <option value="Operational Risk">Operational Risk</option>
                    <option value="Liquidity Risk">Liquidity Risk</option>
                    <option value="Quantitative Finance">Quantitative Finance</option>
                    <option value="Financial Derivatives">Financial Derivatives</option>
                    <option value="Risk Analytics">Risk Analytics</option>
                    <option value="Portfolio Management">Portfolio Management</option>
                    <option value="Financial Modeling">Financial Modeling</option>
                    <option value="Regulatory Compliance">Regulatory Compliance</option>
                    <option value="Enterprise Risk Management">Enterprise Risk Management</option>
                    <option value="Financial Engineering">Financial Engineering</option>
                </select>
                {errors.category && (
                    <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                )}
            </div>
            
            {/* Difficulty and Duration */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <span className="flex items-center gap-2">
                                <PiChartBar size={16} />
                                Difficulty Level *
                            </span>
                        </label>
                        <select
                            {...register('difficulty', { required: 'Difficulty level is required' })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                                errors.difficulty ? 'border-red-500' : 'border-gray-300'
                            }`}
                        >
                            {difficultyLevels.map((level) => (
                                <option key={level.value} value={level.value}>
                                    {level.label}
                                </option>
                            ))}
                        </select>
                        {errors.difficulty && (
                            <p className="mt-1 text-sm text-red-600">{errors.difficulty.message}</p>
                        )}
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <span className="flex items-center gap-2">
                                <PiClock size={16} />
                                Duration (minutes) *
                            </span>
                        </label>
                        <input
                            type="number"
                            {...register('duration', { 
                                required: 'Duration is required',
                                min: { value: 1, message: 'Duration must be at least 1 minute' },
                                max: { value: 480, message: 'Duration cannot exceed 480 minutes' }
                            })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                                errors.duration ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="180"
                        />
                        {errors.duration && (
                            <p className="mt-1 text-sm text-red-600">{errors.duration.message}</p>
                        )}
                        <p className="mt-1 text-xs text-gray-500">
                            Total time available for the test (1-480 minutes)
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Tips for Creating Tests</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Choose a clear, descriptive title that helps students understand the test content</li>
                    <li>• Select the appropriate test type based on your testing objectives</li>
                    <li>• Set realistic duration based on the number and complexity of questions</li>
                    <li>• Provide clear instructions about test rules and marking scheme</li>
                </ul>
            </div>
        </div>
    );
};

export default TestBasicInfo;