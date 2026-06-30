'use client';

import React, { useState, useRef } from 'react';
import { 
    PiUpload, 
    PiTrash, 
    PiEye, 
    PiCopy, 
    PiVideo, 
    PiImage, 
    PiFile,
    PiDownload,
    PiPlay,
    PiMagnifyingGlass,
    PiGridFour,
    PiList,
    PiPlus
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';

const MediaManager = ({ isOpen, onClose, onSelectMedia, allowedTypes = ['image', 'video', 'document'] }) => {
    const [mediaFiles, setMediaFiles] = useState([
        {
            id: '1',
            name: 'course-intro-video.mp4',
            type: 'video',
            size: '25.6 MB',
            url: '/api/uploads/videos/course-intro-video.mp4',
            thumbnail: '/api/uploads/thumbnails/course-intro-video.jpg',
            duration: '5:32',
            uploadedAt: '2024-01-15',
            uploadedBy: 'Admin'
        },
        {
            id: '2',
            name: 'course-banner.jpg',
            type: 'image',
            size: '2.1 MB',
            url: '/api/uploads/images/course-banner.jpg',
            dimensions: '1920x1080',
            uploadedAt: '2024-01-14',
            uploadedBy: 'Admin'
        },
        {
            id: '3',
            name: 'course-materials.pdf',
            type: 'document',
            size: '1.8 MB',
            url: '/api/uploads/documents/course-materials.pdf',
            uploadedAt: '2024-01-13',
            uploadedBy: 'Instructor'
        }
    ]);

    const [viewMode, setViewMode] = useState('grid'); // grid or list
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    // Filter media files based on search and type
    const filteredMedia = mediaFiles.filter(file => {
        const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = filterType === 'all' || file.type === filterType;
        const isAllowedType = allowedTypes.includes(file.type);
        return matchesSearch && matchesType && isAllowedType;
    });

    // Get file icon based on type
    const getFileIcon = (type, size = 24) => {
        switch (type) {
            case 'video':
                return <PiVideo className="text-red-500" size={size} />;
            case 'image':
                return <PiImage className="text-blue-500" size={size} />;
            case 'document':
                return <PiFile className="text-gray-500" size={size} />;
            default:
                return <PiFile className="text-gray-500" size={size} />;
        }
    };

    // Handle file upload
    const handleFileUpload = async (event) => {
        const files = Array.from(event.target.files);
        if (files.length === 0) return;

        setIsUploading(true);
        
        try {
            // Simulate upload process
            for (const file of files) {
                const fileType = file.type.startsWith('image/') ? 'image' : 
                              file.type.startsWith('video/') ? 'video' : 'document';
                
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                const newFile = {
                    id: Date.now().toString() + Math.random(),
                    name: file.name,
                    type: fileType,
                    size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
                    url: URL.createObjectURL(file),
                    uploadedAt: new Date().toISOString().split('T')[0],
                    uploadedBy: 'Admin'
                };

                setMediaFiles(prev => [...prev, newFile]);
            }
            
            toast.success(`${files.length} file(s) uploaded successfully`);
        } catch (error) {
            toast.error('Upload failed. Please try again.');
        } finally {
            setIsUploading(false);
            event.target.value = ''; // Reset input
        }
    };

    // Delete media file
    const deleteFile = (fileId) => {
        if (window.confirm('Are you sure you want to delete this file?')) {
            setMediaFiles(prev => prev.filter(file => file.id !== fileId));
            toast.success('File deleted successfully');
        }
    };

    // Copy file URL
    const copyFileUrl = (url) => {
        navigator.clipboard.writeText(url);
        toast.success('URL copied to clipboard');
    };

    // Select media for use
    const selectMedia = (file) => {
        if (onSelectMedia) {
            onSelectMedia(file);
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl h-[90vh] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">Media Manager</h2>
                        <p className="text-sm text-gray-600 mt-1">
                            Manage course images, videos, and documents
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <input
                            ref={fileInputRef}
                            type="file"
                            multiple
                            accept={
                                allowedTypes.includes('image') ? 'image/*,' : '' +
                                allowedTypes.includes('video') ? 'video/*,' : '' +
                                allowedTypes.includes('document') ? '.pdf,.doc,.docx,.ppt,.pptx' : ''
                            }
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50"
                        >
                            <PiUpload size={18} />
                            {isUploading ? 'Uploading...' : 'Upload Files'}
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-500 hover:text-gray-700"
                        >
                            ×
                        </button>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="p-6 border-b">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            {/* Search */}
                            <div className="relative">
                                <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search files..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent w-64"
                                />
                            </div>

                            {/* Type Filter */}
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                            >
                                <option value="all">All Types</option>
                                {allowedTypes.includes('image') && <option value="image">Images</option>}
                                {allowedTypes.includes('video') && <option value="video">Videos</option>}
                                {allowedTypes.includes('document') && <option value="document">Documents</option>}
                            </select>
                        </div>

                        {/* View Mode Toggle */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-[#00906D] text-white' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                <PiGridFour size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded ${viewMode === 'list' ? 'bg-[#00906D] text-white' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                <PiList size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Media Grid/List */}
                <div className="flex-1 overflow-y-auto p-6">
                    {filteredMedia.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-gray-400 mb-4">
                                {getFileIcon('image', 48)}
                            </div>
                            <p className="text-gray-500 mb-4">No media files found</p>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                            >
                                <PiPlus size={18} />
                                Upload Your First File
                            </button>
                        </div>
                    ) : viewMode === 'grid' ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {filteredMedia.map((file) => (
                                <div key={file.id} className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                                    {/* File Preview */}
                                    <div className="aspect-square bg-gray-100 flex items-center justify-center relative">
                                        {file.type === 'image' ? (
                                            <img 
                                                src={file.url} 
                                                alt={file.name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : file.type === 'video' ? (
                                            <div className="relative w-full h-full">
                                                {file.thumbnail ? (
                                                    <img 
                                                        src={file.thumbnail} 
                                                        alt={file.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                                        {getFileIcon('video', 32)}
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                                                    <PiPlay className="text-white" size={24} />
                                                </div>
                                                {file.duration && (
                                                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                                                        {file.duration}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            getFileIcon(file.type, 32)
                                        )}
                                        
                                        {/* Overlay Actions */}
                                        <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => selectMedia(file)}
                                                className="p-2 bg-white text-gray-700 rounded-full hover:bg-gray-100"
                                                title="Select"
                                            >
                                                <PiEye size={16} />
                                            </button>
                                            <button
                                                onClick={() => copyFileUrl(file.url)}
                                                className="p-2 bg-white text-gray-700 rounded-full hover:bg-gray-100"
                                                title="Copy URL"
                                            >
                                                <PiCopy size={16} />
                                            </button>
                                            <button
                                                onClick={() => deleteFile(file.id)}
                                                className="p-2 bg-white text-red-600 rounded-full hover:bg-red-50"
                                                title="Delete"
                                            >
                                                <PiTrash size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* File Info */}
                                    <div className="p-3">
                                        <h4 className="font-medium text-gray-900 text-sm truncate" title={file.name}>
                                            {file.name}
                                        </h4>
                                        <p className="text-xs text-gray-500 mt-1">{file.size}</p>
                                        <p className="text-xs text-gray-400">{file.uploadedAt}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {filteredMedia.map((file) => (
                                <div key={file.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                                    <div className="flex-shrink-0">
                                        {getFileIcon(file.type, 24)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-gray-900 truncate">{file.name}</h4>
                                        <p className="text-sm text-gray-500">
                                            {file.size} • Uploaded {file.uploadedAt} by {file.uploadedBy}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => selectMedia(file)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                                            title="Select"
                                        >
                                            <PiEye size={18} />
                                        </button>
                                        <button
                                            onClick={() => copyFileUrl(file.url)}
                                            className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                                            title="Copy URL"
                                        >
                                            <PiCopy size={18} />
                                        </button>
                                        <button
                                            onClick={() => deleteFile(file.id)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded"
                                            title="Delete"
                                        >
                                            <PiTrash size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t bg-gray-50">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                            {filteredMedia.length} file(s) • 
                            {allowedTypes.includes('image') && ' Images'} 
                            {allowedTypes.includes('video') && ' Videos'} 
                            {allowedTypes.includes('document') && ' Documents'}
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MediaManager;