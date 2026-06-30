'use client';

import React from 'react';
import { BsChevronDown } from 'react-icons/bs';
import FormField from '@/components/custom/base/fields/formField';

const CourseSettingsSection = ({ isOpen, onToggle }) => {

    const difficultyOptions = [
        { value: 'all', label: 'All Levels' },
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'expert', label: 'Expert' },
    ];

    return (
        <div className='flex flex-col w-[100%] bg-white  rounded-md shadow-md'>
            <div
                className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer  bg-gray-50 rounded-t-md'
                onClick={onToggle} 
                aria-expanded={isOpen}
                aria-controls="course-settings-content"
            >
                <p className='text-lg font-semibold text-gray-800'>General Course Setting</p>
                <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* --- Form Fields (Conditionally Rendered) --- */}
            {isOpen && (
                <div id="course-settings-content" className='flex flex-col w-[100%] gap-5 p-5'>

                    {/* Maximum Students */}
                    <FormField
                        name="maxStudents"
                        label="Maximum Students"
                        type="number"
                        placeholder="e.g., 100"
                        rules={{
                            min: { value: 0, message: 'Cannot be negative.' },
                            valueAsNumber: true,
                            pattern: { value: /^\d+$/, message: 'Please enter a whole number.'}
                        }}
                        subLabel="Number of students that can enrol. Set 0 for no limits."
                        labelClassName="font-semibold"
                    />

                    {/* Difficulty Level */}
                    <FormField
                        name="difficultyLevel"
                        label="Difficulty Level"
                        type="select"
                        options={difficultyOptions}
                        rules={{ required: 'Difficulty level is required.' }}
                        subLabel="Course difficulty level"
                        placeholder="Select level..."
                        labelClassName="font-semibold"
                    />

                    {/* Public Course */}
                    <FormField
                        name="isPublic"
                        label="Public Course"
                        type="switch"
                        subLabel="Make This Course Public. No enrollment required."
                        labelClassName="font-semibold"
                    />

                    {/* Q&A */}
                    <FormField
                        name="enableQA"
                        label="Q&A Section"
                        type="switch"
                        subLabel="Enable Q&A section for your course"
                        labelClassName="font-semibold"
                    />

                </div>
            )}
        </div>
    );
};

export default CourseSettingsSection;