// components/test-series-builder/TestSeriesInfoSection.jsx
'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import FormField from '@/components/custom/base/fields/formField';

const TestSeriesInfoSection = ({ isOpen, onToggle, categoryOptions }) => {

    return (
        <div className='flex flex-col w-[100%] bg-white border border-gray-200 rounded-md shadow-sm'>
            {/* --- Header --- */}
            <div
                className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer border-b border-gray-200 bg-gray-50 rounded-t-md'
                onClick={onToggle} aria-expanded={isOpen} aria-controls="ts-info-content"
            >
                <p className='text-lg font-semibold text-gray-800'>Test Series Information</p>
                <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* --- Content --- */}
            {isOpen && (
                <div id="ts-info-content" className='flex flex-col w-[100%] gap-5 p-5'>
                    <FormField
                        name="testSeriesTitle"
                        label="Test Series Title"
                        type="text"
                        placeholder="e.g., Final Certification Prep Tests"
                        rules={{ required: 'Title is required.' }}
                        labelClassName="font-semibold"
                    />
                    <FormField
                        name="testSeriesSlug"
                        label="Slug"
                        type="text"
                        placeholder="auto-generated-if-empty"
                        rules={{ pattern: { value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, message: 'Invalid slug format.' } }}
                        subLabel="URL-friendly identifier (lowercase, numbers, hyphens)."
                        labelClassName="font-semibold"
                    />
                     <FormField
                        name="testSeriesDescription"
                        label="Description"
                        type="lexicalEditor"
                        placeholder="Describe the test series..."
                        labelClassName="font-semibold"
                        rules={{ required: 'Description is required.' /* Add more validation */ }}
                    />
                    <FormField
                        name="testSeriesCategory"
                        label="Category"
                        type="select"
                        options={categoryOptions}
                        rules={{ required: 'Please select a category.' }}
                        placeholder="Select category..."
                        labelClassName="font-semibold"
                        // isMulti={true} // Enable if needed
                    />
                     <FormField
                        name="testSeriesThumbnail"
                        label="Thumbnail"
                        type="imageUploader" // Use your image uploader
                        subLabel="Recommended: 700x430px. Supports: JPG, PNG, GIF, WEBP."
                        labelClassName="font-semibold"
                        // rules={{ required: 'Thumbnail is required.' }} // Make required if needed
                    />
                </div>
            )}
        </div>
    );
};

TestSeriesInfoSection.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onToggle: PropTypes.func.isRequired,
    categoryOptions: PropTypes.array.isRequired,
};

export default TestSeriesInfoSection;