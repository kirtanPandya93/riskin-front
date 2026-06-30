"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { PiArrowLeft, PiUser, PiEnvelope, PiCalendarDots, PiFileText, PiHash, PiPaperclip, PiSpinnerGap, PiFiles, PiMagnifyingGlass, PiWarningCircle, PiChatCircleText, PiTag } from 'react-icons/pi';
import { toast } from 'react-toastify';
import { useAdminGetAllFormSubmissionsQuery, useAdminGetSingleFormSubmissionQuery, useAdminUpdateFormSubmissionStatusMutation } from '@/app/lib/redux/features/admin/adminFormApiSlice';
import { FaArchive } from 'react-icons/fa';

const statusOptionsForms = ['New', 'Viewed', 'Follow Up', 'Resolved', 'Archived'];

const SubmissionViewPage = () => {
    const router = useRouter();
    const params = useParams();
    const submissionId = params.submissionId;

    // RTK Query hook for fetching submission details
    const {
        data: submission, // This will be the submission object
        isLoading: isLoadingSubmission,
        isFetching: isFetchingSubmission,
        isError: isFetchError,
        error: fetchError,
        refetch: refetchSubmission,
    } = useAdminGetSingleFormSubmissionQuery(submissionId, {
        skip: !submissionId, // Skip if submissionId is not available
    });

    // RTK Query mutation for updating status
    const [updateSubmissionStatus, { isLoading: isUpdatingStatus }] = useAdminUpdateFormSubmissionStatusMutation();

    const [currentStatus, setCurrentStatus] = useState('');

    useEffect(() => {
        if (submission) {
            setCurrentStatus(submission.status);
        }
    }, [submission]);

    const handleStatusChange = async (newStatus) => {
        if (!submission || newStatus === currentStatus || isUpdatingStatus) return;

        try {
            await updateSubmissionStatus({ id: submission._id || submission.id, status: newStatus }).unwrap();
            toast.success(`Status updated to "${newStatus}".`);
            setCurrentStatus(newStatus); // Update local state to reflect change immediately
            // The query will also refetch due to tag invalidation if set up correctly
        } catch (err) {
            toast.error(err.data?.message || err.error || "Failed to update status.");
            console.error("Error updating submission status:", err);
        }
    };

    const handleArchive = () => {
        if (submission && currentStatus !== 'Archived') {
            handleStatusChange('Archived');
        }
    };

    const renderFieldValue = (value) => {
        if (typeof value === 'object' && value !== null && value.name && value.url) { // Simple check for file-like object
            return <a href={value.url || '#'} target="_blank" rel="noopener noreferrer" className="text-[#00906D] hover:underline flex items-center gap-1.5"><PiPaperclip size={16}/> {value.name}</a>;
        }
        if (Array.isArray(value)) {
            return value.join(', ');
        }
        if (typeof value === 'boolean') {
            return value ? 'Yes' : 'No';
        }
        return String(value);
    };

    if (isLoadingSubmission || (isFetchingSubmission && !submission)) {
        return (
            <div className="flex justify-center items-center min-h-[calc(100vh-150px)]">
                <PiSpinnerGap className="w-10 h-10 text-[#00906D] animate-spin" />
                <span className="ml-3 text-gray-600">Loading submission details...</span>
            </div>
        );
    }

    if (isFetchError || !submission) {
         const message = fetchError?.status === 404
            ? "The form submission you're looking for could not be found."
            : `Error loading submission: ${fetchError?.data?.message || fetchError?.error || "Please try again."}`;
        return (
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)] p-6 text-center">
                <PiWarningCircle size={48} className="text-red-500 mb-4" />
                <h2 className="text-2xl font-semibold text-gray-700 mb-3">Access Error</h2>
                <p className="text-gray-600 mb-6">{message}</p>
                {fetchError?.status !== 404 && (
                    <button
                        onClick={() => refetchSubmission && refetchSubmission()}
                        className="px-5 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 text-sm font-medium mb-4"
                    >
                        Try Reloading
                    </button>
                )}
                <Link href="/superadmin/forms" legacyBehavior>
                    <a className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#007a5c]">
                        <PiArrowLeft /> Back to Submissions List
                    </a>
                </Link>
            </div>
        );
    }


    return (
        <div className="space-y-6 p-4 md:p-6 bg-white rounded-xl shadow-xl border border-gray-200/80 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-300">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <PiFileText size={30} className="text-[#00906D]" /> Form Submission
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5"><PiHash size={16}/> ID: {submission._id || submission.id}</p>
                </div>
                <Link href="/superadmin/forms" legacyBehavior>
                    <a className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors whitespace-nowrap">
                        <PiArrowLeft size={18} />
                        Back to Submissions
                    </a>
                </Link>
            </div>

            {/* Submission Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 text-sm p-4 bg-gray-50/80 rounded-lg border border-gray-200/60">
                <div>
                    <label className="block font-semibold text-gray-500 mb-0.5 flex items-center gap-1.5"><PiTag size={16}/> Form Name</label>
                    <p className="text-gray-800">{submission.formName || submission.formId}</p>
                </div>
                {submission.courseName && ( // Assuming courseName might be on the submission doc
                    <div>
                        <label className="block font-semibold text-gray-500 mb-0.5">Related Course</label>
                        <p className="text-gray-800">{submission.courseName}</p>
                    </div>
                )}
                <div>
                    <label className="block font-semibold text-gray-500 mb-0.5 flex items-center gap-1.5"><PiCalendarDots size={16}/> Submitted At</label>
                    <p className="text-gray-800">{new Date(submission.submittedAt).toLocaleString()}</p>
                </div>
                {/* Assuming userName and userEmail might be populated from userId or stored directly */}
                {submission.userId?.name || submission.userName ? (
                    <div>
                        <label className="block font-semibold text-gray-500 mb-0.5 flex items-center gap-1.5"><PiUser size={16}/> Submitted By</label>
                        <p className="text-gray-800">{submission.userId?.name || submission.userName}</p>
                    </div>
                ) : null}
                {submission.userId?.email || submission.userEmail ? (
                    <div>
                        <label className="block font-semibold text-gray-500 mb-0.5 flex items-center gap-1.5"><PiEnvelope size={16}/> Submitter Email</label>
                        <p className="text-gray-800">{submission.userId?.email || submission.userEmail}</p>
                    </div>
                ) : null}
                 <div>
                    <label className="block font-semibold text-gray-500 mb-1">Update Status</label>
                     <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        disabled={isUpdatingStatus}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-1 focus:ring-[#00906D] focus:border-[#00906D] bg-white shadow-sm disabled:bg-gray-100"
                    >
                        {statusOptionsForms.map(status => <option key={status} value={status}>{status}</option>)}
                    </select>
                </div>
            </div>

            {/* Submitted Data Section */}
            <div className="mt-6">
                <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2"><PiChatCircleText size={24}/> Submitted Data</h2>
                {submission.submittedData && submission.submittedData.length > 0 ? (
                    <div className="space-y-4 border border-gray-200/80 rounded-lg p-4 md:p-6 bg-gray-50/50">
                        {submission.submittedData.map((field, index) => (
                            <div key={index} className="pb-3 border-b border-gray-200 last:border-b-0">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{field.fieldLabel || field.fieldName}</p>
                                <div className="text-sm text-gray-800 mt-1 whitespace-pre-wrap break-words leading-relaxed">
                                    {renderFieldValue(field.fieldValue)}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">No specific field data submitted or available.</p>
                )}
            </div>

            <div className="flex justify-end items-center gap-4 pt-6 border-t border-gray-300 mt-8">
                {currentStatus !== 'Archived' && (
                    <button
                        onClick={handleArchive}
                        disabled={isUpdatingStatus}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-orange-400 text-orange-700 text-sm font-medium hover:bg-orange-50 transition-colors disabled:opacity-60"
                    >
                        <FaArchive size={18} />
                        Archive Submission
                    </button>
                )}
                {/* Add other actions like "Reply to User" if needed */}
            </div>
        </div>
    );
};

export default SubmissionViewPage;