'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { FaUpload, FaImage } from 'react-icons/fa'; // Using react-icons

const ImageUploader = ({
    name,       
    label,      
    subLabel,   
    field,     
    rules,      
    fieldStateError 
}) => {
    const { setValue } = useFormContext(); 
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(field.value || null); 
    const fileInputRef = useRef(null);

    useEffect(() => {
        setPreviewUrl(field.value || null);
    }, [field.value]);

    const handleFileChange = useCallback(async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            setError('Invalid file type. Please upload JPG, PNG, GIF, or WEBP.');
            return;
        }
        // Optional size check (e.g., max 2MB)
        // if (file.size > 2 * 1024 * 1024) {
        //     setError('File size exceeds 2MB limit.');
        //     return;
        // }
        // --- End Validation ---

        setError(null);
        setUploading(true);
        setPreviewUrl(URL.createObjectURL(file)); 

        const formData = new FormData();
        formData.append('imageFile', file); 

        try {
            const response = await fetch('/api/upload-course-thumbnail', { // Example API route
                method: 'POST',
                body: formData,
                // Add headers if needed (e.g., Authorization)
                // headers: { 'Authorization': `Bearer ${your_token}` }
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: 'Upload failed. Please try again.' }));
                throw new Error(errorData.message || 'Upload failed');
            }

            const result = await response.json();

            if (result.s3Url) { 
                field.onChange(result.s3Url); 
                setPreviewUrl(result.s3Url);
            } else {
                throw new Error('Invalid response from upload API.');
            }

        } catch (err) {
            console.error("Upload Error:", err);
            setError(err.message || 'An error occurred during upload.');
            setPreviewUrl(field.value || null); 
            field.onChange(field.value || ''); 
        } finally {
            setUploading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    }, [field]); 

    const handleAreaClick = () => {
        if (!uploading && fileInputRef.current) {
            fileInputRef.current.click(); 
        }
    };

    const displayError = fieldStateError?.message || error; 

    return (
        <div>

            <div
                onClick={handleAreaClick}
                className={`mt-1 flex justify-center items-center px-6 pt-5 pb-6 border-2 ${fieldStateError || error ? 'border-red-400' : 'border-gray-300'
                    } border-dashed rounded-md ${uploading ? 'cursor-wait bg-gray-50' : 'cursor-pointer bg-white hover:border-gray-400'}`}
            >
                <div className="space-y-1 text-center w-full relative">
                    {previewUrl && !uploading && !error ? (
                        <img src={previewUrl} alt="Course Thumbnail Preview" className="mx-auto h-32 w-auto object-contain rounded" />
                    ) : (
                        <>
                            {uploading ? (
                                <div className="flex flex-col items-center text-gray-500">
                                     <svg className="animate-spin h-8 w-8 text-[#00906D]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                     </svg>
                                    <p className="mt-2 text-sm">Uploading...</p>
                                </div>
                            ) : (
                                <FaUpload className="mx-auto h-12 w-12 text-gray-400" /> // Use appropriate icon
                            )}
                            {!uploading && (
                                <div className="flex text-sm text-gray-600 justify-center">
                                    <label
                                        htmlFor={`${name}-file-upload`} // Link to hidden input
                                        className="relative cursor-pointer bg-white rounded-md font-medium text-[#00906D] hover:text-[#3e9a83] focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#00906D]"
                                    >
                                        <span>Choose A File</span>
                                        <input
                                            id={`${name}-file-upload`}
                                            name={`${name}-file-upload`} // Can be different from RHF name
                                            type="file"
                                            className="sr-only" // Hide the default input
                                            onChange={handleFileChange}
                                            accept="image/png, image/jpeg, image/gif, image/webp" // Accepted types
                                            ref={fileInputRef}
                                            disabled={uploading}
                                        />
                                    </label>
                                    {/* <p className="pl-1">or drag and drop</p> // Drag-n-drop needs more JS */}
                                </div>
                            )}
                            {!uploading && (
                                <p className="text-xs text-gray-500">
                                    {subLabel}
                                </p>
                            )}
                        </>
                    )}

                </div>
            </div>

             {displayError && (
                 <p className="text-red-600 text-xs mt-1">{displayError}</p>
             )}
        </div>
    );
};

export default ImageUploader;