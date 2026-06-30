"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PiPlusCircle, PiSpinnerGap, PiMagnifyingGlass, PiFunnel, PiWarningCircle } from 'react-icons/pi';
import AdminResearchPaperCard from '@/components/custom/superAdmin/card/AdminResearchPaperCard';
import kp1 from "@/public/homepage/kp/kp1.jpeg"
import { 
    useAdminGetAllResearchPapersQuery,
    useAdminUpdateResearchPaperMutation, 
    useAdminDeleteResearchPaperMutation, } from '@/app/lib/redux/features/research/researchApiSlice';

const SuperAdminResearchPage = () => {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'Published', 'Draft', 'Pending Review', 'Archived'
    const [categoryFilter, setCategoryFilter] = useState('all'); // Placeholder for category filter
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9; // Or get from API response if backend controls this

    // RTK Query hook for fetching research papers
    const {
        data: researchData, // Expected: { papers: [], totalPages, currentPage, totalPapers }
        isLoading: isLoadingPapers,
        isFetching: isFetchingPapers,
        isError: isFetchError,
        error: fetchError,
        refetch: refetchResearchPapers, // To manually refetch
    } = useAdminGetAllResearchPapersQuery({
        page: currentPage,
        limit: itemsPerPage,
        search: searchTerm,
        status: statusFilter,
        category: categoryFilter, // Add category to query if implemented in backend
    });

    // RTK Query mutations
    const [updateResearchPaper, { isLoading: isUpdatingStatus }] = useAdminUpdateResearchPaperMutation();
    const [deleteResearchPaper, { isLoading: isDeletingPaper }] = useAdminDeleteResearchPaperMutation();

    const papersToList = researchData?.papers || [];
    const totalPages = researchData?.totalPages || 1;

    const handleEdit = (paperId) => {
        router.push(`/superadmin/research/form/${paperId}`);
    };

    const handleToggleActive = async (paperId, currentIsActive, currentStatus) => {
        // Determine the new status based on current isActive state.
        // If currently active (Published), toggling makes it 'Archived' (or 'Draft' depending on your logic).
        // If currently inactive (Draft, Archived, Pending Review), toggling makes it 'Published'.
        let newStatus;
        if (currentIsActive) { // Paper is 'Published' and we want to deactivate
            newStatus = 'Archived'; // Or 'Draft' - decide your deactivation logic
        } else { // Paper is not 'Published' (Draft, Archived, Pending Review) and we want to activate
            newStatus = 'Published';
        }

        // The isActive field in the model is derived from status, so we just update status.
        try {
            await updateResearchPaper({ id: paperId, status: newStatus }).unwrap();
            toast.success(`Paper status updated to "${newStatus}".`);
            // RTK Query will automatically refetch the list due to tag invalidation
            // or you can call refetchResearchPapers() if needed.
        } catch (err) {
            toast.error(err.data?.message || err.error || "Failed to update paper status.");
            console.error("Error toggling paper status:", err);
        }
    };

    const handleDelete = async (paperId) => {
        if (window.confirm("Are you sure you want to delete this research paper? This action cannot be undone.")) {
            try {
                await deleteResearchPaper(paperId).unwrap();
                toast.success("Research paper deleted successfully.");
                // RTK Query will automatically refetch or remove from cache
            } catch (err) {
                toast.error(err.data?.message || err.error || "Failed to delete paper.");
                console.error("Error deleting paper:", err);
            }
        }
    };

    const handleView = (href) => {
        if (href) {
            window.open(href, '_blank');
        } else {
            toast.warn("No public link available for this paper.");
        }
    };

    const handleCreateNew = () => {
        router.push('/superadmin/research/form/create');
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1); // Reset to first page on new search
    };

    const handleStatusFilterChange = (e) => {
        setStatusFilter(e.target.value);
        setCurrentPage(1); // Reset to first page on new filter
    };
    
    // Pagination handler
    const paginate = (pageNumber) => {
        if (pageNumber > 0 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-4 border-b border-gray-300">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                    Manage Research Content
                </h1>
                <button
                    onClick={handleCreateNew}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00906D] text-white text-sm font-semibold transition-colors hover:bg-[#007a5c] focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2"
                >
                    <PiPlusCircle size={20} />
                    Create New Research
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                <div className="relative md:col-span-2">
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D]"
                    />
                    <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <div>
                    <select
                        value={statusFilter}
                        onChange={handleStatusFilterChange}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D] bg-white"
                    >
                        <option value="all">All Statuses</option>
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                        <option value="Pending Review">Pending Review</option>
                        <option value="Archived">Archived</option>
                    </select>
                </div>
            </div>

            {isFetchError && (
                <div className="p-4 my-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200 flex items-center gap-2">
                    <PiWarningCircle size={20} />
                    <span>Error fetching research papers: {fetchError?.data?.message || fetchError?.error || "Unknown error"}</span>
                    <button onClick={refetchResearchPapers} className="ml-auto px-3 py-1 text-xs bg-red-200 hover:bg-red-300 rounded">Retry</button>
                </div>
            )}

            {(isLoadingPapers || isFetchingPapers) && !isFetchError ? (
                <div className="flex justify-center items-center py-12">
                    <PiSpinnerGap className="w-10 h-10 text-[#00906D] animate-spin" />
                </div>
            ) : papersToList.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {papersToList.map((paper) => (
                            <AdminResearchPaperCard
                                key={paper._id || paper.id} // Use _id from MongoDB
                                paper={paper}
                                onEdit={() => handleEdit(paper._id || paper.id)} // Pass paper._id
                                onToggleActive={() => handleToggleActive(paper._id || paper.id, paper.isActive, paper.status)}
                                onDelete={() => handleDelete(paper._id || paper.id)}
                                onView={() => handleView(paper.href || `/research/${paper.slug}`)} // Construct public view link
                            />
                        ))}
                    </div>
                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center space-x-1 sm:space-x-2 mt-8">
                            <button
                                onClick={() => paginate(currentPage - 1)}
                                disabled={currentPage === 1 || isFetchingPapers}
                                className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Previous
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => paginate(page)}
                                    className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border
                                        ${currentPage === page
                                            ? 'bg-[#00906D] text-white border-[#00906D]'
                                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                             <button
                                onClick={() => paginate(currentPage + 1)}
                                disabled={currentPage === totalPages || isFetchingPapers}
                                className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            ) : (
                <div className="text-center py-12">
                    <p className="text-gray-500">No research papers found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default SuperAdminResearchPage;
