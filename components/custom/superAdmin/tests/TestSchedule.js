'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { 
    PiClockCounterClockwise,
    PiCalendarBlank,
    PiClock,
    PiLockSimple,
    PiLockSimpleOpen,
    PiUsers,
    PiGlobe,
    PiEye,
    PiEyeSlash,
    PiInfo
} from 'react-icons/pi';

const TestSchedule = () => {
    const { register, watch, formState: { errors } } = useFormContext();
    
    const testStatus = watch('status');
    const isPublic = watch('isPublic');
    const unlocked = watch('unlocked');
    
    const statusOptions = [
        { value: 'Draft', label: 'Draft', description: 'Test is being prepared and not visible to students', icon: PiEyeSlash },
        { value: 'Scheduled', label: 'Scheduled', description: 'Test is scheduled for a specific date and time', icon: PiCalendarBlank },
        { value: 'Published', label: 'Published', description: 'Test is published and available to students', icon: PiEye },
        { value: 'Live', label: 'Live', description: 'Test is currently active and students can take it', icon: PiUsers },
        { value: 'Completed', label: 'Completed', description: 'Test has ended and no more submissions accepted', icon: PiLockSimple }
    ];
    
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                    <PiClockCounterClockwise className="text-[#00906D]" size={24} />
                    <h2 className="text-xl font-semibold text-gray-900">Schedule & Access</h2>
                </div>
                <p className="text-sm text-gray-600">
                    Configure when and how students can access this test
                </p>
            </div>
            
            {/* Test Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Test Status</h3>
                
                <div className="space-y-4">
                    {statusOptions.map((status) => {
                        const Icon = status.icon;
                        return (
                            <label
                                key={status.value}
                                className="relative flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
                            >
                                <input
                                    type="radio"
                                    {...register('status', { required: 'Test status is required' })}
                                    value={status.value}
                                    className="mt-1 text-[#00906D] focus:ring-[#00906D]"
                                />
                                <div className="ml-3 flex items-start gap-3">
                                    <Icon size={20} className="mt-0.5 text-gray-600" />
                                    <div>
                                        <span className="block text-sm font-medium text-gray-900">
                                            {status.label}
                                        </span>
                                        <span className="block text-xs text-gray-500 mt-1">
                                            {status.description}
                                        </span>
                                    </div>
                                </div>
                            </label>
                        );
                    })}
                </div>
                
                {errors.status && (
                    <p className="mt-2 text-sm text-red-600">{errors.status.message}</p>
                )}
            </div>
            
            {/* Schedule Settings */}
            {(testStatus === 'Scheduled' || testStatus === 'Live' || testStatus === 'Published') && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                        <span className="flex items-center gap-2">
                            <PiCalendarBlank size={20} />
                            Schedule Configuration
                        </span>
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Start Time */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <span className="flex items-center gap-2">
                                    <PiClock size={16} />
                                    Start Date & Time
                                </span>
                            </label>
                            <input
                                type="datetime-local"
                                {...register('startTime', {
                                    required: testStatus === 'Scheduled' ? 'Start time is required for scheduled tests' : false
                                })}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent ${
                                    errors.startTime ? 'border-red-500' : 'border-gray-300'
                                }`}
                            />
                            {errors.startTime && (
                                <p className="mt-1 text-sm text-red-600">{errors.startTime.message}</p>
                            )}
                            <p className="mt-1 text-xs text-gray-500">
                                When students can start taking the test
                            </p>
                        </div>
                        
                        {/* End Time */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <span className="flex items-center gap-2">
                                    <PiClock size={16} />
                                    End Date & Time
                                </span>
                            </label>
                            <input
                                type="datetime-local"
                                {...register('endTime')}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            />
                            <p className="mt-1 text-xs text-gray-500">
                                When the test becomes unavailable (optional)
                            </p>
                        </div>
                        
                        {/* Result Date */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <span className="flex items-center gap-2">
                                    <PiCalendarBlank size={16} />
                                    Result Release Date & Time
                                </span>
                            </label>
                            <input
                                type="datetime-local"
                                {...register('resultDate')}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            />
                            <p className="mt-1 text-xs text-gray-500">
                                When results will be shown to students (optional - immediate if not set)
                            </p>
                        </div>
                    </div>
                </div>
            )}
            
            {/* Access Control */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Access Control</h3>
                
                <div className="space-y-6">
                    {/* Public/Private */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('isPublic')}
                                    className="text-[#00906D] focus:ring-[#00906D] rounded"
                                />
                                <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <PiGlobe size={16} />
                                    Public Test
                                </span>
                            </label>
                            <p className="text-xs text-gray-500 ml-6 mt-1">
                                Anyone can find and take this test
                            </p>
                        </div>
                        
                        <div>
                            <label className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    {...register('unlocked')}
                                    className="text-[#00906D] focus:ring-[#00906D] rounded"
                                />
                                <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                    {unlocked ? <PiLockSimpleOpen size={16} /> : <PiLockSimple size={16} />}
                                    Unlocked Test
                                </span>
                            </label>
                            <p className="text-xs text-gray-500 ml-6 mt-1">
                                Students can access without prerequisites
                            </p>
                        </div>
                    </div>
                    
                    {/* Prerequisites */}
                    {!unlocked && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Prerequisites
                            </label>
                            <textarea
                                {...register('prerequisites')}
                                rows={3}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                placeholder="Enter prerequisite test IDs or conditions (comma-separated)"
                            />
                            <p className="mt-1 text-xs text-gray-500">
                                Tests or conditions that must be completed before accessing this test
                            </p>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Enrollment Limits */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                    <span className="flex items-center gap-2">
                        <PiUsers size={20} />
                        Enrollment & Attempt Limits
                    </span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Max Students */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Maximum Students
                        </label>
                        <input
                            type="number"
                            {...register('maxStudents')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="0 = unlimited"
                            min="0"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Maximum number of students who can enroll
                        </p>
                    </div>
                    
                    {/* Attempts per Student */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Attempts per Student
                        </label>
                        <input
                            type="number"
                            {...register('attemptsPerStudent')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="1"
                            min="1"
                            max="10"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Number of attempts each student can make
                        </p>
                    </div>
                    
                    {/* Time Between Attempts */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Time Between Attempts (hours)
                        </label>
                        <input
                            type="number"
                            {...register('timeBetweenAttempts')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            placeholder="0 = immediate"
                            min="0"
                            max="168"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Minimum time between multiple attempts
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Special Access */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Special Access Provisions</h3>
                
                <div className="space-y-4">
                    {/* Extended Time */}
                    <div>
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('allowExtendedTime')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Allow Extended Time for Special Needs
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Allow additional time for students with documented needs
                        </p>
                    </div>
                    
                    {/* Alternative Format */}
                    <div>
                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                {...register('allowAlternativeFormat')}
                                className="text-[#00906D] focus:ring-[#00906D] rounded"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Support Alternative Formats
                            </span>
                        </label>
                        <p className="text-xs text-gray-500 ml-6">
                            Enable screen reader support and other accessibility features
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Status Information */}
            {testStatus && (
                <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <PiInfo className="text-blue-600 mt-0.5" size={20} />
                        <div>
                            <h4 className="font-medium text-blue-900 mb-2">
                                Current Status: {statusOptions.find(s => s.value === testStatus)?.label}
                            </h4>
                            <p className="text-sm text-blue-800">
                                {statusOptions.find(s => s.value === testStatus)?.description}
                            </p>
                            
                            {testStatus === 'Draft' && (
                                <div className="mt-2 text-sm text-blue-800">
                                    <p className="font-medium">Next steps:</p>
                                    <ul className="list-disc list-inside mt-1 space-y-1">
                                        <li>Add questions to your test sections</li>
                                        <li>Configure marking scheme and settings</li>
                                        <li>Set schedule and access controls</li>
                                        <li>Change status to &apos;Published&apos; or &apos;Scheduled&apos; when ready</li>
                                    </ul>
                                </div>
                            )}
                            
                            {testStatus === 'Scheduled' && (
                                <div className="mt-2 text-sm text-blue-800">
                                    <p className="font-medium">Important:</p>
                                    <ul className="list-disc list-inside mt-1 space-y-1">
                                        <li>Ensure start time is set correctly</li>
                                        <li>Test will automatically become &apos;Live&apos; at start time</li>
                                        <li>Students will be notified of the scheduled test</li>
                                    </ul>
                                </div>
                            )}
                            
                            {testStatus === 'Published' && (
                                <div className="mt-2 text-sm text-blue-800">
                                    <p className="font-medium">Test is now available:</p>
                                    <ul className="list-disc list-inside mt-1 space-y-1">
                                        <li>Students can see and access the test</li>
                                        <li>Consider switching to &apos;Live&apos; when you want to open submissions</li>
                                        <li>Changes to content should be made carefully</li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
            
            {/* Tips */}
            <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-medium text-green-900 mb-2">Scheduling Best Practices</h4>
                <ul className="text-sm text-green-800 space-y-1">
                    <li>• Test your schedule settings before making the test live</li>
                    <li>• Consider time zones when setting start/end times</li>
                    <li>• Allow buffer time before and after scheduled tests</li>
                    <li>• Set result release dates based on your grading timeline</li>
                    <li>• Use prerequisites to ensure proper learning progression</li>
                    <li>• Consider accessibility needs when setting time limits</li>
                </ul>
            </div>
        </div>
    );
}
export default TestSchedule;