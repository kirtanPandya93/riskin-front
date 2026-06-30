'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { useForm, FormProvider } from 'react-hook-form';
import { useWatch } from 'react-hook-form';
import { BsUpload, BsX } from 'react-icons/bs'; // Icons
import FormField from '@/components/custom/base/fields/formField';

// Component to watch video toggle and render conditional fields
const VideoFields = ({ control }) => {
    const isVideo = useWatch({ control, name: 'isVideoLesson' });

    if (!isVideo) {
        return null; // Don't render video fields if the switch is off
    }

    const videoSourceOptions = [
        { value: 'html5', label: 'HTML5 (MP4/WEBM - Provide URL)' },
        { value: 'youtube', label: 'YouTube' },
        { value: 'vimeo', label: 'Vimeo' },
        { value: 'external', label: 'External URL' },
        // Add other sources like 'FileUpload' if you implement video uploads
    ];

    return (
        <div className="flex flex-col gap-5 mt-4 pt-4 border-t border-gray-200">
            <h3 className="text-md font-semibold text-gray-700 mb-1">Video Settings</h3>
            <FormField
                name="videoSourceType"
                label="Video Source"
                type="select"
                options={videoSourceOptions}
                placeholder="Select Video Source"
                rules={{ required: 'Video source is required for video lessons.' }}
            />

            {/* Conditionally show URL/ID input based on source type */}
            <FormField
                name="videoUrl" // Use one field, placeholder indicates what's needed
                label="Video URL / ID"
                type="text" // Or 'url'
                placeholder="Enter YouTube ID, Vimeo ID, or full URL..."
                rules={{ required: 'Video URL or ID is required.' }}
                subLabel="Enter the ID (e.g., dQw4w9WgXcQ) or the full URL depending on the source."
            />

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-semibold">
                    Video Playback Time
                </label>
                <div className="grid grid-cols-3 gap-3">
                    <FormField name="videoDurationHours" type="number" placeholder="00" rules={{ min: 0, valueAsNumber: true }} subLabel="Hour(s)" />
                    <FormField name="videoDurationMinutes" type="number" placeholder="00" rules={{ min: 0, max: 59, valueAsNumber: true }} subLabel="Minute(s)" />
                    <FormField name="videoDurationSeconds" type="number" placeholder="00" rules={{ min: 0, max: 59, valueAsNumber: true }} subLabel="Second(s)" />
                </div>
            </div>
        </div>
    );
};

const LessonEditForm = ({ lessonData, onSubmitLesson, onCancel, isLoading, setViewMode }) => {

    const defaultValues = {
        lessonTitle: lessonData?.title || '',
        lessonSummary: lessonData?.summary || '',
        lessonContent: lessonData?.contentJson || '', 
        lessonFeatureImage: lessonData?.featureImageUrl || '',
        isVideoLesson: lessonData?.isVideo || false,
        videoSourceType: lessonData?.videoSource ? { value: lessonData.videoSource, label: lessonData.videoSource } : null,
        videoUrl: lessonData?.videoUrlOrId || '',
        videoDurationHours: lessonData?.duration?.h || 0,
        videoDurationMinutes: lessonData?.duration?.m || 0,
        videoDurationSeconds: lessonData?.duration?.s || 0,
        lessonPreviewEnabled: lessonData?.isPreviewable || false,
    };

    const methods = useForm({
        mode: 'onChange',
        defaultValues,
    });

    const { handleSubmit, formState: { errors }, control } = methods; 

    const handleFormSubmit = (data) => {
        const processedData = {
            ...data,
            videoSourceType: data.videoSourceType?.value,
        };
        onSubmitLesson(processedData);
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(handleFormSubmit)} >

            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
                {/* <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-200 space-y-6 max-w-3xl mx-auto"> */}
                 {/* Form Header */}
                 <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                     <h2 className="text-xl font-semibold text-gray-800">
                        {lessonData?.id ? 'Edit Lesson' : 'Add Lesson'}
                    </h2>
                     <button type="button" onClick={()=>{setViewMode('form')}} className="text-gray-400 hover:text-gray-600"> <BsX size={24} /> </button>
                 </div>
                <div className='flex flex-col my-[30px] overflow-y-scroll h-[70vh]'>
                {/* Lesson Name */}
                <FormField
                    name="lessonTitle"
                    label="Lesson Name"
                    type="text"
                    placeholder="Enter the lesson title"
                    rules={{ required: 'Lesson name is required.' }}
                    subLabel="Displayed publicly wherever required."
                />

                {/* Lesson Summary */}
                <FormField
                    name="lessonSummary"
                    label="Lesson Summary"
                    type="textarea"
                    placeholder="Enter a short summary (optional)..."
                    rows={3}
                    subLabel="Shown on the course page beside the lesson name."
                />

                 {/* *** START: Lesson Content (Lexical Editor) *** */}
                 <FormField
                    name="lessonContent" // Field name for the editor's JSON state
                    label="Lesson Content"
                    type="lexicalEditor"
                    placeholder="Enter the main lesson content here..."
                    rules={{ // Add validation as needed
                        validate: (value) => {
                            // Same validation as courseAbout, check for non-empty content
                            if (!value || value.trim() === '') return 'Lesson content is required.';
                            try {
                                const editorState = JSON.parse(value);
                                const root = editorState.root;
                                if (!root || !root.children || root.children.length === 0) return 'Content cannot be empty.';
                                if (root.children.length === 1) {
                                    const firstChild = root.children[0];
                                    if (firstChild.type === 'paragraph' && (!firstChild.children || firstChild.children.length === 0)) return 'Content cannot be just an empty paragraph.';
                                    if (firstChild.type === 'paragraph' && firstChild.children?.length === 1 && firstChild.children[0].type === 'text' && firstChild.children[0].text === '') return 'Content cannot be empty.';
                                }
                                return true;
                            } catch (e) { return "Invalid content format."; }
                        }
                    }}
                 />
                 {/* *** END: Lesson Content *** */}


                 {/* Feature Image */}
                 <FormField
                    name="lessonFeatureImage"
                    label="Feature Image (Optional)" // Made optional for now
                    type="imageUploader"
                    subLabel="Size: 700x430px. File Support: JPG, JPEG, PNG, GIF, WEBP."
                />

                {/* Video Lesson Toggle */}
                 <FormField
                    name="isVideoLesson"
                    label="Video Lesson"
                    type="switch"
                    subLabel="Enable video settings if this is primarily a video lesson."
                />

                {/* Conditional Video Fields */}
                 <VideoFields control={control} />

                 <FormField
                    name="lessonAttachments"
                    label="Lesson Attachments (Optional)"
                    type="attachmentUploader" // Use the new type
                    subLabel="Upload relevant files (PDF, ZIP, DOCX, etc.)"
                    // Define accepted file types (example)
                    accept=".pdf,.zip,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.jpg,.jpeg,.png"
                    // Optionally override API endpoint if different from default in AttachmentUploader
                    // apiEndpoint="/api/upload-lesson-attachment"
                    // No specific 'required' rule needed usually, unless you require at least one attachment
                 />

                 {/* Enable Course Preview Checkbox */}
                 <FormField
                    name="lessonPreviewEnabled"
                    label="Enable Lesson Preview"
                    type="checkbox"
                    subLabel="Allow users to view this lesson without enrolling."
                 /></div>


                 {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-5 border-t border-gray-200">
                    <button type="button" onClick={onCancel} className="..." disabled={isLoading}> Cancel </button>
                    <button type="submit" className="..." disabled={isLoading}>
                        {isLoading ? 'Saving...' : (lessonData?.id ? 'Update Lesson' : 'Add Lesson')}
                    </button>
                </div>
                 </div>
                 </div>
            </form>
        </FormProvider>
    );
};


export default LessonEditForm;