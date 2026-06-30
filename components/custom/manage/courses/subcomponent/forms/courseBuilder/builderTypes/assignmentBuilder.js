// components/assignment-builder/AssignmentBuilder.jsx (Example path)
'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { useForm, FormProvider } from 'react-hook-form';
import { BsX } from 'react-icons/bs'; // Or your preferred close icon
import FormField from '@/components/custom/base/fields/formField';

const AssignmentBuilder = ({
    assignmentData, // Pass existing data if editing
    onSubmitAssignment, // Function to call on save
    onCancel, // Function to close the builder/form
    isLoading,
    setViewMode
}) => {

    const timeLimitUnitOptions = [
        { value: 'minutes', label: 'Minutes' },
        { value: 'hours', label: 'Hours' },
        { value: 'days', label: 'Days' },
        { value: 'weeks', label: 'Weeks' },
    ];

    const methods = useForm({
        mode: 'onChange',
        defaultValues: {
            assignmentTitle: assignmentData?.title || '',
            assignmentSummary: assignmentData?.summaryJson || '', // Expecting Lexical JSON string
            instructorAttachments: assignmentData?.attachments || [], // Expecting array of { name, url, size, type }
            assignmentTimeLimitValue: assignmentData?.timeLimit?.value ?? 0, // Default 0 = no limit
            assignmentTimeLimitUnit: assignmentData?.timeLimit?.unit
                ? timeLimitUnitOptions.find(o => o.value === assignmentData.timeLimit.unit) // Find object for select
                : timeLimitUnitOptions.find(o => o.value === 'weeks'), // Default unit
            totalPoints: assignmentData?.points?.total ?? 100, // Default points
            minPassPoints: assignmentData?.points?.minPass ?? 50, // Default pass points
            studentMaxFileUploads: assignmentData?.uploads?.maxFiles ?? 1, // Default 1 file allowed
            studentMaxFileSizeMB: assignmentData?.uploads?.maxSizeMB ?? 10, // Default 10MB limit
        },
    });

    const { handleSubmit, formState: { isSubmitting, errors } } = methods;

    const handleFormSubmit = (data) => {
        const processedData = {
            ...data,
            assignmentTimeLimitUnit: data.assignmentTimeLimitUnit?.value, // Extract select value
            // Combine time limit if needed by backend:
            // timeLimit: { value: data.assignmentTimeLimitValue, unit: data.assignmentTimeLimitUnit?.value }
        };
        // delete processedData.assignmentTimeLimitValue; // Clean up if combined
        // delete processedData.assignmentTimeLimitUnit; // Clean up if combined

        onSubmitAssignment(processedData); // Pass processed data to parent handler
    };

    return (
        // Provide RHF methods to children
        <FormProvider {...methods}>
            {/* Main container styling - adjust as needed */}
            <form onSubmit={handleSubmit(handleFormSubmit)} >

            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
                {/* <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-200 space-y-6 max-w-3xl w-[100%]"> */}
                 {/* Form Header */}
                 <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                     <h2 className="text-xl font-semibold text-gray-800">
                        {assignmentData?.id ? 'Edit Assignment' : 'Add Assignment'}
                    </h2>
                     <button type="button" onClick={()=>{setViewMode('form')}} className="text-gray-400 hover:text-gray-600">
                         <BsX size={28} />
                     </button>
                 </div>
                <div className='flex flex-col w-[100%] h-[70vh] overflow-y-scroll my-[30px]'>
                 {/* Assignment Title */}
                <FormField
                    name="assignmentTitle"
                    label="Assignment Title"
                    type="text"
                    placeholder="e.g., Final Risk Assessment Report"
                    rules={{ required: 'Assignment title is required.' }}
                    labelClassName="font-semibold"
                />

                 {/* Summary (Lexical Editor) */}
                 <FormField
                    name="assignmentSummary"
                    label="Summary"
                    type="lexicalEditor"
                    placeholder="Add assignment instructions, description, or context here..."
                    labelClassName="font-semibold"
                    rules={{ required: 'Summary/Instructions are required.' }} // Example validation
                 />

                {/* Instructor Attachments */}
                 <FormField
                    name="instructorAttachments"
                    label="Attachments (Optional)"
                    type="attachmentUploader" // Use the attachment uploader
                    subLabel="Upload instruction files, templates, or reference materials."
                    labelClassName="font-semibold"
                    accept=".pdf,.zip,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.jpg,.png" // Example accept types
                 />

                {/* Time Limit */}
                <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1 font-semibold">
                         Time Limit
                     </label>
                    <div className="grid grid-cols-2 gap-4 items-start">
                         <FormField
                            name="assignmentTimeLimitValue"
                            type="number"
                            placeholder="0"
                            rules={{ min: 0, valueAsNumber: true }}
                            // No separate label needed
                        />
                         <FormField
                            name="assignmentTimeLimitUnit"
                            type="select"
                            options={timeLimitUnitOptions}
                            // No separate label needed
                            defaultValue={timeLimitUnitOptions.find(o => o.value === 'weeks')} // Set RHF default above
                         />
                    </div>
                     <p className="text-xs text-gray-500 mt-1">Set 0 for no time limit.</p>
                </div>


                {/* Total Points */}
                 <FormField
                    name="totalPoints"
                    label="Total Points"
                    type="number"
                    placeholder="e.g., 100"
                    rules={{ required: 'Total points are required.', min: 0, valueAsNumber: true }}
                    subLabel="Maximum points a student can score."
                    labelClassName="font-semibold"
                />

                {/* Minimum Pass Points */}
                 <FormField
                    name="minPassPoints"
                    label="Minimum Pass Points"
                    type="number"
                    placeholder="e.g., 50"
                    rules={{
                        required: 'Minimum pass points are required.',
                        min: 0,
                        valueAsNumber: true,
                        // Optional: Validate against total points
                        // validate: (value, formValues) => parseFloat(value) <= parseFloat(formValues.totalPoints) || 'Cannot exceed total points.'
                    }}
                    subLabel="Minimum points required for the student to pass this assignment."
                    labelClassName="font-semibold"
                />

                {/* Allow To Upload Files (Student Uploads) */}
                 <FormField
                    name="studentMaxFileUploads"
                    label="Allow Student File Uploads"
                    type="number"
                    placeholder="e.g., 1"
                    rules={{ min: 0, valueAsNumber: true }}
                    subLabel="Define the number of files students can upload. Set 0 to disable uploads."
                    labelClassName="font-semibold"
                />

                {/* Maximum File Size Limit (Student Uploads) */}
                 <FormField
                    name="studentMaxFileSizeMB"
                    label="Maximum File Size Limit (MB)"
                    type="number"
                    placeholder="e.g., 10"
                    rules={{ min: 0, valueAsNumber: true }}
                    subLabel="Define maximum size (in MB) for each student file upload."
                    labelClassName="font-semibold"
                />
                </div>

                 {/* --- Action Buttons --- */}
                <div className="flex justify-end gap-3 pt-5 border-t border-gray-200 mt-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        disabled={isSubmitting || isLoading}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                        disabled={isSubmitting || isLoading}
                    >
                        {isLoading ? 'Saving...' : (assignmentData?.id ? 'Update Assignment' : 'Save & Next')} {/* Or 'Save Assignment' */}
                    </button>
                </div></div></div>
            </form>
        </FormProvider>
    );
};


export default AssignmentBuilder;