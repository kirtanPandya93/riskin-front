'use client';

import React, { useState, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import {
    PiPlus,
    PiTrash,
    PiImage,
    PiVideoCamera,
    PiUser,
    PiX
} from 'react-icons/pi';
import FormField from '@/components/custom/base/fields/formField';
import { generateSlug } from '@/app/lib/utils/courseUtils';
import {
    COURSE_LEVELS,
    COURSE_LANGUAGES,
    PRODUCT_TYPES,
    COURSE_CATEGORIES
} from '@/app/lib/constants/courseConstants';

const CourseBasicInfo = () => {
    const { register, control, setValue, watch, formState: { errors } } = useFormContext();
    const [categoryInput, setCategoryInput] = useState('');
    const [tagInput, setTagInput] = useState('');
    
    const title = watch('title');
    const slug = watch('slug');
    const categories = watch('categories') || [];
    const tags = watch('tags') || [];
    const features = watch('features') || [];
    const learningOutcomes = watch('learningOutcomes') || [];
    const prerequisites = watch('prerequisites') || [];
    const targetAudience = watch('targetAudience') || [];
    const instructors = watch('instructors') || [];
    
    // Auto-generate slug from title
    useEffect(() => {
        if (title && !slug) {
            setValue('slug', generateSlug(title));
        }
    }, [title, slug, setValue]);
    
    // Handle category addition
    const addCategory = () => {
        const category = categoryInput.trim();
        if (category && !categories.includes(category)) {
            setValue('categories', [...categories, category]);
            setCategoryInput('');
        }
    };
    
    // Handle tag addition
    const addTag = () => {
        const tag = tagInput.trim();
        if (tag && !tags.includes(tag)) {
            setValue('tags', [...tags, tag]);
            setTagInput('');
        }
    };
    
    // Handle array field operations
    const addArrayItem = (fieldName, defaultValue = '') => {
        const currentValues = watch(fieldName) || [];
        setValue(fieldName, [...currentValues, defaultValue]);
    };
    
    const updateArrayItem = (fieldName, index, value) => {
        const currentValues = watch(fieldName) || [];
        const updated = [...currentValues];
        updated[index] = value;
        setValue(fieldName, updated);
    };
    
    const removeArrayItem = (fieldName, index) => {
        const currentValues = watch(fieldName) || [];
        setValue(fieldName, currentValues.filter((_, i) => i !== index));
    };
    
    // Handle instructor addition
    const addInstructor = () => {
        const newInstructor = {
            name: '',
            designation: '',
            bio: '',
            photo: ''
        };
        setValue('instructors', [...instructors, newInstructor]);
    };
    
    const updateInstructor = (index, field, value) => {
        const updated = [...instructors];
        updated[index] = { ...updated[index], [field]: value };
        setValue('instructors', updated);
    };
    
    const removeInstructor = (index) => {
        setValue('instructors', instructors.filter((_, i) => i !== index));
    };
    
    return (
        <div className="space-y-6">
            {/* Basic Information Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Basic Information</h2>
                
                <div className="grid grid-cols-1 gap-6">
                    {/* Title */}
                    <FormField
                        name="title"
                        label="Course Title"
                        type="text"
                        placeholder="e.g., Complete Financial Risk Management Course"
                        rules={{ 
                            required: 'Course title is required',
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
                        placeholder="complete-financial-risk-management-course"
                        rules={{ 
                            required: 'Slug is required',
                            pattern: {
                                value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                                message: 'Invalid slug format (lowercase letters, numbers, and hyphens only)'
                            }
                        }}
                        subLabel="This will be used in the URL: /courses/{slug}"
                    />
                    
                    {/* Product Type, Level, Language */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField
                            name="productType"
                            label="Course Type"
                            type="select"
                            options={Object.values(PRODUCT_TYPES).map(type => ({
                                value: type,
                                label: type
                            }))}
                            rules={{ required: 'Course type is required' }}
                        />
                        
                        <FormField
                            name="level"
                            label="Difficulty Level"
                            type="select"
                            options={Object.values(COURSE_LEVELS).map(level => ({
                                value: level,
                                label: level
                            }))}
                            rules={{ required: 'Level is required' }}
                        />
                        
                        <FormField
                            name="language"
                            label="Language"
                            type="select"
                            options={Object.values(COURSE_LANGUAGES).map(lang => ({
                                value: lang,
                                label: lang
                            }))}
                            rules={{ required: 'Language is required' }}
                        />
                    </div>
                    
                    {/* Short Description */}
                    <FormField
                        name="shortDescription"
                        label="Short Description"
                        type="textarea"
                        placeholder="Brief description that appears in course cards (max 200 characters)"
                        rows={2}
                        rules={{
                            maxLength: {
                                value: 200,
                                message: 'Short description must be less than 200 characters'
                            }
                        }}
                        subLabel={`${watch('shortDescription')?.length || 0}/200 characters`}
                    />
                    
                    {/* Full Description */}
                    <FormField
                        name="description"
                        label="Full Description"
                        type="lexicalEditor"
                        placeholder="Provide a detailed description of the course..."
                        rules={{ 
                            required: 'Description is required',
                            validate: (value) => {
                                if (!value || value.trim() === '') return 'Description is required';
                                try {
                                    const editorState = JSON.parse(value);
                                    const root = editorState.root;
                                    if (!root || !root.children || root.children.length === 0) {
                                        return 'Description cannot be empty';
                                    }
                                    // Check if it only contains empty paragraphs
                                    const hasContent = root.children.some(child => {
                                        if (child.children && child.children.length > 0) {
                                            return child.children.some(subChild => 
                                                subChild.text && subChild.text.trim().length > 0
                                            );
                                        }
                                        return false;
                                    });
                                    if (!hasContent) {
                                        return 'Description cannot be empty';
                                    }
                                    return true;
                                } catch (e) { 
                                    return "Invalid content format"; 
                                }
                            }
                        }}
                    />
                </div>
            </div>
            
            {/* Media Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Course Media</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Thumbnail */}
                    <FormField
                        name="thumbnail"
                        label="Course Thumbnail"
                        type="imageUploader"
                        subLabel="Recommended: 1200x630px (16:9 ratio)"
                    />
                    
                    {/* Preview Video */}
                    <div>
                        <FormField
                            name="previewVideo"
                            label="Preview Video URL"
                            type="text"
                            placeholder="Video URL (YouTube, Vimeo, etc.)"
                            icon={<PiVideoCamera size={18} />}
                            subLabel="Optional: A short video introducing the course"
                        />
                    </div>
                </div>
            </div>
            
            {/* Categories & Tags Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Categories & Tags</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Categories */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Categories <span className="text-red-500">*</span>
                        </label>
                        <div className="flex gap-2 mb-2">
                            <select
                                value={categoryInput}
                                onChange={(e) => setCategoryInput(e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            >
                                <option value="">Select category</option>
                                {COURSE_CATEGORIES.filter(cat => !categories.includes(cat.value)).map(cat => (
                                    <option key={cat.value} value={cat.value}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                            <button
                                type="button"
                                onClick={addCategory}
                                disabled={!categoryInput}
                                className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50"
                            >
                                <PiPlus size={20} />
                            </button>
                        </div>
                        {errors.categories && (
                            <p className="text-sm text-red-600 mt-1">{errors.categories.message}</p>
                        )}
                        <div className="flex flex-wrap gap-2 mt-2">
                            {categories.map((category, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                >
                                    {COURSE_CATEGORIES.find(c => c.value === category)?.label || category}
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem('categories', index)}
                                        className="text-gray-500 hover:text-red-500"
                                    >
                                        <PiX size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                        {categories.length === 0 && (
                            <p className="text-xs text-gray-500 mt-2">
                                Add at least one category for better discoverability
                            </p>
                        )}
                    </div>
                    
                    {/* Tags */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tags
                        </label>
                        <div className="flex gap-2 mb-2">
                            <input
                                type="text"
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                placeholder="Add tags"
                            />
                            <button
                                type="button"
                                onClick={addTag}
                                disabled={!tagInput}
                                className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50"
                            >
                                <PiPlus size={20} />
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                                >
                                    {tag}
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem('tags', index)}
                                        className="text-blue-500 hover:text-red-500"
                                    >
                                        <PiX size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Key Features Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Key Features</h2>
                <div className="space-y-3">
                    {features.map((feature, index) => (
                        <div key={index} className="flex gap-2">
                            <input
                                type="text"
                                value={feature}
                                onChange={(e) => updateArrayItem('features', index, e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                placeholder="e.g., Lifetime access to course content"
                            />
                            <button
                                type="button"
                                onClick={() => removeArrayItem('features', index)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                            >
                                <PiTrash size={18} />
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => addArrayItem('features')}
                        className="text-sm text-[#00906D] hover:text-[#007a5c] font-medium"
                    >
                        + Add Feature
                    </button>
                </div>
            </div>
            
            {/* Learning Outcomes Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">What Students Will Learn</h2>
                <div className="space-y-3">
                    {learningOutcomes.map((outcome, index) => (
                        <div key={index} className="flex gap-2">
                            <input
                                type="text"
                                value={outcome}
                                onChange={(e) => updateArrayItem('learningOutcomes', index, e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                placeholder="e.g., Master financial risk assessment techniques"
                            />
                            <button
                                type="button"
                                onClick={() => removeArrayItem('learningOutcomes', index)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                            >
                                <PiTrash size={18} />
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => addArrayItem('learningOutcomes')}
                        className="text-sm text-[#00906D] hover:text-[#007a5c] font-medium"
                    >
                        + Add Learning Outcome
                    </button>
                </div>
            </div>
            
            {/* Prerequisites & Target Audience Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Requirements & Target Audience</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Prerequisites */}
                    <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-3">Prerequisites</h3>
                        <div className="space-y-3">
                            {prerequisites.map((prereq, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={prereq}
                                        onChange={(e) => updateArrayItem('prerequisites', index, e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        placeholder="e.g., Basic understanding of finance"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem('prerequisites', index)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                    >
                                        <PiTrash size={18} />
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={() => addArrayItem('prerequisites')}
                                className="text-sm text-[#00906D] hover:text-[#007a5c] font-medium"
                            >
                                + Add Prerequisite
                            </button>
                        </div>
                    </div>
                    
                    {/* Target Audience */}
                    <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-3">Who This Course Is For</h3>
                        <div className="space-y-3">
                            {targetAudience.map((audience, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={audience}
                                        onChange={(e) => updateArrayItem('targetAudience', index, e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        placeholder="e.g., Finance professionals"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeArrayItem('targetAudience', index)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                    >
                                        <PiTrash size={18} />
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={() => addArrayItem('targetAudience')}
                                className="text-sm text-[#00906D] hover:text-[#007a5c] font-medium"
                            >
                                + Add Target Audience
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Instructors Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold">Course Instructors</h2>
                    <button
                        type="button"
                        onClick={addInstructor}
                        className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                    >
                        <PiPlus size={18} />
                        Add Instructor
                    </button>
                </div>
                
                {instructors.length === 0 ? (
                    <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                        <PiUser className="mx-auto text-gray-400 mb-2" size={48} />
                        <p className="text-gray-500">No instructors added yet</p>
                        <button
                            type="button"
                            onClick={addInstructor}
                            className="mt-2 text-sm text-[#00906D] hover:text-[#007a5c] font-medium"
                        >
                            Add your first instructor
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {instructors.map((instructor, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="font-medium text-gray-900">Instructor {index + 1}</h3>
                                    <button
                                        type="button"
                                        onClick={() => removeInstructor(index)}
                                        className="text-red-500 hover:bg-red-50 p-1 rounded"
                                    >
                                        <PiTrash size={18} />
                                    </button>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={instructor.name}
                                            onChange={(e) => updateInstructor(index, 'name', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            placeholder="Instructor name"
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Designation
                                        </label>
                                        <input
                                            type="text"
                                            value={instructor.designation}
                                            onChange={(e) => updateInstructor(index, 'designation', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            placeholder="e.g., Senior Risk Analyst"
                                        />
                                    </div>
                                    
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Bio
                                        </label>
                                        <textarea
                                            value={instructor.bio}
                                            onChange={(e) => updateInstructor(index, 'bio', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            placeholder="Brief bio of the instructor"
                                            rows={3}
                                        />
                                    </div>
                                    
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Photo URL
                                        </label>
                                        <input
                                            type="text"
                                            value={instructor.photo}
                                            onChange={(e) => updateInstructor(index, 'photo', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                            placeholder="https://example.com/photo.jpg"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            {/* SEO Settings Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">SEO Settings (Optional)</h2>
                
                <div className="space-y-4">
                    <FormField
                        name="seo.metaTitle"
                        label="Meta Title"
                        type="text"
                        placeholder="Custom title for search engines (leave empty to use course title)"
                        rules={{
                            maxLength: {
                                value: 60,
                                message: 'Meta title should be less than 60 characters'
                            }
                        }}
                        subLabel={`${watch('seo.metaTitle')?.length || 0}/60 characters`}
                    />
                    
                    <FormField
                        name="seo.metaDescription"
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
                        subLabel={`${watch('seo.metaDescription')?.length || 0}/160 characters`}
                    />
                    
                    <FormField
                        name="seo.metaKeywords"
                        label="Meta Keywords"
                        type="text"
                        placeholder="Comma-separated keywords (e.g., financial risk, risk management, FRM)"
                    />
                </div>
            </div>
        </div>
    );
};

export default CourseBasicInfo;