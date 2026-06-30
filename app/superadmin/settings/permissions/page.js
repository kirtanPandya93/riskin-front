// app/superadmin/settings/permissions/page.js
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
    PiShieldCheck, PiSpinnerGap, PiCheckCircle, 
    PiWarningCircle, PiArrowRight, PiDatabase 
} from 'react-icons/pi';
import { toast } from 'react-toastify';
import { 
    useInitializePermissionsMutation,
    useGetAllPermissionsQuery,
    useGetAllRolesQuery 
} from '@/app/lib/redux/features/admin/adminPermissionApiSlice';

const PermissionInitializationPage = () => {
    const router = useRouter();
    const [hasInitialized, setHasInitialized] = useState(false);
    
    // Check if permissions already exist
    const { data: existingPermissions, isLoading: checkingPermissions } = useGetAllPermissionsQuery();
    const { data: existingRoles, isLoading: checkingRoles } = useGetAllRolesQuery();
    
    const [initializePermissions, { isLoading: isInitializing }] = useInitializePermissionsMutation();
    
    const handleInitialize = async () => {
        try {
            await initializePermissions().unwrap();
            setHasInitialized(true);
            toast.success('Permission system initialized successfully!');
            
            // Redirect to users page after 2 seconds
            setTimeout(() => {
                router.push('/superadmin/users');
            }, 2000);
        } catch (error) {
            toast.error(error.data?.message || 'Failed to initialize permissions');
        }
    };
    
    const isSystemReady = existingPermissions?.length > 0 && existingRoles?.length > 0;
    const isChecking = checkingPermissions || checkingRoles;
    
    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#00906D]/10 rounded-full mb-4">
                        <PiShieldCheck size={32} className="text-[#00906D]" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        Permission System Setup
                    </h1>
                    <p className="text-gray-600">
                        Initialize the Role-Based Access Control (RBAC) system
                    </p>
                </div>
                
                {isChecking ? (
                    <div className="text-center py-12">
                        <PiSpinnerGap className="w-12 h-12 text-[#00906D] animate-spin mx-auto mb-4" />
                        <p className="text-gray-600">Checking system status...</p>
                    </div>
                ) : (
                    <>
                        {isSystemReady ? (
                            <div className="text-center py-8">
                                <PiCheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                    System Already Initialized
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    The permission system is already set up with {existingPermissions.length} permissions 
                                    and {existingRoles.length} roles.
                                </p>
                                <button
                                    onClick={() => router.push('/superadmin/users')}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] transition-colors"
                                >
                                    Go to User Management
                                    <PiArrowRight size={18} />
                                </button>
                            </div>
                        ) : hasInitialized ? (
                            <div className="text-center py-8">
                                <PiCheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                    Initialization Complete!
                                </h2>
                                <p className="text-gray-600">
                                    The permission system has been successfully initialized.
                                    Redirecting to user management...
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
                                    <div className="flex items-start gap-3">
                                        <PiWarningCircle className="text-yellow-600 mt-0.5" size={20} />
                                        <div>
                                            <h3 className="font-semibold text-yellow-800 mb-1">
                                                First Time Setup Required
                                            </h3>
                                            <p className="text-yellow-700 text-sm">
                                                This will create default permissions and roles for your system. 
                                                This operation should only be performed once.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="space-y-4 mb-8">
                                    <h3 className="font-semibold text-gray-800">This will create:</h3>
                                    <ul className="space-y-2 text-sm text-gray-600">
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#00906D] mt-1">•</span>
                                            <span>Default permissions for all modules (Dashboard, Users, Content, etc.)</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#00906D] mt-1">•</span>
                                            <span>System roles (Superadmin, Student, Instructor)</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#00906D] mt-1">•</span>
                                            <span>Custom role templates (Research Intern, Content Editor, etc.)</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="text-center">
                                    <button
                                        onClick={handleInitialize}
                                        disabled={isInitializing}
                                        className="inline-flex items-center gap-2 px-8 py-3 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isInitializing ? (
                                            <>
                                                <PiSpinnerGap className="animate-spin h-5 w-5" />
                                                Initializing...
                                            </>
                                        ) : (
                                            <>
                                                <PiDatabase size={20} />
                                                Initialize Permission System
                                            </>
                                        )}
                                    </button>
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default PermissionInitializationPage;