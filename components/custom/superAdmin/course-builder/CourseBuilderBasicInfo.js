'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';
import { PiImage, PiVideo, PiUser, PiTag, PiBookOpen } from 'react-icons/pi';

const CourseBuilderBasicInfo = () => {
    const { watch, setValue } = useFormContext();
    const watchedTitle = watch('title');

    // Auto-generate slug from title
    React.useEffect(() => {
        if (watchedTitle) {
            const slug = watchedTitle
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '');
            setValue('slug', slug);
        }
    }, [watchedTitle, setValue]);

    const levelOptions = [
        { value: 'Beginner', label: 'Beginner' },
        { value: 'Intermediate', label: 'Intermediate' },
        { value: 'Advanced', label: 'Advanced' },
        { value: 'Expert', label: 'Expert' }
    ];

    const languageOptions = [
        { value: 'English', label: 'English' },
        { value: 'Hindi', label: 'Hindi' },
        { value: 'Spanish', label: 'Spanish' },
        { value: 'French', label: 'French' }
    ];

    const categoryOptions = [
        { value: 'FRM Part I', label: 'FRM Part I' },
        { value: 'FRM Part II', label: 'FRM Part II' },
        { value: 'Investment Banking', label: 'Investment Banking' },
        { value: 'Risk Management', label: 'Risk Management' },
        { value: 'Finance', label: 'Finance' },
        { value: 'Data Analytics', label: 'Data Analytics' }
    ];

    const instructorOptions = [
        { value: '1', label: 'Dr. John Smith (FRM, CFA)' },
        { value: '2', label: 'Prof. Sarah Johnson (PhD Finance)' },
        { value: '3', label: 'Mr. Michael Brown (Ex-Goldman Sachs)' },
        { value: '4', label: 'Ms. Emily Davis (HSBC Risk Expert)' }
    ];

    return (
        <div className="space-y-8">
            {/* Course Information Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiBookOpen className="w-5 h-5 mr-2 text-[#00906D]" />
                    Course Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        type="text"
                        name="title"
                        label="Course Title"
                        subLabel="Enter a descriptive title for your course"
                        placeholder="e.g., Complete FRM Part 1 Preparation Course"
                        rules={{ required: 'Course title is required' }}
                    />

                    <FormField
                        type="text"
                        name="slug"
                        label="URL Slug"
                        subLabel="Auto-generated from title (can be edited)"
                        placeholder="complete-frm-part-1-preparation"
                        rules={{ required: 'Slug is required' }}
                    />

                    <div className="md:col-span-2">
                        <FormField
                            type="textarea"
                            name="shortDescription"
                            label="Short Description"
                            subLabel="Brief overview (max 160 characters)"
                            placeholder="A comprehensive course covering all aspects of FRM Part 1..."
                            rules={{ 
                                required: 'Short description is required',
                                maxLength: {
                                    value: 160,
                                    message: 'Maximum 160 characters allowed'
                                }
                            }}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <FormField
                            type="lexicalEditor"
                            name="description"
                            label="Detailed Description"
                            subLabel="Provide a comprehensive course description"
                            placeholder="Describe your course in detail..."
                            rules={{ required: 'Description is required' }}
                        />
                    </div>
                </div>
            </div>

            {/* Course Details Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiTag className="w-5 h-5 mr-2 text-[#00906D]" />
                    Course Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        type="select"
                        name="categories"
                        label="Categories"
                        subLabel="Select one or more categories"
                        placeholder="Select categories..."
                        options={categoryOptions}
                        isMulti={true}
                        rules={{ required: 'At least one category is required' }}
                    />

                    <FormField
                        type="chips"
                        name="tags"
                        label="Tags"
                        subLabel="Add relevant tags (press Enter)"
                        placeholder="Type and press Enter..."
                    />

                    <FormField
                        type="select"
                        name="level"
                        label="Difficulty Level"
                        subLabel="Target audience skill level"
                        options={levelOptions}
                        rules={{ required: 'Level is required' }}
                    />

                    <FormField
                        type="select"
                        name="language"
                        label="Course Language"
                        subLabel="Primary language of instruction"
                        options={languageOptions}
                        rules={{ required: 'Language is required' }}
                    />
                </div>
            </div>

            {/* Media Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiImage className="w-5 h-5 mr-2 text-[#00906D]" />
                    Media Assets
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        type="imageUploader"
                        name="thumbnail"
                        label="Course Thumbnail"
                        subLabel="Recommended size: 1280x720px (16:9 ratio)"
                        accept="image/*"
                        apiEndpoint="/api/admin/upload/thumbnail"
                        rules={{ required: 'Course thumbnail is required' }}
                    />

                    <FormField
                        type="text"
                        name="previewVideo"
                        label="Preview Video URL"
                        subLabel="YouTube or Vimeo URL for course preview"
                        placeholder="https://youtube.com/watch?v=..."
                        icon={PiVideo}
                    />
                </div>
            </div>

            {/* Instructors Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <PiUser className="w-5 h-5 mr-2 text-[#00906D]" />
                    Instructors
                </h2>
                
                <FormField
                    type="select"
                    name="instructors"
                    label="Course Instructors"
                    subLabel="Select one or more instructors"
                    placeholder="Select instructors..."
                    options={instructorOptions}
                    isMulti={true}
                    rules={{ required: 'At least one instructor is required' }}
                />
            </div>

            {/* Learning Outcomes Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                    Learning Outcomes & Prerequisites
                </h2>
                
                <div className="space-y-6">
                    <FormField
                        type="dynamic-list"
                        name="learningOutcomes"
                        label="What students will learn"
                        subLabel="Add key learning outcomes (minimum 3)"
                        placeholder="e.g., Master risk management fundamentals"
                        rules={{ 
                            required: 'At least 3 learning outcomes are required',
                            validate: value => value?.length >= 3 || 'Minimum 3 outcomes required'
                        }}
                    />

                    <FormField
                        type="dynamic-list"
                        name="prerequisites"
                        label="Prerequisites"
                        subLabel="What students should know before taking this course"
                        placeholder="e.g., Basic understanding of finance"
                    />

                    <FormField
                        type="dynamic-list"
                        name="features"
                        label="Course Features"
                        subLabel="Highlight key features of your course"
                        placeholder="e.g., Lifetime access, Certificate of completion"
                    />
                </div>
            </div>

            {/* SEO Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                    SEO Settings
                </h2>
                
                <div className="space-y-6">
                    <FormField
                        type="text"
                        name="seo.metaTitle"
                        label="Meta Title"
                        subLabel="SEO title (max 60 characters)"
                        placeholder="Complete FRM Part 1 Course | RiskInn"
                        rules={{ 
                            maxLength: {
                                value: 60,
                                message: 'Maximum 60 characters allowed'
                            }
                        }}
                    />

                    <FormField
                        type="textarea"
                        name="seo.metaDescription"
                        label="Meta Description"
                        subLabel="SEO description (max 160 characters)"
                        placeholder="Master FRM Part 1 with our comprehensive course..."
                        rules={{ 
                            maxLength: {
                                value: 160,
                                message: 'Maximum 160 characters allowed'
                            }
                        }}
                    />

                    <FormField
                        type="chips"
                        name="seo.metaKeywords"
                        label="Meta Keywords"
                        subLabel="Add SEO keywords (press Enter)"
                        placeholder="Type and press Enter..."
                    />
                </div>
            </div>
        </div>
    );
};

export default CourseBuilderBasicInfo;