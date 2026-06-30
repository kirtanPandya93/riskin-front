"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { PiSpinnerGap, PiMagnifyingGlass, PiFunnel, PiUsers, PiWarningCircle } from 'react-icons/pi';
import { toast } from 'react-toastify';
import AdminUserCard from '@/components/custom/superAdmin/card/AdminUserCard';
import { useAdminGetAllUsersQuery, useAdminUpdateUserMutation } from '@/app/lib/redux/features/admin/adminUserApiSlice';


const roleOptions = ['all', 'student', 'instructor', 'superadmin'];
const statusOptions = ['all', 'active', 'suspended'];

const SuperAdminUsersPage = () => {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    // RTK Query hook for fetching users
    const {
        data: usersData, // Expected: { users: [], totalPages, currentPage (from API), totalUsers }
        isLoading: isLoadingUsers,
        isFetching: isFetchingUsers,
        isError: isFetchError,
        error: fetchError,
        refetch: refetchUsers,
    } = useAdminGetAllUsersQuery({
        page: currentPage,
        limit: itemsPerPage,
        search: searchTerm,
        role: roleFilter,
        status: statusFilter,
    });

    // RTK Query mutation for updating user
    const [updateUser, { isLoading: isUpdatingUser }] = useAdminUpdateUserMutation();

    const usersToList = usersData?.users || [];
    const totalApiPages = usersData?.totalPages || 1;

    const handleEditRole = (userId) => {
        // Navigate to the user edit page (UserFormPage)
        router.push(`/superadmin/users/profile/${userId}`);
    };

    const handleToggleActive = async (userId, currentIsActive) => {
        const newActiveState = !currentIsActive;
        try {
            // The backend for updateUserByAdmin expects { role, isActive }
            // If only toggling active, we might need to send current role or have backend handle partial updates.
            // For now, assuming the backend can handle just { isActive: newActiveState }
            // Or, fetch user details first to get current role if backend needs it.
            // A better approach for this specific action might be a dedicated endpoint like /users/:userId/status
            const userToUpdate = usersToList.find(u => u.id === userId || u._id === userId);
            if (!userToUpdate) {
                toast.error("User not found for status update.");
                return;
            }

            await updateUser({ id: userId, isActive: newActiveState, role: userToUpdate.role }).unwrap();
            toast.success(`User status updated to ${newActiveState ? 'Active' : 'Suspended'}.`);
            // List will refetch due to tag invalidation from adminUpdateUserMutation
        } catch (err) {
            toast.error(err.data?.message || err.error || "Failed to update user status.");
            console.error("Error toggling user status:", err);
        }
    };

    const handleViewProfile = (userId) => {
        // This also navigates to the same form page, which acts as a view/edit page
        router.push(`/superadmin/users/profile/${userId}`);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleRoleFilterChange = (e) => {
        setRoleFilter(e.target.value);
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

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-4 border-b border-gray-300">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <PiUsers size={32} className="text-[#00906D]" /> User Management
                </h1>
                {/* Add "Create User" button if needed, linking to /superadmin/users/form/create */}
                 <button
                    onClick={() => router.push('/superadmin/users/profile/create')} // Assuming 'create' is the identifier for new user form
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00906D] text-white text-sm font-semibold transition-colors hover:bg-[#007a5c] focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2"
                >
                    <PiUsers size={20}/> {/* Or PiPlusCircle */}
                    Add New User
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                <div className="relative md:col-span-1">
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D]"
                    />
                    <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <div>
                    <select
                        value={roleFilter}
                        onChange={handleRoleFilterChange}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D] bg-white"
                    >
                        {roleOptions.map(role => <option key={role} value={role}>{role.charAt(0).toUpperCase() + role.slice(1)}</option>)}
                    </select>
                </div>
                <div>
                    <select
                        value={statusFilter}
                        onChange={handleStatusFilterChange}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D] bg-white"
                    >
                        {statusOptions.map(status => <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>)}
                    </select>
                </div>
            </div>

            {isFetchError && (
                <div className="p-4 my-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200 flex items-center gap-2">
                    <PiWarningCircle size={20} />
                    <span>Error fetching users: {fetchError?.data?.message || fetchError?.error || "Unknown error"}</span>
                    <button onClick={refetchUsers} className="ml-auto px-3 py-1 text-xs bg-red-200 hover:bg-red-300 rounded">Retry</button>
                </div>
            )}

            {(isLoadingUsers || isFetchingUsers) && !usersToList.length && !isFetchError ? (
                <div className="flex justify-center items-center py-12">
                    <PiSpinnerGap className="w-10 h-10 text-[#00906D] animate-spin" />
                </div>
            ) : usersToList.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {usersToList.map((user) => (
                            <AdminUserCard
                                key={user.id || user._id}
                                user={user}
                                onEditRole={() => handleEditRole(user.id || user._id)}
                                onToggleActive={() => handleToggleActive(user.id || user._id, user.isActive)}
                                onViewProfile={() => handleViewProfile(user.id || user._id)}
                            />
                        ))}
                    </div>
                    {/* Pagination Controls */}
                    {totalApiPages > 1 && (
                        <div className="flex justify-center items-center space-x-1 sm:space-x-2 mt-8">
                             <button
                                onClick={() => paginate(currentPage - 1)}
                                disabled={currentPage === 1 || isFetchingUsers}
                                className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Previous
                            </button>
                            {/* Consider a more advanced pagination if totalPages is very large */}
                            {Array.from({ length: totalApiPages }, (_, i) => i + 1).map(page => (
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
                                disabled={currentPage === totalApiPages || isFetchingUsers}
                                className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border bg-white text-gray-600 border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            ) : (
                 !isFetchingUsers && <div className="text-center py-12"><p className="text-gray-500">No users found matching your criteria.</p></div>
            )}
        </div>
    );
};

export default SuperAdminUsersPage;
