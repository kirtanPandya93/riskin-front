// app/superadmin/users/profile/[userId]/page.js - Updated with permissions
"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { 
    PiFloppyDisk, PiXCircle, PiSpinnerGap, PiUser, PiEnvelope, 
    PiCalendar, PiSignIn, PiShieldCheck, PiToggleLeft, PiToggleRight, 
    PiCalendarDots, PiArrowLeft, PiWarningCircle, PiKey
} from 'react-icons/pi';
import { toast } from 'react-toastify';
import Image from 'next/image';
import InitialsAvatar from '@/components/custom/base/avatar/InitialsAvatar';
import FormField from '@/components/custom/base/fields/formField';
import Link from 'next/link';
import { useAdminGetUserByIdQuery, useAdminUpdateUserMutation } from '@/app/lib/redux/features/admin/adminUserApiSlice';
import PermissionManagementModal from '@/components/custom/superAdmin/modals/PermissionManagementModal';
import { usePermissions } from '@/hooks/usePermissions';

const roleOptionsForSelect = [
    { value: 'student', label: 'Student' },
    { value: 'instructor', label: 'Instructor' },
    { value: 'superadmin', label: 'Superadmin' },
];

const UserFormPage = () => {
    const router = useRouter();
    const params = useParams();
    const userIdFromParam = params.userId;
    const { hasPermission } = usePermissions();
    
    const [showPermissionModal, setShowPermissionModal] = useState(false);

    const isEditMode = userIdFromParam && userIdFromParam !== 'create';
    const currentUserId = isEditMode ? userIdFromParam : null;

    // RTK Query hook for fetching user data in edit mode
    const {
        data: userDataToEdit,
        isLoading: isFetchingData,
        isFetching: isRefetchingData,
        isError: isFetchError,
        error: fetchError,
        refetch: refetchUserData,
    } = useAdminGetUserByIdQuery(currentUserId, {
        skip: !isEditMode,
    });

    // RTK Query mutations
    const [updateUser, { isLoading: isUpdatingUser }] = useAdminUpdateUserMutation();

    const methods = useForm({
        mode: 'onChange',
        defaultValues: {
            role: null,
            isActive: true,
        }
    });

    const { handleSubmit, reset, control, watch, formState: { errors } } = methods;
    const currentIsActiveValue = watch('isActive');

    // Effect to populate form when data is fetched for edit mode
    useEffect(() => {
        if (isEditMode && userDataToEdit) {
            reset({
                role: roleOptionsForSelect.find(opt => opt.value === userDataToEdit.role) || null,
                isActive: userDataToEdit.isActive,
            });
        } else if (!isEditMode) {
            reset({
                name: '', email: '', role: null, isActive: true, bio: ''
            });
        }
    }, [isEditMode, userDataToEdit, reset]);

    const onSubmit = async (formData) => {
        const payload = {
            role: formData.role?.value,
            isActive: formData.isActive,
        };


        try {
            if (isEditMode && currentUserId) {
                await updateUser({ id: currentUserId, ...payload }).unwrap();
                toast.success(`User "${userDataToEdit?.name}" updated successfully!`, { position: "top-center" });
            } else if (!isEditMode) {
                toast.info("Create user functionality not yet fully implemented with API.", { position: "top-center" });
                return;
            }
            router.push('/superadmin/users');
        } catch (err) {
            const errorMsg = err.data?.message || err.error || (isEditMode ? "Failed to update user." : "Failed to create user.");
            toast.error(errorMsg, { position: "top-center" });
            console.error("Error submitting user form:", err);
        }
    };

    const handlePermissionsSave = () => {
        // Refresh user data to show updated permissions
        if (refetchUserData) {
            refetchUserData();
        }
    };

    const isProcessing = isUpdatingUser;

    if (isFetchingData && isEditMode) {
        return (
            <div className="flex justify-center items-center min-h-[calc(100vh-150px)]">
                <PiSpinnerGap className="w-10 h-10 text-[#00906D] animate-spin" />
                <span className="ml-3 text-gray-600">Loading user data...</span>
            </div>
        );
    }

    if (isFetchError && isEditMode) {
        return (
            <div className="p-6 my-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200 flex flex-col items-center gap-3">
                <PiWarningCircle size={32} />
                <span>Error fetching user: {fetchError?.data?.message || fetchError?.error || "Unknown error"}</span>
                <button onClick={() => refetchUserData && refetchUserData()} className="mt-2 px-4 py-1.5 text-xs bg-red-200 hover:bg-red-300 rounded-md">Retry</button>
                <Link href="/superadmin/users" legacyBehavior>
                    <a className="mt-2 text-xs text-blue-600 hover:underline">Back to list</a>
                </Link>
            </div>
        );
    }
    
    if (isEditMode && !userDataToEdit && !isFetchingData) {
         return (
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)] p-4 text-center">
                <PiWarningCircle size={48} className="text-orange-500 mb-4" />
                <h2 className="text-2xl font-semibold text-gray-700 mb-3">User Not Found</h2>
                <p className="text-gray-600 mb-6">The user details could not be loaded. They may have been removed or the ID is incorrect.</p>
                <Link href="/superadmin/users" legacyBehavior>
                    <a className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#007a5c]">
                        <PiArrowLeft /> Back to Users List
                    </a>
                </Link>
            </div>
        );
    }

    const displayUser = isEditMode ? userDataToEdit : { name: "New User", email: "To be entered", joinedDate: null, lastLogin: null, bio: null, avatarUrl: null };

    return (
        <>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-4 md:p-6 bg-white rounded-xl shadow-xl border border-gray-200/80 max-w-4xl mx-auto">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-300">
                        <div className="flex items-center gap-4">
                            {displayUser?.avatarUrl ? (
                                <Image src={displayUser.avatarUrl} alt={displayUser.name || 'User'} width={64} height={64} className="rounded-full object-cover border-2 border-gray-300" />
                            ) : (
                                <InitialsAvatar name={displayUser?.name || 'U'} size="xl" />
                            )}
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                                    {isEditMode ? displayUser?.name : 'Create New User'}
                                </h1>
                                {isEditMode && <p className="text-sm text-gray-500 flex items-center gap-1.5"><PiEnvelope size={16}/> {displayUser?.email}</p>}
                            </div>
                        </div>
                        <Link href="/superadmin/users" legacyBehavior>
                            <a className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors whitespace-nowrap">
                                <PiXCircle size={18} />
                                Cancel
                            </a>
                        </Link>
                    </div>

                    {isEditMode && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                            <div>
                                <label className="block font-semibold text-gray-500 mb-0.5 flex items-center gap-1.5"><PiCalendarDots size={16}/> Joined Date</label>
                                <p className="text-gray-700 p-2 bg-gray-50/80 rounded-md border border-gray-200/60">{displayUser?.joinedDate ? new Date(displayUser.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}</p>
                            </div>
                            <div>
                                <label className="block font-semibold text-gray-500 mb-0.5 flex items-center gap-1.5"><PiSignIn size={16}/> Last Login</label>
                                <p className="text-gray-700 p-2 bg-gray-50/80 rounded-md border border-gray-200/60">{displayUser?.lastLogin || 'N/A'}</p>
                            </div>
                        </div>
                    )}
                    {isEditMode && displayUser?.bio && (
                        <div className="text-sm">
                            <label className="block font-semibold text-gray-500 mb-0.5">Bio</label>
                            <p className="text-gray-700 p-3 bg-gray-50/80 rounded-md border border-gray-200/60 whitespace-pre-line text-xs leading-relaxed">{displayUser.bio}</p>
                        </div>
                    )}

                    <div className="pt-6 border-t border-gray-300">
                        <h2 className="text-xl font-semibold text-gray-700 mb-5">
                            {isEditMode ? 'Manage User Access' : 'User Details & Access'}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                            {!isEditMode && (
                                <>
                                    <FormField name="name" label="Full Name" type="text" placeholder="Enter user's full name" rules={{ required: 'Name is required.'}} labelClassName="font-semibold text-gray-700" />
                                    <FormField name="email" label="Email Address" type="email" placeholder="Enter user's email" rules={{ required: 'Email is required.', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address.'}}} labelClassName="font-semibold text-gray-700" />
                                    <FormField name="password" label="Password" type="password" placeholder="Enter initial password" rules={isEditMode ? {} : { required: 'Password is required.', minLength: { value: 6, message: 'Password must be at least 6 characters.'}}} labelClassName="font-semibold text-gray-700" subLabel={isEditMode ? "Leave blank to keep current password" : "Min. 6 characters"} />
                                </>
                            )}
                            <FormField
                                name="role"
                                label="User Role"
                                type="select"
                                options={roleOptionsForSelect}
                                control={control}
                                rules={{ required: 'Role is required.' }}
                                labelClassName="font-semibold text-gray-700"
                                placeholder="Select role..."
                                icon={<PiShieldCheck />}
                            />
                            <FormField
                                name="isActive"
                                label="Account Status"
                                type="switch"
                                subLabel={currentIsActiveValue ? "User account is Active" : "User account is Suspended"}
                                labelClassName="font-semibold text-gray-700"
                            />
                        </div>

                        {/* Permission Management Button - Only show in edit mode and if user has permission */}
                        fg
                        {isEditMode && hasPermission('manage_permissions') && (
                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <button
                                    type="button"
                                    onClick={() => setShowPermissionModal(true)}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-purple-600 text-white text-sm font-semibold transition-colors hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2"
                                >
                                    <PiKey size={18} />
                                    Manage Permissions
                                </button>
                                <p className="text-xs text-gray-500 mt-2">
                                    Control what modules and features this user can access
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end items-center gap-4 pt-8 border-t border-gray-300">
                        <Link href="/superadmin/users" legacyBehavior>
                            <a className="px-5 py-2.5 rounded-lg border border-gray-400 text-gray-700 text-sm font-medium hover:bg-gray-100 transition-colors">
                                Cancel
                            </a>
                        </Link>
                        <button
                            type="submit"
                            disabled={isProcessing || (isFetchingData && isEditMode)}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#00906D] text-white text-sm font-semibold transition-colors hover:bg-[#007a5c] focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
                        >
                            {isProcessing ? (
                                <PiSpinnerGap className="animate-spin h-5 w-5" />
                            ) : (
                                <PiFloppyDisk size={18} />
                            )}
                            <span>{isEditMode ? 'Save Changes' : 'Create User'}</span>
                        </button>
                    </div>
                </form>
            </FormProvider>

            {/* Permission Management Modal */}
            {showPermissionModal && currentUserId && (
                <PermissionManagementModal
                    userId={currentUserId}
                    userName={displayUser?.name || 'User'}
                    onClose={() => setShowPermissionModal(false)}
                    onSave={handlePermissionsSave}
                />
            )}
        </>
    );
};

export default UserFormPage;