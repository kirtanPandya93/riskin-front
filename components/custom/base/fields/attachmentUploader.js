// components/base/fields/AttachmentUploader.jsx (Example path)
'use client';

import React, { useState, useRef, useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import { FaUpload, FaFileAlt, FaSpinner, FaTimesCircle, FaTrash } from 'react-icons/fa';

const AttachmentUploader = ({
    name,       // RHF field name
    label,
    subLabel,
    field,      // RHF field object { value = [], onChange, ... }
    rules,
    fieldStateError,
    accept, // Allowed file types (e.g., ".pdf,.zip,.docx")
    apiEndpoint = '/api/upload-attachment' // Configurable API endpoint
}) => {
    const { setValue } = useFormContext(); // May not be needed if using field.onChange correctly
    // State to track individual file upload progress/errors
    // Format: { 'filename.ext': { status: 'uploading' | 'error' | 'done', message?: '...' } }
    const [uploadStatus, setUploadStatus] = useState({});
    const fileInputRef = useRef(null);

    // RHF value should be an array of objects: [{ name, url, size, type }, ...]
    const currentFiles = Array.isArray(field.value) ? field.value : [];

    const updateFileStatus = (fileName, status, message = '') => {
        setUploadStatus(prev => ({ ...prev, [fileName]: { status, message } }));
    };

    const handleFileChange = useCallback(async (event) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        const filesToUpload = Array.from(files);

        // Reset status for new uploads (optional)
        // setUploadStatus({});

        // Process files one by one (can be parallelized with Promise.all)
        for (const file of filesToUpload) {
            // Optional: Client-side validation
            // if (file.size > MAX_SIZE) { updateFileStatus(file.name, 'error', 'File too large'); continue; }
            // if (!accept.includes(file.type)) { updateFileStatus(file.name, 'error', 'Invalid file type'); continue; }

            updateFileStatus(file.name, 'uploading');
            const formData = new FormData();
            formData.append('attachmentFile', file); // API expects 'attachmentFile'

            try {
                const response = await fetch(apiEndpoint, { method: 'POST', body: formData });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({ message: 'Upload failed.' }));
                    throw new Error(errorData.message || 'Upload failed');
                }

                const result = await response.json();

                if (result.fileUrl && result.fileName) { // API should return URL and confirm filename
                    const newAttachment = {
                        name: result.fileName || file.name, // Use filename from API or original
                        url: result.fileUrl,
                        size: file.size,
                        type: file.type
                    };
                    // Add to RHF state immutably
                    field.onChange([...currentFiles, newAttachment]);
                    updateFileStatus(file.name, 'done');
                } else {
                    throw new Error('Invalid API response.');
                }

            } catch (err) {
                console.error("Upload Error for", file.name, ":", err);
                updateFileStatus(file.name, 'error', err.message || 'Upload error.');
            }
        }

        // Clear file input value
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }

    }, [field, currentFiles, apiEndpoint]); // Dependencies

    const handleRemoveFile = (urlToRemove) => {
        const updatedFiles = currentFiles.filter(file => file.url !== urlToRemove);
        field.onChange(updatedFiles);
        // Optionally: Call an API to delete the file from storage
        // fetch('/api/delete-attachment', { method: 'POST', body: JSON.stringify({ url: urlToRemove }) });
    };

    const handleAreaClick = () => {
        // Allow clicking only if not actively uploading something? Maybe allow adding more.
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const isAnyFileUploading = Object.values(uploadStatus).some(s => s.status === 'uploading');
    const displayError = fieldStateError?.message; // Show RHF validation error primarily

    // Helper to format bytes
    const formatBytes = (bytes, decimals = 2) => {
        if (!+bytes) return '0 Bytes'
        const k = 1024
        const dm = decimals < 0 ? 0 : decimals
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
    }


    return (
        <div>

            {/* --- List of Uploaded Files --- */}
            {currentFiles.length > 0 && (
                <div className="mb-3 space-y-2">
                    <p className="text-xs font-medium text-gray-600">Uploaded Files:</p>
                    <ul className="border border-gray-200 rounded-md divide-y divide-gray-200 max-h-40 overflow-y-auto">
                        {currentFiles.map((file, index) => (
                            <li key={file.url || index} className="pl-3 pr-4 py-2 flex items-center justify-between text-sm">
                                <div className="w-0 flex-1 flex items-center">
                                    <FaFileAlt className="flex-shrink-0 h-5 w-5 text-gray-400" aria-hidden="true" />
                                    <span className="ml-2 flex-1 w-0 truncate" title={file.name}>{file.name}</span>
                                     {file.size && <span className="ml-2 flex-shrink-0 text-gray-500 text-xs">({formatBytes(file.size)})</span>}
                                </div>
                                <div className="ml-4 flex-shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveFile(file.url)}
                                        className="font-medium text-red-600 hover:text-red-500"
                                        title={`Remove ${file.name}`}
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* --- Upload Area / Button --- */}
            {/* For simplicity, using a button style similar to image, not full dropzone */}
            <div
                onClick={handleAreaClick}
                className={`mt-1 flex justify-center items-center px-6 py-4 border-2 ${fieldStateError ? 'border-red-400' : 'border-gray-300'} border-dashed rounded-md ${isAnyFileUploading ? 'cursor-wait bg-gray-50' : 'cursor-pointer bg-white hover:border-gray-400'}`}
            >
                <div className="space-y-1 text-center">
                    {isAnyFileUploading ? (
                         <FaSpinner className="mx-auto h-8 w-8 text-blue-600 animate-spin" />
                    ) : (
                         <FaUpload className="mx-auto h-10 w-10 text-gray-400" />
                    )}
                    <div className="flex text-sm text-gray-600 justify-center">
                        <label
                            htmlFor={`${name}-attachment-upload`}
                            className={`relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500 ${isAnyFileUploading ? 'opacity-50' : ''}`}
                        >
                            <span>{currentFiles.length > 0 ? 'Upload More Files' : 'Upload Attachments'}</span>
                            <input
                                id={`${name}-attachment-upload`}
                                name={`${name}-attachment-upload`}
                                type="file"
                                className="sr-only"
                                onChange={handleFileChange}
                                accept={accept || ".pdf,.zip,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"} // Default or passed accept types
                                ref={fileInputRef}
                                multiple // *** Allow multiple files ***
                                disabled={isAnyFileUploading}
                            />
                        </label>
                    </div>
                    {subLabel && !isAnyFileUploading && <p className="text-xs text-gray-500">{subLabel}</p>}
                     {isAnyFileUploading && <p className="text-xs text-blue-600 animate-pulse">Uploading...</p>}
                </div>
            </div>

            {/* Display General RHF Error */}
            {displayError && (
                <p className="text-red-600 text-xs mt-1">{displayError}</p>
            )}
             {/* Display Individual Upload Errors (Optional refinement) */}
             {Object.entries(uploadStatus).map(([filename, statusInfo]) => (
                statusInfo.status === 'error' && (
                    <p key={filename} className="text-red-600 text-xs mt-1">
                        Error uploading {filename}: {statusInfo.message}
                    </p>
                )
             ))}
        </div>
    );
};

export default AttachmentUploader;