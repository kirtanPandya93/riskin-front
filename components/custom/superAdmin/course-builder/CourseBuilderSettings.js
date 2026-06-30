'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';
import {
    PiGear,
    PiCalendar,
    PiUsers,
    PiCertificate,
    PiClock,
    PiCurrencyDollar,
    PiLock
} from 'react-icons/pi';

const CourseBuilderSettings = () => {
    const { watch } = useFormContext();

    const statusOptions = [
        { value: 'draft', label: 'Draft' },
        { value: 'published', label: 'Published' },
        { value: 'archived', label: 'Archived' }
    ];

    const accessTypeOptions = [
        { value: 'lifetime', label: 'Lifetime Access' },
        { value: 'limited', label: 'Limited Time Access' },
        { value: 'subscription', label: 'Subscription Based' }
    ];

    const certificateTemplateOptions = [
        { value: 'default', label: 'Default Template' },
        { value: 'professional', label: 'Professional Template' },
        { value: 'academic', label: 'Academic Template' },
        { value: 'custom', label: 'Custom Template' }
    ];

    const durationUnitOptions = [
        { value: 'days', label: 'Days' },
        { value: 'weeks', label: 'Weeks' },
        { value: 'months', label: 'Months' },
        { value: 'years', label: 'Years' }
    ];

    return (
        <div className="space-y-8">
            {/* Pricing Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiCurrencyDollar className="w-5 h-5 mr-2 text-[#00906D]" />
                    Pricing Configuration
                </h2>

                <div className="space-y-6">
                    <FormField
                        type="switch"
                        name="pricing.isFree"
                        label="Free Course"
                        subLabel="Make this course available for free"
                    />

                    {!watch('pricing.isFree') && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Price (INR)
                                    </label>
                                    <FormField
                                        type="number"
                                        name="pricing.price.INR"
                                        placeholder="0"
                                        prefixSymbol="₹"
                                        rules={{ 
                                            required: 'Price is required',
                                            min: { value: 0, message: 'Price cannot be negative' }
                                        }}
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Discounted Price (INR)
                                    </label>
                                    <FormField
                                        type="number"
                                        name="pricing.discountedPrice.INR"
                                        placeholder="0"
                                        prefixSymbol="₹"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Price (USD)
                                    </label>
                                    <FormField
                                        type="number"
                                        name="pricing.price.USD"
                                        placeholder="0"
                                        prefixSymbol="$"
                                        rules={{ 
                                            required: 'Price is required',
                                            min: { value: 0, message: 'Price cannot be negative' }
                                        }}
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Discounted Price (USD)
                                    </label>
                                    <FormField
                                        type="number"
                                        name="pricing.discountedPrice.USD"
                                        placeholder="0"
                                        prefixSymbol="$"
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Access Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiLock className="w-5 h-5 mr-2 text-[#00906D]" />
                    Access Settings
                </h2>

                <div className="space-y-6">
                    <FormField
                        type="select"
                        name="settings.accessType"
                        label="Access Type"
                        options={accessTypeOptions}
                        rules={{ required: 'Access type is required' }}
                    />

                    {watch('settings.accessType') === 'limited' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                type="number"
                                name="settings.validityPeriod.value"
                                label="Validity Period"
                                placeholder="12"
                                rules={{ 
                                    required: 'Validity period is required',
                                    min: { value: 1, message: 'Must be at least 1' }
                                }}
                            />
                            
                            <FormField
                                type="select"
                                name="settings.validityPeriod.unit"
                                label="Unit"
                                options={durationUnitOptions}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Enrollment Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiUsers className="w-5 h-5 mr-2 text-[#00906D]" />
                    Enrollment Settings
                </h2>

                <div className="space-y-6">
                    <FormField
                        type="select"
                        name="settings.status"
                        label="Course Status"
                        options={statusOptions}
                        rules={{ required: 'Status is required' }}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            type="datepicker"
                            name="settings.enrollmentStartDate"
                            label="Enrollment Start Date"
                            placeholder="Select date"
                        />
                        
                        <FormField
                            type="datepicker"
                            name="settings.enrollmentEndDate"
                            label="Enrollment End Date"
                            placeholder="Select date"
                        />
                    </div>

                    <FormField
                        type="number"
                        name="settings.enrollmentLimit"
                        label="Maximum Enrollments"
                        subLabel="Leave empty for unlimited enrollments"
                        placeholder="Unlimited"
                        icon={PiUsers}
                    />
                </div>
            </div>

            {/* Certificate Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiCertificate className="w-5 h-5 mr-2 text-[#00906D]" />
                    Certificate Settings
                </h2>

                <div className="space-y-6">
                    <FormField
                        type="switch"
                        name="settings.certificateEnabled"
                        label="Enable Certificate"
                        subLabel="Issue certificates to students who complete the course"
                    />

                    {watch('settings.certificateEnabled') && (
                        <>
                            <FormField
                                type="select"
                                name="settings.certificateTemplate"
                                label="Certificate Template"
                                options={certificateTemplateOptions}
                                rules={{ required: 'Certificate template is required' }}
                            />

                            <FormField
                                type="number"
                                name="settings.passingScore"
                                label="Minimum Passing Score (%)"
                                placeholder="70"
                                rules={{ 
                                    required: 'Passing score is required',
                                    min: { value: 0, message: 'Must be at least 0' },
                                    max: { value: 100, message: 'Cannot exceed 100' }
                                }}
                            />
                        </>
                    )}
                </div>
            </div>

            {/* Advanced Settings */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiGear className="w-5 h-5 mr-2 text-[#00906D]" />
                    Advanced Settings
                </h2>

                <div className="space-y-4">
                    <FormField
                        type="switch"
                        name="settings.enableDiscussion"
                        label="Enable Discussion Forum"
                        subLabel="Allow students to discuss course content"
                    />

                    <FormField
                        type="switch"
                        name="settings.enableQA"
                        label="Enable Q&A"
                        subLabel="Allow students to ask questions to instructors"
                    />

                    <FormField
                        type="switch"
                        name="settings.enableProgress"
                        label="Track Progress"
                        subLabel="Track and display student progress"
                    />

                    <FormField
                        type="switch"
                        name="settings.enableDownloads"
                        label="Allow Resource Downloads"
                        subLabel="Students can download course materials"
                    />

                    <FormField
                        type="switch"
                        name="settings.enableCompletionBadge"
                        label="Completion Badge"
                        subLabel="Award badge upon course completion"
                    />

                    <FormField
                        type="switch"
                        name="settings.sequentialLearning"
                        label="Sequential Learning"
                        subLabel="Students must complete modules in order"
                    />
                </div>
            </div>
        </div>
    );
};

export default CourseBuilderSettings;