'use client';

import FormField from '@/components/custom/base/fields/formField';
import React from 'react';
import { BsChevronDown } from 'react-icons/bs';

const CourseInfoSection = ({ isOpen, onToggle }) => {
    const categoryOptions = [
        { value: 'risk-fundamentals', label: 'Risk Management Fundamentals' },
        { value: 'erm', label: 'Enterprise Risk Management (ERM)' },
        { value: 'financial-risk', label: 'Financial Risk Management' },
        { value: 'operational-risk', label: 'Operational Risk Management' },
        { value: 'cybersecurity-risk', label: 'Cybersecurity Risk' },
        { value: 'it-risk', label: 'IT Risk Management' },
        { value: 'project-risk', label: 'Project Risk Management' },
        { value: 'grc', label: 'Governance, Risk & Compliance (GRC)' },
        { value: 'compliance', label: 'Compliance & Regulatory Risk' },
        { value: 'business-continuity', label: 'Business Continuity & Resilience' },
        { value: 'risk-assessment', label: 'Risk Assessment & Analysis' },
        { value: 'risk-modeling', label: 'Risk Modeling & Quantitation' },
        { value: 'strategic-risk', label: 'Strategic Risk Management' },
        { value: 'supply-chain-risk', label: 'Supply Chain Risk' },
        { value: 'audit-assurance', label: 'Audit & Assurance' },
        { value: 'finance', label: 'Finance' },
        { value: 'business-management', label: 'Business Management' },
        { value: 'information-technology', label: 'Information Technology' },
    ];

    return (
        <div className='flex flex-col w-[100%] bg-white  rounded-md shadow-md'>
            <div
                className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer   bg-gray-50 rounded-t-md'
                onClick={onToggle} 
                aria-expanded={isOpen}
                aria-controls="course-info-content"
            >
                <p className='text-lg font-semibold text-gray-800'>Course Info</p>
                <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {isOpen && (
                <div id="course-info-content" className='flex flex-col w-[100%] gap-5 p-5 bg-white'>

                    <FormField
                        name="courseTitle"
                        label="Course Title"
                        placeholder="e.g., Introduction to Risk Management"
                        type="text"
                        rules={{
                            required: 'Course title is required.',
                            minLength: { value: 5, message: 'Title must be at least 5 characters.' }
                        }}
                        labelClassName="font-semibold"
                    />

                    <FormField
                        name="courseSlug"
                        label="Course Slug"
                        placeholder="e.g., intro-risk-management"
                        type="text"
                        rules={{
                            pattern: {
                                value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                                message: 'Slug can only contain lowercase letters, numbers, and hyphens.'
                            }
                        }}
                        subLabel="Unique URL path. Lowercase, numbers, hyphens only."
                        labelClassName="font-semibold"
                    />

                    <FormField
                        name="courseAbout"
                        label="Course Description / About"
                        type="lexicalEditor"
                        placeholder="Write a compelling description..."
                        labelClassName="font-semibold"
                         rules={{ 
                            validate: (value) => {
                                if (!value || value.trim() === '') return 'Description is required.';
                                try {
                                    const editorState = JSON.parse(value);
                                    const root = editorState.root;
                                    if (!root || !root.children || root.children.length === 0) return 'Description cannot be empty.';
                                    if (root.children.length === 1) {
                                        const firstChild = root.children[0];
                                        if (firstChild.type === 'paragraph' && (!firstChild.children || firstChild.children.length === 0)) return 'Description cannot be just an empty paragraph.';
                                        if (firstChild.type === 'paragraph' && firstChild.children?.length === 1 && firstChild.children[0].type === 'text' && firstChild.children[0].text === '') return 'Description cannot be empty.';
                                    }
                                    return true;
                                } catch (e) { return "Invalid content format."; }
                            }
                        }}
                    />


                    <FormField
                        name="courseCategory"
                        label="Choose Categories"
                        type="select"
                        options={categoryOptions}
                        rules={{ required: 'Please select a category.' }}
                        placeholder="Select category..."
                        labelClassName="font-semibold"
                        isMulti={true} 
                    />

                    <FormField
                        name="courseThumbnail" 
                        label="Course Thumbnail"
                        type="imageUploader" 
                        rules={{ required: 'Course thumbnail is required.' }} 
                        subLabel="Size: 700x430 pixels. File Support: JPG, JPEG, PNG, GIF, WEBP."
                    />

                </div>
            )}
        </div>
    );
};


export default CourseInfoSection;