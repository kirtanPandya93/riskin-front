'use client';

import FormField from '@/components/custom/base/fields/formField';
import React from 'react';
import { BsChevronDown } from 'react-icons/bs';

const CourseAdditionalInfoSection = ({
    isOpen,
    onToggle,
    isDateOpen, 
    setDateOpen 
}) => {
    const languageOptions = [
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
        { value: 'fr', label: 'French' },
        { value: 'de', label: 'German' },
        { value: 'hi', label: 'Hindi' },
    ];

    return (
        <div className='flex flex-col w-[100%] bg-white  rounded-md shadow-md'>
            <div
                className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer  bg-gray-50 rounded-t-md'
                onClick={onToggle} // Use the passed handler
                aria-expanded={isOpen}
                aria-controls="course-additional-info-content"
            >
                <p className='text-lg font-semibold text-gray-800'>Additional Information</p>
                <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* --- Form Fields (Conditionally Rendered by Accordion) --- */}
            {isOpen && (
                <div id="course-additional-info-content" className='flex flex-col w-[100%] gap-5 p-5'>

                    {/* Row for Start Date and Language */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Start Date */}
                        <FormField
                            name="startDate"
                            label="Start Date"
                            type="datepicker"
                            placeholder="dd / mm / yyyy"
                            labelClassName="font-semibold"
                            open={isDateOpen} // Pass state from parent
                            setOpen={setDateOpen} // Pass setter from parent
                            // Add rules if needed (e.g., validation for date format or range)
                        />

                        {/* Language */}
                        <FormField
                            name="courseLanguage"
                            label="Language"
                            type="select"
                            options={languageOptions}
                            rules={{ required: 'Please select a language.' }}
                            placeholder="Select language..."
                            labelClassName="font-semibold"
                        />
                    </div>

                    {/* Row for Requirements and What You'll Learn */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                         {/* Requirements */}
                        <FormField
                            name="courseRequirements"
                            label="Requirements"
                            type="textarea"
                            placeholder="Add requirements here..."
                            subLabel="Enter one requirement per line."
                            labelClassName="font-semibold"
                            rows={4} // Adjust height as needed
                        />

                        {/* What You'll Learn (using 'whatYoullLearn' as field name) */}
                        <FormField
                            name="whatYoullLearn"
                            label="What You'll Learn" // Changed label from image 'Description'
                            type="textarea"
                            placeholder="Add learning outcomes here..."
                            subLabel="Enter one point per line."
                            labelClassName="font-semibold"
                            rows={4} // Adjust height as needed
                        />
                    </div>


                    {/* Total Course Duration */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 font-semibold">
                            Total Course Duration
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                name="durationHours"
                                type="number"
                                placeholder="00"
                                rules={{ min: 0, valueAsNumber: true, pattern: { value: /^\d+$/, message: 'Invalid number'} }}
                                subLabel="Hour(s)"
                                // No main label needed here
                            />
                            <FormField
                                name="durationMinutes"
                                type="number"
                                placeholder="00"
                                rules={{ min: 0, max: 59, valueAsNumber: true, pattern: { value: /^\d+$/, message: 'Invalid number'} }}
                                subLabel="Minute(s)"
                                // No main label needed here
                            />
                        </div>
                    </div>

                     {/* Course Tags */}
                    <FormField
                        name="courseTags"
                        label="Course Tags"
                        type="textarea" // Using textarea as per image
                        placeholder="e.g., risk, Finance, erm, modeling"
                        subLabel="Maximum of 15 keywords, lowercase, separated by commas."
                        labelClassName="font-semibold"
                        rows={3}
                         // Add validation rules if needed (e.g., regex for comma separation)
                    />

                    {/* Targeted Audience */}
                    <FormField
                        name="targetAudience"
                        label="Targeted Audience"
                        type="textarea"
                        placeholder="e.g., Financial Analysts, Project Managers, Aspiring Risk Professionals"
                        subLabel="Specify the target audience that will benefit the most from the course."
                        labelClassName="font-semibold"
                        rows={3}
                    />

                </div>
            )}
        </div>
    );
};


export default CourseAdditionalInfoSection;