"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { PiSpinnerGap, PiMagnifyingGlass, PiFunnel, PiFiles, PiWarningCircle } from 'react-icons/pi';
import { toast } from 'react-toastify';
import AdminFormSubmissionCard from '@/components/custom/superAdmin/card/AdminFormSubmissionCard';
import { useAdminGetAllFormSubmissionsQuery, useAdminUpdateFormSubmissionStatusMutation } from '@/app/lib/redux/features/admin/adminFormApiSlice';

const statusOptionsForms = ['all', 'New', 'Viewed', 'Archived', 'Follow Up'];

// Function to format form names for display
const formatFormName = (formName) => {
    return formName
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

const SuperAdminFormsPage = () => {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [formFilter, setFormFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [formNameOptions, setFormNameOptions] = useState(['all']); // Dynamic form names
    const itemsPerPage = 9;

    // RTK Query hook for fetching form submissions
    const {
        data: submissionsData, // Expected: { submissions: [], totalPages, currentPage (from API), totalSubmissions, uniqueFormNames }
        isLoading: isLoadingSubmissions,
        isFetching: isFetchingSubmissions,
        isError: isFetchError,
        error: fetchError,
        refetch: refetchSubmissions,
    } = useAdminGetAllFormSubmissionsQuery({
        page: currentPage,
        limit: itemsPerPage,
        search: searchTerm,
        formName: formFilter === 'all' ? undefined : formFilter, // Don't send formName when 'all' is selected
        status: statusFilter === 'all' ? undefined : statusFilter, // Don't send status when 'all' is selected
    });

    // RTK Query mutation for updating submission status
    const [updateSubmissionStatus, { isLoading: isUpdatingStatus }] = useAdminUpdateFormSubmissionStatusMutation();

    const submissionsToList = submissionsData?.submissions || [];
    const totalApiPages = submissionsData?.totalPages || 1;

    // Update form name options when data is fetched
    useEffect(() => {
        if (submissionsData?.uniqueFormNames) {
            const formNames = ['all', ...submissionsData.uniqueFormNames];
            setFormNameOptions(formNames);
        }
    }, [submissionsData?.uniqueFormNames]);

    const handleViewDetails = (submissionId) => {
        router.push(`/superadmin/forms/view/${submissionId}`);
    };

    const handleArchive = async (submissionId) => {
        try {
            await updateSubmissionStatus({ id: submissionId, status: 'Archived' }).unwrap();
            toast.success(`Submission ${submissionId} archived successfully.`);
            // List will refetch due to tag invalidation
        } catch (err) {
            toast.error(err.data?.message || err.error || "Failed to archive submission.");
            console.error("Error archiving submission:", err);
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleFormFilterChange = (e) => {
        setFormFilter(e.target.value);
        setCurrentPage(1);
    };

    const handleStatusFilterChange = (e) => {
        setStatusFilter(e.target.value);
        setCurrentPage(1);
    };

    const paginate = (pageNumber) => {
        if (pageNumber > 0 && pageNumber <= totalApiPages && pageNumber !== currentPage) {
            setCurrentPage(pageNumber);
        }
    };

    // Advanced pagination logic
    const getPaginationRange = () => {
        const delta = 2; // Number of pages to show on each side of current page
        const range = [];
        const rangeWithDots = [];
        let l;

        // Always show first page
        range.push(1);

        // Calculate range around current page
        for (let i = currentPage - delta; i <= currentPage + delta; i++) {
            if (i > 1 && i < totalApiPages) {
                range.push(i);
            }
        }

        // Always show last page
        if (totalApiPages > 1) {
            range.push(totalApiPages);
        }

        // Add dots where needed
        range.forEach((i) => {
            if (l) {
                if (i - l === 2) {
                    rangeWithDots.push(l + 1);
                } else if (i - l !== 1) {
                    rangeWithDots.push('...');
                }
            }
            rangeWithDots.push(i);
            l = i;
        });

        return rangeWithDots;
    };

    const [jumpToPage, setJumpToPage] = useState('');
    const [showJumpInput, setShowJumpInput] = useState(false);

    const handleJumpToPage = (e) => {
        e.preventDefault();
        const pageNum = parseInt(jumpToPage);
        if (!isNaN(pageNum) && pageNum > 0 && pageNum <= totalApiPages) {
            setCurrentPage(pageNum);
            setJumpToPage('');
            setShowJumpInput(false);
        } else {
            toast.error(`Please enter a valid page number between 1 and ${totalApiPages}`);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-4 border-b border-gray-300">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <PiFiles size={32} className="text-[#00906D]" /> Form Submissions
                </h1>
                {/* Add "Create New Form" or other actions if applicable */}
            </div>

            {/* Filters and Search */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search by name, email, form, course..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D]"
                    />
                    <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <div>
                    <select
                        value={formFilter}
                        onChange={handleFormFilterChange}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D] bg-white"
                    >
                        {formNameOptions.map(form => (
                            <option key={form} value={form}>
                                {form === 'all' ? 'All Forms' : formatFormName(form)}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <select
                        value={statusFilter}
                        onChange={handleStatusFilterChange}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D] bg-white"
                    >
                        {statusOptionsForms.map(status => <option key={status} value={status}>{status === 'all' ? 'All Statuses' : status}</option>)}
                    </select>
                </div>
            </div>

            {isFetchError && (
                 <div className="p-4 my-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200 flex items-center gap-2">
                    <PiWarningCircle size={20} />
                    <span>Error fetching submissions: {fetchError?.data?.message || fetchError?.error || "Unknown error"}</span>
                    <button onClick={refetchSubmissions} className="ml-auto px-3 py-1 text-xs bg-red-200 hover:bg-red-300 rounded">Retry</button>
                </div>
            )}

            {(isLoadingSubmissions || isFetchingSubmissions) && !submissionsToList.length && !isFetchError ? (
                <div className="flex justify-center items-center py-12">
                    <PiSpinnerGap className="w-10 h-10 text-[#00906D] animate-spin" />
                </div>
            ) : submissionsToList.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {submissionsToList.map((submission) => (
                            <AdminFormSubmissionCard
                                key={submission.id || submission._id}
                                submission={submission}
                                onViewDetails={() => handleViewDetails(submission.id || submission._id)}
                                onArchive={() => handleArchive(submission.id || submission._id)}
                            />
                        ))}
                    </div>
                    {/* Advanced Pagination Controls */}
                    {totalApiPages > 1 && (
                        <div className="flex flex-col items-center space-y-4 mt-8">
                            <div className="flex items-center justify-center flex-wrap gap-2">
                                {/* First Page Button */}
                                <button
                                    onClick={() => paginate(1)}
                                    disabled={currentPage === 1 || isFetchingSubmissions}
                                    className="px-3 py-2 rounded-lg text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                                    title="First page"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                                    </svg>
                                </button>

                                {/* Previous Button */}
                                <button
                                    onClick={() => paginate(currentPage - 1)}
                                    disabled={currentPage === 1 || isFetchingSubmissions}
                                    className="px-4 py-2 rounded-lg text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                                >
                                    Previous
                                </button>

                                {/* Page Numbers with Ellipsis */}
                                <div className="flex items-center gap-1">
                                    {getPaginationRange().map((page, index) => (
                                        page === '...' ? (
                                            <span key={`dots-${index}`} className="px-3 py-2 text-gray-400">⋯</span>
                                        ) : (
                                            <button
                                                key={page}
                                                onClick={() => paginate(page)}
                                                disabled={isFetchingSubmissions}
                                                className={`min-w-[40px] px-3 py-2 rounded-lg text-sm font-medium border transition-all duration-200
                                                    ${currentPage === page
                                                        ? 'bg-gradient-to-r from-[#00906D] to-[#00a57e] text-white border-[#00906D] shadow-md transform scale-105'
                                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-[#00906D] hover:text-[#00906D]'
                                                    } disabled:opacity-50`}
                                            >
                                                {page}
                                            </button>
                                        )
                                    ))}
                                </div>

                                {/* Next Button */}
                                <button
                                    onClick={() => paginate(currentPage + 1)}
                                    disabled={currentPage === totalApiPages || isFetchingSubmissions}
                                    className="px-4 py-2 rounded-lg text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                                >
                                    Next
                                </button>

                                {/* Last Page Button */}
                                <button
                                    onClick={() => paginate(totalApiPages)}
                                    disabled={currentPage === totalApiPages || isFetchingSubmissions}
                                    className="px-3 py-2 rounded-lg text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                                    title="Last page"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                            {/* Page Info and Jump to Page */}
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <div className="text-sm text-gray-600">
                                    Page <span className="font-semibold text-[#00906D]">{currentPage}</span> of <span className="font-semibold">{totalApiPages}</span>
                                    {submissionsData?.totalSubmissions && (
                                        <span className="ml-2">
                                            ({submissionsData.totalSubmissions} total submissions)
                                        </span>
                                    )}
                                </div>
                                
                                {/* Jump to Page Feature */}
                                {showJumpInput ? (
                                    <form onSubmit={handleJumpToPage} className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            value={jumpToPage}
                                            onChange={(e) => setJumpToPage(e.target.value)}
                                            min="1"
                                            max={totalApiPages}
                                            placeholder="Page #"
                                            className="w-20 px-2 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D]"
                                            autoFocus
                                        />
                                        <button
                                            type="submit"
                                            className="px-3 py-1 text-sm bg-[#00906D] text-white rounded-md hover:bg-[#00a57e] transition-colors"
                                        >
                                            Go
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {setShowJumpInput(false); setJumpToPage('');}}
                                            className="px-3 py-1 text-sm bg-gray-200 text-gray-600 rounded-md hover:bg-gray-300 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </form>
                                ) : (
                                    <button
                                        onClick={() => setShowJumpInput(true)}
                                        className="px-3 py-1 text-sm text-[#00906D] font-medium hover:underline"
                                    >
                                        Jump to page →
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </>
            ) : (
                 !isFetchingSubmissions && <div className="text-center py-12"><p className="text-gray-500">No form submissions found matching your criteria.</p></div>
            )}
        </div>
    );
};

export default SuperAdminFormsPage;
