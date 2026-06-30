'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import {
    PiCalendarBlank,
    PiUsers,
    PiCertificate,
    PiClock,
    PiWarning,
    PiInfo
} from 'react-icons/pi';
import FormField from '@/components/custom/base/fields/formField';
import {
    COURSE_STATUS,
    ACCESS_TYPES,
    CERTIFICATE_TEMPLATES,
    VALIDITY_UNITS
} from '@/app/lib/constants/courseConstants';

const CourseSettings = () => {
    const { watch, setValue, formState: { errors } } = useFormContext();
    
    const status = watch('settings.status');
    const certificateEnabled = watch('settings.certificateEnabled');
    const accessType = watch('settings.accessType');
    const enrollmentStartDate = watch('settings.enrollmentStartDate');
    const enrollmentEndDate = watch('settings.enrollmentEndDate');
    
    return (
        <div className="space-y-6">
            {/* Publication Settings Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Publication Settings</h2>
                
                <div className="space-y-6">
                    {/* Status */}
                    <FormField
                        name="settings.status"
                        label="Course Status"
                        type="select"
                        options={[
                            { value: COURSE_STATUS.DRAFT, label: 'Draft - Not visible to students' },
                            { value: COURSE_STATUS.PUBLISHED, label: 'Published - Visible to all' },
                            { value: COURSE_STATUS.ARCHIVED, label: 'Archived - Hidden from listings' }
                        ]}
                        subLabel={
                            status === COURSE_STATUS.DRAFT ? "Draft courses are only visible to admins" :
                            status === COURSE_STATUS.PUBLISHED ? "Published courses are live and available for enrollment" :
                            status === COURSE_STATUS.ARCHIVED ? "Archived courses are hidden but existing students retain access" : ""
                        }
                    />
                    
                    {/* Enrollment Dates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                            name="settings.enrollmentStartDate"
                            label="Enrollment Start Date"
                            type="datepicker"
                            placeholder="Select start date"
                            icon={<PiCalendarBlank size={18} />}
                            subLabel="Leave empty for immediate availability"
                        />
                        
                        <FormField
                            name="settings.enrollmentEndDate"
                            label="Enrollment End Date"
                            type="datepicker"
                            placeholder="Select end date"
                            icon={<PiCalendarBlank size={18} />}
                            rules={{
                                validate: value => {
                                    if (value && enrollmentStartDate && new Date(value) <= new Date(enrollmentStartDate)) {
                                        return 'End date must be after start date';
                                    }
                                    return true;
                                }
                            }}
                            subLabel="Leave empty for no enrollment deadline"
                        />
                    </div>
                    
                    {/* Enrollment Limit */}
                    <FormField
                        name="settings.enrollmentLimit"
                        label="Enrollment Limit"
                        type="number"
                        placeholder="0"
                        icon={<PiUsers size={18} />}
                        rules={{
                            min: { value: 0, message: 'Cannot be negative' }
                        }}
                        subLabel="Set to 0 for unlimited enrollments"
                    />
                </div>
            </div>
            
            {/* Access & Validity Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Access & Validity</h2>
                
                <div className="space-y-6">
                    {/* Access Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Access Type
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {Object.entries(ACCESS_TYPES).map(([key, value]) => (
                                <label key={key} className={`
                                    relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all
                                    ${accessType === value 
                                        ? 'border-[#00906D] bg-green-50' 
                                        : 'border-gray-300 hover:border-gray-400'
                                    }
                                `}>
                                    <input
                                        type="radio"
                                        value={value}
                                        checked={accessType === value}
                                        onChange={() => setValue('settings.accessType', value)}
                                        className="sr-only"
                                    />
                                    <div className="text-center w-full">
                                        <PiClock className={`mx-auto mb-2 ${accessType === value ? 'text-[#00906D]' : 'text-gray-400'}`} size={24} />
                                        <p className={`font-medium capitalize ${accessType === value ? 'text-[#00906D]' : 'text-gray-700'}`}>
                                            {value}
                                        </p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                    
                    {/* Validity Period */}
                    {accessType === ACCESS_TYPES.LIMITED && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Validity Period
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    name="settings.validityPeriod.value"
                                    type="number"
                                    placeholder="12"
                                    rules={{
                                        required: accessType === ACCESS_TYPES.LIMITED ? 'Validity period is required' : false,
                                        min: { value: 1, message: 'Minimum 1' }
                                    }}
                                />
                                <FormField
                                    name="settings.validityPeriod.unit"
                                    type="select"
                                    options={Object.values(VALIDITY_UNITS)
                                        .filter(unit => unit !== 'lifetime')
                                        .map(unit => ({
                                            value: unit,
                                            label: unit.charAt(0).toUpperCase() + unit.slice(1)
                                        }))}
                                />
                            </div>
                            <p className="mt-2 text-sm text-gray-500">
                                Students will have access for this duration after enrollment
                            </p>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Certificate Settings Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Certificate Settings</h2>
                
                <div className="space-y-6">
                    {/* Enable Certificate */}
                    <FormField
                        name="settings.certificateEnabled"
                        label="Enable Course Certificate"
                        type="switch"
                        subLabel="Students will receive a certificate upon successful completion"
                    />
                    
                    {certificateEnabled && (
                        <>
                            {/* Certificate Template */}
                            <FormField
                                name="settings.certificateTemplate"
                                label="Certificate Template"
                                type="select"
                                options={Object.entries(CERTIFICATE_TEMPLATES).map(([key, value]) => ({
                                    value: value,
                                    label: key.charAt(0) + key.slice(1).toLowerCase() + ' Template'
                                }))}
                            />
                            
                            {/* Passing Score */}
                            <FormField
                                name="settings.passingScore"
                                label="Passing Score (%)"
                                type="number"
                                placeholder="70"
                                rules={{
                                    required: certificateEnabled ? 'Passing score is required' : false,
                                    min: { value: 0, message: 'Cannot be negative' },
                                    max: { value: 100, message: 'Cannot exceed 100%' }
                                }}
                                subLabel="Minimum score required to earn the certificate"
                            />
                        </>
                    )}
                </div>
            </div>
            
            {/* Advanced Settings Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                    <PiWarning className="text-yellow-600 mt-0.5" size={20} />
                    <div>
                        <h3 className="text-sm font-medium text-yellow-900 mb-2">Advanced Settings Coming Soon</h3>
                        <ul className="text-sm text-yellow-700 space-y-1">
                            <li>• Discussion forum settings</li>
                            <li>• Q&A moderation controls</li>
                            <li>• Email notification preferences</li>
                            <li>• Content drip scheduling</li>
                            <li>• Student progress tracking options</li>
                        </ul>
                    </div>
                </div>
            </div>
            
            {/* Help Text */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                    <PiInfo className="text-blue-600 mt-0.5" size={20} />
                    <div>
                        <h3 className="text-sm font-medium text-blue-900 mb-2">Settings Guidelines</h3>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Start with Draft status to preview before publishing</li>
                            <li>• Set enrollment dates for time-sensitive courses</li>
                            <li>• Lifetime access is recommended for self-paced courses</li>
                            <li>• Enable certificates to increase completion rates</li>
                            <li>• Set passing score based on course difficulty</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseSettings;