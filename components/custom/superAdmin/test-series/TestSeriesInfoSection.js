// components/superadmin/test-series/TestSeriesBasicInfo.js
import React from 'react';
import { useFormContext } from 'react-hook-form';
import dynamic from 'next/dynamic';
import FormField from '@/components/custom/base/fields/formField';

// Dynamic import for Lexical Editor to avoid SSR issues
const LexicalEditor = dynamic(
    () => import('@/components/custom/base/fields/lexicalEditor'),
    { ssr: false }
);

const TestSeriesBasicInfo = () => {
    const { register, control, formState: { errors }, watch } = useFormContext();
    
    // Category options
    const categoryOptions = [
        { value: 'frm-part-1', label: 'FRM Part I' },
        { value: 'frm-part-2', label: 'FRM Part II' },
        { value: 'scr', label: 'SCR' },
        { value: 'cfa', label: 'CFA' },
        { value: 'ca', label: 'CA' },
        { value: 'investment-banking', label: 'Investment Banking' },
        { value: 'market-risk', label: 'Market Risk' },
        { value: 'credit-risk', label: 'Credit Risk' },
        { value: 'operational-risk', label: 'Operational Risk' },
        { value: 'financial-modeling', label: 'Financial Modeling' },
        { value: 'data-science', label: 'Data Science in Finance' },
        { value: 'general', label: 'General' },
    ];
    
    const subcategoryOptions = [
        { value: 'full-course', label: 'Full Course Test Series' },
        { value: 'topic-wise', label: 'Topic Wise Tests' },
        { value: 'mock-tests', label: 'Mock Tests Only' },
        { value: 'practice-questions', label: 'Practice Questions' },
        { value: 'revision', label: 'Revision Test Series' },
        { value: 'final-prep', label: 'Final Preparation' },
    ];
    
    const difficultyOptions = [
        { value: 'Beginner', label: 'Beginner' },
        { value: 'Intermediate', label: 'Intermediate' },
        { value: 'Advanced', label: 'Advanced' },
        { value: 'Expert', label: 'Expert' },
        { value: 'Mixed', label: 'Mixed Difficulty' },
    ];
    
    const targetExamOptions = [
        { value: 'FRM Part 1', label: 'FRM Part 1' },
        { value: 'FRM Part 2', label: 'FRM Part 2' },
        { value: 'CFA Level 1', label: 'CFA Level 1' },
        { value: 'CFA Level 2', label: 'CFA Level 2' },
        { value: 'CFA Level 3', label: 'CFA Level 3' },
        { value: 'General Practice', label: 'General Practice' },
    ];
    
    return (
        <div className="space-y-6">
            {/* Basic Information Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">Basic Information</h2>
                
                <div className="grid grid-cols-1 gap-6">
                    {/* Title */}
                    <FormField
                        name="title"
                        label="Test Series Title"
                        type="text"
                        placeholder="e.g., FRM Part 1 Complete Mock Test Series 2025"
                        rules={{ 
                            required: 'Title is required',
                            minLength: {
                                value: 10,
                                message: 'Title must be at least 10 characters'
                            },
                            maxLength: {
                                value: 100,
                                message: 'Title must be less than 100 characters'
                            }
                        }}
                    />
                    
                    {/* Slug */}
                    <FormField
                        name="slug"
                        label="URL Slug"
                        type="text"
                        placeholder="frm-part-1-mock-test-series-2025"
                        rules={{ 
                            required: 'Slug is required',
                            pattern: {
                                value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                                message: 'Invalid slug format (lowercase letters, numbers, and hyphens only)'
                            }
                        }}
                        subLabel="This will be used in the URL: /test-series/{slug}"
                    />
                    
                    {/* Category and Subcategory */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            name="category"
                            label="Category"
                            type="select"
                            options={categoryOptions}
                            rules={{ required: 'Category is required' }}
                            placeholder="Select category..."
                        />
                        
                        <FormField
                            name="subcategory"
                            label="Subcategory"
                            type="select"
                            options={subcategoryOptions}
                            placeholder="Select subcategory (optional)..."
                        />
                    </div>
                    
                    {/* Difficulty and Target Exam */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            name="difficulty"
                            label="Difficulty Level"
                            type="select"
                            options={difficultyOptions}
                            rules={{ required: 'Difficulty level is required' }}
                            placeholder="Select difficulty..."
                        />
                        
                        <FormField
                            name="targetExam"
                            label="Target Exam"
                            type="select"
                            options={targetExamOptions}
                            placeholder="Select target exam (optional)..."
                        />
                    </div>
                    
                    {/* Description */}
                    <FormField
                        name="description"
                        label="Short Description"
                        type="textarea"
                        rows={3}
                        placeholder="Brief overview of the test series (1-2 sentences)..."
                        rules={{
                            required: 'Description is required',
                            maxLength: {
                                value: 300,
                                message: 'Description must be less than 300 characters'
                            }
                        }}
                    />

                    {/* Detailed Description */}
                    <FormField
                        name="detailedDescription"
                        label="Detailed Description"
                        type="lexicalEditor"
                        placeholder="Provide detailed information about what this test series offers, who it's for, and what makes it unique..."
                        rules={{
                            validate: (value) => {
                                if (!value || value.trim() === '') return true; // Optional field
                                try {
                                    const editorState = JSON.parse(value);
                                    const root = editorState.root;
                                    if (!root || !root.children || root.children.length === 0) return true;
                                    return true;
                                } catch (e) {
                                    return "Invalid content format";
                                }
                            }
                        }}
                    />
                    
                    {/* Thumbnail URL */}
                    <FormField
                        name="thumbnail"
                        label="Thumbnail Image"
                        type="imageUploader"
                        subLabel="Recommended size: 1200x630px (16:9 ratio). Supports: JPG, PNG, GIF, WEBP"
                    />
                </div>
            </div>
            
            {/* Key Features Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">Key Features & Highlights</h2>
                
                <div className="space-y-4">
                    <p className="text-sm text-gray-600 mb-4">
                        Add key features that will be displayed on the test series page. These help students understand what&apos;s included.
                    </p>
                    
                    <KeyFeaturesInput />
                </div>
            </div>
            
            {/* SEO & Metadata Settings Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-6">SEO & Additional Metadata</h2>

                <div className="grid grid-cols-1 gap-4">
                    <FormField
                        name="metaTitle"
                        label="Meta Title"
                        type="text"
                        placeholder="Custom title for search engines (leave empty to use main title)"
                        rules={{
                            maxLength: {
                                value: 60,
                                message: 'Meta title should be less than 60 characters'
                            }
                        }}
                    />

                    <FormField
                        name="metaDescription"
                        label="Meta Description"
                        type="textarea"
                        placeholder="Brief description for search engines (leave empty for auto-generation)"
                        rows={3}
                        rules={{
                            maxLength: {
                                value: 160,
                                message: 'Meta description should be less than 160 characters'
                            }
                        }}
                    />

                    <FormField
                        name="metaKeywords"
                        label="Meta Keywords"
                        type="text"
                        placeholder="Comma-separated keywords (e.g., frm exam, mock tests, practice tests)"
                    />

                    <FormField
                        name="tags"
                        label="Tags"
                        type="text"
                        placeholder="Comma-separated tags (e.g., FRM, Finance, Mock Tests)"
                        subLabel="These help in categorization and search filtering"
                    />
                </div>
            </div>
        </div>
    );
};

// Key Features Input Component
const KeyFeaturesInput = () => {
    const { register } = useFormContext();
    const [features, setFeatures] = React.useState([
        { id: 1, text: '' }
    ]);
    
    const addFeature = () => {
        setFeatures([...features, { id: Date.now(), text: '' }]);
    };
    
    const removeFeature = (id) => {
        setFeatures(features.filter(f => f.id !== id));
    };
    
    return (
        <div className="space-y-3">
            {features.map((feature, index) => (
                <div key={feature.id} className="flex gap-2">
                    <input
                        {...register(`features.${index}.text`)}
                        type="text"
                        placeholder="e.g., 10 Full-length mock tests with detailed solutions"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                    />
                    {features.length > 1 && (
                        <button
                            type="button"
                            onClick={() => removeFeature(feature.id)}
                            className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md"
                        >
                            Remove
                        </button>
                    )}
                </div>
            ))}
            <button
                type="button"
                onClick={addFeature}
                className="text-sm text-[#00906D] hover:text-[#007a5c] font-medium"
            >
                + Add another feature
            </button>
        </div>
    );
};

export default TestSeriesBasicInfo;