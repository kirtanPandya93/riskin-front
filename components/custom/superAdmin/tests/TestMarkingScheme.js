'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { 
    PiCertificate,
    PiInfo,
    PiCheckCircle,
    PiXCircle,
    PiMinusCircle,
    PiCalculator
} from 'react-icons/pi';

const TestMarkingScheme = () => {
    const { register, watch, formState: { errors } } = useFormContext();
    
    const correctAnswer = watch('markingScheme.correctAnswer');
    const incorrectAnswer = watch('markingScheme.incorrectAnswer');
    const unattempted = watch('markingScheme.unattempted');
    const partialMarking = watch('markingScheme.partialMarking');
    
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                    <PiCertificate className="text-[#00906D]" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">Marking Scheme</h2>
                </div>
                <p className="text-sm text-gray-600">
                    Configure how questions will be scored in this test
                </p>
            </div>
            
            {/* Basic Marking */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Marking Configuration</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Correct Answer Marks */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <span className="flex items-center gap-2">
                                <PiCheckCircle className="text-green-600" size={16} />
                                Correct Answer Marks *
                            </span>
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            {...register('markingScheme.correctAnswer', { 
                                required: 'Marks for correct answer is required',
                                min: { value: 0.1, message: 'Marks must be greater than 0' },
                                max: { value: 100, message: 'Marks cannot exceed 100' }
                            })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                                errors.markingScheme?.correctAnswer ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="4"
                        />
                        {errors.markingScheme?.correctAnswer && (
                            <p className="mt-1 text-sm text-red-600">{errors.markingScheme.correctAnswer.message}</p>
                        )}
                        <p className="mt-1 text-xs text-gray-500">
                            Points awarded for correct answers
                        </p>
                    </div>
                    
                    {/* Incorrect Answer Marks */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <span className="flex items-center gap-2">
                                <PiXCircle className="text-red-600" size={16} />
                                Incorrect Answer Marks
                            </span>
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            {...register('markingScheme.incorrectAnswer', {
                                min: { value: -100, message: 'Negative marks cannot be less than -100' },
                                max: { value: 0, message: 'Incorrect answer marks should be 0 or negative' }
                            })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                                errors.markingScheme?.incorrectAnswer ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="-1"
                        />
                        {errors.markingScheme?.incorrectAnswer && (
                            <p className="mt-1 text-sm text-red-600">{errors.markingScheme.incorrectAnswer.message}</p>
                        )}
                        <p className="mt-1 text-xs text-gray-500">
                            Points deducted for wrong answers (use negative values)
                        </p>
                    </div>
                    
                    {/* Unattempted Marks */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <span className="flex items-center gap-2">
                                <PiMinusCircle className="text-gray-600" size={16} />
                                Unattempted Marks
                            </span>
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            {...register('markingScheme.unattempted', {
                                min: { value: -100, message: 'Marks cannot be less than -100' },
                                max: { value: 100, message: 'Marks cannot exceed 100' }
                            })}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                                errors.markingScheme?.unattempted ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="0"
                        />
                        {errors.markingScheme?.unattempted && (
                            <p className="mt-1 text-sm text-red-600">{errors.markingScheme.unattempted.message}</p>
                        )}
                        <p className="mt-1 text-xs text-gray-500">
                            Points for questions not attempted
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Advanced Marking Options */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">{`Advanced Marking Options (Test, Not working)`}</h3>
                
                <div className="space-y-6">
                    {/* Partial Marking */}
                    <div>
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('markingScheme.partialMarking')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Enable Partial Marking
                            </span>
                        </label>
                        <p className="mt-1 text-xs text-gray-500 ml-6">
                            Allow partial marks for questions like Multiple Select where students can get partial credit
                        </p>
                    </div>
                    
                    {/* Section-wise Marking */}
                    <div>
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('markingScheme.sectionWiseMarking')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Section-wise Marking
                            </span>
                        </label>
                        <p className="mt-1 text-xs text-gray-500 ml-6">
                            Allow different marking schemes for different sections
                        </p>
                    </div>
                    
                    {/* Bonus Marks */}
                    <div>
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('markingScheme.allowBonusMarks')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Allow Bonus Marks
                            </span>
                        </label>
                        <p className="mt-1 text-xs text-gray-500 ml-6">
                            Enable awarding bonus marks for exceptional answers in subjective questions
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Marking Preview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                    <span className="flex items-center gap-2">
                        <PiCalculator size={20} />
                        Marking Preview
                    </span>
                </h3>
                
                <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-4">
                        Based on your marking scheme, here&apos;s how questions will be scored:
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <PiCheckCircle className="text-green-600" size={20} />
                                <span className="font-medium text-green-800">Correct Answer</span>
                            </div>
                            <p className="text-2xl font-bold text-green-600">
                                +{correctAnswer || 0} marks
                            </p>
                        </div>
                        
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <PiXCircle className="text-red-600" size={20} />
                                <span className="font-medium text-red-800">Incorrect Answer</span>
                            </div>
                            <p className="text-2xl font-bold text-red-600">
                                {incorrectAnswer || 0} marks
                            </p>
                        </div>
                        
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <PiMinusCircle className="text-gray-600" size={20} />
                                <span className="font-medium text-gray-800">Unattempted</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-600">
                                {unattempted || 0} marks
                            </p>
                        </div>
                    </div>
                    
                    {/* Example Calculation */}
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">Example Calculation</h4>
                        <p className="text-sm text-blue-800">
                            For a test with 100 questions:
                        </p>
                        <ul className="text-sm text-blue-800 mt-2 space-y-1">
                            <li>• 80 correct answers: 80 × {correctAnswer || 0} = {80 * (correctAnswer || 0)} marks</li>
                            <li>• 15 incorrect answers: 15 × ({incorrectAnswer || 0}) = {15 * (incorrectAnswer || 0)} marks</li>
                            <li>• 5 unattempted: 5 × {unattempted || 0} = {5 * (unattempted || 0)} marks</li>
                            <li className="font-medium pt-1 border-t border-blue-300">
                                Total Score: {80 * (correctAnswer || 0) + 15 * (incorrectAnswer || 0) + 5 * (unattempted || 0)} marks
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            {/* Grading Scale */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Grading Scale (Optional)</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Passing Percentage
                        </label>
                        <input
                            type="number"
                            {...register('markingScheme.passingPercentage')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="60"
                            min="0"
                            max="100"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Minimum percentage required to pass
                        </p>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Excellence Percentage
                        </label>
                        <input
                            type="number"
                            {...register('markingScheme.excellencePercentage')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="85"
                            min="0"
                            max="100"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Percentage for excellence recognition
                        </p>
                    </div>
                </div>
                
                {/* Grade Scale */}
                <div className="mt-6">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Grade Scale</h4>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
                        <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                            <div className="font-bold text-green-800">A+</div>
                            <div className="text-green-600">90-100%</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                            <div className="font-bold text-green-700">A</div>
                            <div className="text-green-600">80-89%</div>
                        </div>
                        <div className="text-center p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <div className="font-bold text-yellow-800">B</div>
                            <div className="text-yellow-600">70-79%</div>
                        </div>
                        <div className="text-center p-3 bg-orange-50 border border-orange-200 rounded">
                            <div className="font-bold text-orange-800">C</div>
                            <div className="text-orange-600">60-69%</div>
                        </div>
                        <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                            <div className="font-bold text-red-800">F</div>
                            <div className="text-red-600">Below 60%</div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Marking Scheme Tips</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Consider your target audience when setting negative marking</li>
                    <li>• Partial marking is useful for Multiple Select questions</li>
                    <li>• Set clear passing criteria to help students understand expectations</li>
                    <li>• Use bonus marks sparingly to maintain fairness</li>
                    <li>• Test your marking scheme with sample questions before finalizing</li>
                </ul>
            </div>
        </div>
    );
};

export default TestMarkingScheme;