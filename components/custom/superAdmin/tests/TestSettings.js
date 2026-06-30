'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { 
    PiGear,
    PiEye,
    PiEyeSlash,
    PiShuffle,
    PiCalculator,
    PiClock,
    PiMonitor,
    PiWebcam,
    PiLockSimple,
    PiArrowsClockwise,
    PiListNumbers,
    PiPlay,
    PiStop
} from 'react-icons/pi';

const TestSettings = () => {
    const { register, watch } = useFormContext();
    
    const showSolutions = watch('settings.showSolutions');
    const proctoringEnabled = watch('proctoring.enabled');
    
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                    <PiGear className="text-[#00906D]" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">{`Test Settings (Not Working - Test)`}</h2>
                </div>
                <p className="text-sm text-gray-600">
                    Configure the test-taking experience and behavior
                </p>
            </div>
            
            {/* Question Display Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Question Display Settings</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Shuffle Questions */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.shuffleQuestions')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiShuffle size={16} />
                                Shuffle Questions
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Randomize the order of questions for each student
                        </p>
                    </div>
                    
                    {/* Shuffle Options */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.shuffleOptions')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiArrowsClockwise size={16} />
                                Shuffle Answer Options
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Randomize the order of answer choices (A, B, C, D)
                        </p>
                    </div>
                    
                    {/* Show Question Palette */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.showQuestionPalette')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiListNumbers size={16} />
                                Show Question Palette
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Display a question navigation panel for easy jumping between questions
                        </p>
                    </div>
                    
                    {/* Allow Question Navigation */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.allowQuestionNavigation')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiArrowsClockwise size={16} />
                                Allow Question Navigation
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Allow students to move back and forth between questions
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Test Interface Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Test Interface Settings</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Show Calculator */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.showCalculator')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiCalculator size={16} />
                                Show Calculator
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Provide a built-in calculator for mathematical calculations
                        </p>
                    </div>
                    
                    {/* Show Timer */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.showTimer')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiClock size={16} />
                                Show Timer
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Display remaining time to students during the test
                        </p>
                    </div>
                    
                    {/* Enable Section Navigation */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.enableSectionNavigation')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiListNumbers size={16} />
                                Enable Section Navigation
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Allow students to switch between different test sections
                        </p>
                    </div>
                    
                    {/* Auto Submit */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.autoSubmit')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiStop size={16} />
                                Auto Submit on Time Up
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Automatically submit the test when time expires
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Review and Results Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Review and Results Settings</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Allow Review */}
                    <div className="space-y-4">
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('settings.allowReview')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiEye size={16} />
                                Allow Review Before Submit
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Let students review their answers before final submission
                        </p>
                    </div>
                    
                    {/* Show Solutions */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Show Solutions
                            </label>
                            <select
                                {...register('settings.showSolutions')}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            >
                                <option value="never">Never Show Solutions</option>
                                <option value="after_submission">After Submission</option>
                                <option value="after_test_ends">After Test Ends</option>
                                <option value="immediate">Immediately After Each Question</option>
                            </select>
                        </div>
                        <p className="text-xs text-gray-500">
                            When to show correct answers and explanations to students
                        </p>
                    </div>
                </div>
                
                {showSolutions !== 'never' && (
                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800">
                            <strong>Note:</strong> Showing solutions immediately or after submission may impact the security of your questions for future use.
                        </p>
                    </div>
                )}
            </div>
            
            {/* Proctoring Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Proctoring and Security</h3>
                
                <div className="space-y-6">
                    {/* Enable Proctoring */}
                    <div>
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('proctoring.enabled')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <PiMonitor size={16} />
                                Enable Proctoring
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Enable automated proctoring features for this test
                        </p>
                    </div>
                    
                    {proctoringEnabled && (
                        <div className="ml-6 space-y-4 p-4 bg-gray-50 rounded-lg">
                            {/* Webcam Monitoring */}
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('proctoring.webcam')}
                                    className="text-[#00906D] focus:ring-[#00906D] rounded"
                                />
                                <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <PiWebcam size={16} />
                                    Webcam Monitoring
                                </span>
                            </label>
                            
                            {/* Screen Recording */}
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('proctoring.screen')}
                                    className="text-[#00906D] focus:ring-[#00906D] rounded"
                                />
                                <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <PiMonitor size={16} />
                                    Screen Recording
                                </span>
                            </label>
                            
                            {/* Tab Switch Detection */}
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('proctoring.tabSwitch')}
                                    className="text-[#00906D] focus:ring-[#00906D] rounded"
                                />
                                <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <PiArrowsClockwise size={16} />
                                    Tab Switch Detection
                                </span>
                            </label>
                            
                            {/* Fullscreen Mode */}
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('proctoring.fullscreen')}
                                    className="text-[#00906D] focus:ring-[#00906D] rounded"
                                />
                                <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <PiLockSimple size={16} />
                                    Force Fullscreen Mode
                                </span>
                            </label>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Auto-save Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Auto-save and Backup</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Auto-save Interval (seconds)
                        </label>
                        <input
                            type="number"
                            {...register('settings.autoSaveInterval')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="30"
                            min="10"
                            max="300"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            How often to automatically save student progress (10-300 seconds)
                        </p>
                    </div>
                    
                    <div>
                        <label className="flex items-center gap-3 mt-8">
                            <input
                                type="checkbox"
                                {...register('settings.enableBackup')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Enable Answer Backup
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Create backup copies of student answers for recovery
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Warning Messages */}
            <div className="bg-orange-50 rounded-lg p-4">
                <h4 className="font-medium text-orange-900 mb-2">Important Security Considerations</h4>
                <ul className="text-sm text-orange-800 space-y-1">
                    <li>• Enabling proctoring features requires student consent and appropriate privacy notices</li>
                    <li>• Tab switch detection may not work on all devices and browsers</li>
                    <li>• Fullscreen mode can be disabled by tech-savvy students</li>
                    <li>• Consider the technical requirements and accessibility implications of your settings</li>
                    <li>• Test your settings thoroughly before conducting actual exams</li>
                </ul>
            </div>
            
            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Settings Recommendations</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Enable question shuffling for high-stakes tests to prevent cheating</li>
                    <li>• Use the calculator feature for math and science tests</li>
                    <li>• Set auto-save to 30 seconds for optimal balance between performance and data safety</li>
                    <li>• Consider showing solutions after the test ends for learning purposes</li>
                    <li>• Use proctoring features judiciously based on the test importance and context</li>
                </ul>
            </div>
        </div>
    );
};

export default TestSettings;