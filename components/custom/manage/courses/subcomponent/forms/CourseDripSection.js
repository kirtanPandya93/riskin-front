'use client';

import FormField from '@/components/custom/base/fields/formField';
import React from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { BsChevronDown } from 'react-icons/bs';

const CourseDripSection = ({ isOpen, onToggle }) => {
    const { control } = useFormContext();

    const isDripEnabled = useWatch({
        control,
        name: 'contentDripEnabled'
    });

    const dripTypeOptions = [
        { value: 'date', label: 'Schedule Course Contents By Date' },
        { value: 'days', label: 'Content Available After X Days From Enrollment' },
        { value: 'sequential', label: 'Course Content Available Sequentially' },
        { value: 'prerequisites', label: 'Course Content Unlocked After Finishing Prerequisites' },
    ];

    return (
        <div className='flex flex-col w-[100%] bg-white  rounded-md shadow-sm'>
            <div
                className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer  bg-gray-50 rounded-t-md'
                onClick={onToggle} 
                aria-expanded={isOpen}
                aria-controls="course-drip-content"
            >
                <p className='text-lg font-semibold text-gray-800'>Content Drip</p>
                <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {isOpen && (
                <div id="course-drip-content" className='flex flex-col w-[100%] gap-6 p-5'> {/* Increased gap */}

                    <FormField
                        name="contentDripEnabled"
                        label="Enable" // Label text next to checkbox
                        type="switch" // Use the new checkbox type
                        subLabel="Enable / Disable content drip"
                        // No specific rules needed unless 'required' applies
                    />


                     {/* Content Drip Type */}
                     {isDripEnabled && (
                        <> 
                        
                            <FormField
                                name="contentDripType"
                                label="Content Drip Type"
                                type="radioGroup"
                                options={dripTypeOptions}
                                // Make required only if drip is enabled
                                rules={{ required: isDripEnabled ? 'Please select a drip type.' : false }}
                                subLabel="You can schedule your course content using the above content drip options."
                            />


                        </>
                    )}


                </div>
            )}
        </div>
    );
};


export default CourseDripSection;