// components/custom/superAdmin/test-series/TestSeriesSettings.js
import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import Select from 'react-select';
import FormField from '@/components/custom/base/fields/formField';

const TestSeriesSettings = () => {
    const { control, register, formState: { errors }, watch, setValue } = useFormContext();
    
    const accessType = watch('access.type');
    const certificateEnabled = watch('settings.certificateEnabled');
    
    // Status options
    const statusOptions = [
        { value: 'draft', label: 'Draft' },
        { value: 'published', label: 'Published' },
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'archived', label: 'Archived' },
    ];
    
    // Access type options
    const accessTypeOptions = [
        { value: 'lifetime', label: 'Lifetime Access' },
        { value: 'limited', label: 'Limited Duration' },
        { value: 'subscription', label: 'Subscription Based' },
    ];
    
    // Duration unit options
    const durationUnitOptions = [
        { value: 'days', label: 'Days' },
        { value: 'months', label: 'Months' },
        { value: 'years', label: 'Years' },
    ];
    
    // Solution access options
    const solutionAccessOptions = [
        { value: 'after_attempt', label: 'After Each Attempt' },
        { value: 'after_deadline', label: 'After Test Deadline' },
        { value: 'never', label: 'Never Show Solutions' },
        { value: 'immediate', label: 'Immediately Available' },
    ];
    
    // Certificate template options
    const certificateTemplateOptions = [
        { value: 'default', label: 'Default Template' },
        { value: 'professional', label: 'Professional Template' },
        { value: 'academic', label: 'Academic Template' },
        { value: 'custom', label: 'Custom Template' },
    ];
    
    return (
        <div className="space-y-6">
            {/* Publication Settings */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">Publication Settings</h2>
                
                <div className="grid grid-cols-1 gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Status <span className="text-red-500">*</span>
                            </label>
                            <Controller
                                name="status"
                                control={control}
                                rules={{ required: 'Status is required' }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={statusOptions}
                                        className="react-select-container"
                                        classNamePrefix="react-select"
                                        placeholder="Select status..."
                                        value={statusOptions.find(opt => opt.value === field.value)}
                                        onChange={(selected) => field.onChange(selected?.value)}
                                    />
                                )}
                            />
                            {errors.status && (
                                <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
                            )}
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Enrollment Limit
                            </label>
                            <input
                                type="number"
                                {...register('enrollmentLimit', {
                                    min: { value: 0, message: 'Cannot be negative' }
                                })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                placeholder="0 for unlimited"
                            />
                            {errors.enrollmentLimit && (
                                <p className="mt-1 text-sm text-red-600">{errors.enrollmentLimit.message}</p>
                            )}
                            <p className="text-xs text-gray-500 mt-1">
                                Maximum number of students who can enroll (0 = unlimited)
                            </p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Enrollment Start Date
                            </label>
                            <input
                                type="datetime-local"
                                {...register('enrollmentStartDate')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                When enrollment opens (leave empty for immediate)
                            </p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Enrollment End Date
                            </label>
                            <input
                                type="datetime-local"
                                {...register('enrollmentEndDate', {
                                    validate: value => {
                                        if (value && watch('enrollmentStartDate') && value < watch('enrollmentStartDate')) {
                                            return 'End date must be after start date';
                                        }
                                        return true;
                                    }
                                })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            />
                            {errors.enrollmentEndDate && (
                                <p className="mt-1 text-sm text-red-600">{errors.enrollmentEndDate.message}</p>
                            )}
                            <p className="text-xs text-gray-500 mt-1">
                                When enrollment closes (leave empty for no end date)
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Access Settings */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">Access Settings</h2>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Access Type
                        </label>
                        <Controller
                            name="access.type"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={accessTypeOptions}
                                    className="react-select-container"
                                    classNamePrefix="react-select"
                                    value={accessTypeOptions.find(opt => opt.value === field.value)}
                                    onChange={(selected) => {
                                        field.onChange(selected?.value);
                                        if (selected?.value === 'lifetime') {
                                            setValue('access.durationValue', 0);
                                        }
                                    }}
                                />
                            )}
                        />
                    </div>
                    
                    {accessType === 'limited' && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Duration
                                    </label>
                                    <input
                                        type="number"
                                        {...register('access.durationValue', {
                                            required: accessType === 'limited' ? 'Duration is required' : false,
                                            min: { value: 1, message: 'Minimum duration is 1' }
                                        })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                    />
                                    {errors.access?.durationValue && (
                                        <p className="mt-1 text-sm text-red-600">{errors.access.durationValue.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Unit
                                    </label>
                                    <Controller
                                        name="access.durationUnit"
                                        control={control}
                                        render={({ field }) => (
                                            <Select
                                                {...field}
                                                options={durationUnitOptions}
                                                className="react-select-container"
                                                classNamePrefix="react-select"
                                                value={durationUnitOptions.find(opt => opt.value === field.value)}
                                                onChange={(selected) => field.onChange(selected?.value)}
                                            />
                                        )}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Expiry Date (Optional)
                                </label>
                                <input
                                    type="datetime-local"
                                    {...register('access.expiryDate')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Specific date when access expires (overrides duration if set)
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
            
            {/* Test Attempt Settings */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">Test Attempt Settings</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Attempts Per Test
                        </label>
                        <input
                            type="number"
                            {...register('settings.attemptLimits.perTest', {
                                min: { value: -1, message: 'Use -1 for unlimited' }
                            })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                        />
                        {errors.settings?.attemptLimits?.perTest && (
                            <p className="mt-1 text-sm text-red-600">{errors.settings.attemptLimits.perTest.message}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                            Number of attempts allowed per test (-1 for unlimited)
                        </p>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Total Attempts
                        </label>
                        <input
                            type="number"
                            {...register('settings.attemptLimits.total', {
                                min: { value: -1, message: 'Use -1 for unlimited' }
                            })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                        />
                        {errors.settings?.attemptLimits?.total && (
                            <p className="mt-1 text-sm text-red-600">{errors.settings.attemptLimits.total.message}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                            Total attempts across all tests (-1 for unlimited)
                        </p>
                    </div>
                </div>
                
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Validity Period
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="number"
                                {...register('settings.validityPeriod.value', {
                                    min: { value: 1, message: 'Minimum 1' }
                                })}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            />
                            <select
                                {...register('settings.validityPeriod.unit')}
                                className="w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            >
                                <option value="days">Days</option>
                                <option value="months">Months</option>
                                <option value="years">Years</option>
                            </select>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                            How long the test series remains valid after enrollment
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Certificate Settings */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">Certificate Settings</h2>
                
                <div className="space-y-4">
                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            {...register('settings.certificateEnabled')}
                            className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                        />
                        <div>
                            <span className="text-sm font-medium text-gray-700">Enable Certificate</span>
                            <p className="text-xs text-gray-500">
                                Issue certificates to students who complete the test series
                            </p>
                        </div>
                    </label>
                    
                    {certificateEnabled && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Certificate Template
                                </label>
                                <Controller
                                    name="settings.certificateTemplate"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            options={certificateTemplateOptions}
                                            className="react-select-container"
                                            classNamePrefix="react-select"
                                            placeholder="Select template..."
                                            value={certificateTemplateOptions.find(opt => opt.value === field.value)}
                                            onChange={(selected) => field.onChange(selected?.value)}
                                        />
                                    )}
                                />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Passing Criteria Type
                                    </label>
                                    <select
                                        {...register('settings.passingCriteria.type')}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                    >
                                        <option value="percentage">Percentage</option>
                                        <option value="points">Points</option>
                                        <option value="tests_passed">Tests Passed</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Passing Value
                                    </label>
                                    <input
                                        type="number"
                                        {...register('settings.passingCriteria.value', {
                                            min: { value: 0, message: 'Cannot be negative' },
                                            max: watch('settings.passingCriteria.type') === 'percentage' 
                                                ? { value: 100, message: 'Cannot exceed 100%' } 
                                                : undefined
                                        })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                    />
                                    {errors.settings?.passingCriteria?.value && (
                                        <p className="mt-1 text-sm text-red-600">{errors.settings.passingCriteria.value.message}</p>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
            
            {/* Features Settings */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">Features & Options</h2>
                
                <div className="space-y-3">
                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            {...register('settings.features.detailedAnalytics')}
                            className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                        />
                        <div>
                            <span className="text-sm font-medium text-gray-700">Detailed Analytics</span>
                            <p className="text-xs text-gray-500">
                                Show comprehensive performance analytics to students
                            </p>
                        </div>
                    </label>
                    
                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            {...register('settings.features.compareWithToppers')}
                            className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                        />
                        <div>
                            <span className="text-sm font-medium text-gray-700">Compare with Toppers</span>
                            <p className="text-xs text-gray-500">
                                Allow students to compare their performance with top scorers
                            </p>
                        </div>
                    </label>
                    
                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            {...register('settings.features.leaderboard')}
                            className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                        />
                        <div>
                            <span className="text-sm font-medium text-gray-700">Leaderboard</span>
                            <p className="text-xs text-gray-500">
                                Display rankings and leaderboard for competitive spirit
                            </p>
                        </div>
                    </label>
                    
                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            {...register('settings.features.discussionForum')}
                            className="h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300 rounded"
                        />
                        <div>
                            <span className="text-sm font-medium text-gray-700">Discussion Forum</span>
                            <p className="text-xs text-gray-500">
                                Enable discussion forum for doubt clearing and peer learning
                            </p>
                        </div>
                    </label>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Solution Access
                        </label>
                        <Controller
                            name="settings.features.solutionAccess"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={solutionAccessOptions}
                                    className="react-select-container"
                                    classNamePrefix="react-select"
                                    value={solutionAccessOptions.find(opt => opt.value === field.value)}
                                    onChange={(selected) => field.onChange(selected?.value)}
                                />
                            )}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            When students can access test solutions and explanations
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Instructions Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-900 mb-2">Important Notes</h3>
                <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Published test series will be visible to students</li>
                    <li>• Upcoming test series are visible but not yet accessible for enrollment</li>
                    <li>• Certificate settings can be modified after creation</li>
                    <li>• Validity period starts from student enrollment date</li>
                </ul>
            </div>
        </div>
    );
};

export default TestSeriesSettings;