// components/custom/superAdmin/SuperAdminProtectedRoute.js
"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { PiSpinnerGap, PiWarningCircle } from 'react-icons/pi';
import { usePermissions } from '@/hooks/usePermissions';

const SuperAdminProtectedRoute = ({ children }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [isVerified, setIsVerified] = useState(false);
    const { canAccessRoute, isLoading: permissionsLoading } = usePermissions();

    useEffect(() => {
        // Check for the superAdminToken in localStorage
        const token = typeof window !== 'undefined' ? localStorage.getItem('superAdminToken') : null;

        if (!token) {
            // If no token, redirect to superadmin login page
            // Allow access to the login page itself to avoid redirect loop
            if (pathname !== '/superadmin/login') {
                router.replace('/superadmin/login');
            } else {
                setIsVerified(true); // Allow login page to render
            }
        } else {
            // If token exists, user is considered "authenticated"
            setIsVerified(true);
        }
    }, [router, pathname]);

    // Show loading while checking authentication or permissions
    if (!isVerified && pathname !== '/superadmin/login') {
        return (
            <div className="flex flex-col justify-center items-center min-h-screen text-center p-4 bg-gray-100">
                <PiSpinnerGap className="w-12 h-12 text-[#00906D] animate-spin mb-4" />
                <p className="text-lg font-medium text-gray-700">Verifying access...</p>
            </div>
        );
    }

    // Check permissions after authentication is verified
    if (isVerified && pathname !== '/superadmin/login') {
        // Show loading while permissions are being fetched
        if (permissionsLoading) {
            return (
                <div className="flex flex-col justify-center items-center min-h-screen text-center p-4 bg-gray-100">
                    <PiSpinnerGap className="w-12 h-12 text-[#00906D] animate-spin mb-4" />
                    <p className="text-lg font-medium text-gray-700">Checking permissions...</p>
                </div>
            );
        }

        // Check if user has permission to access this route
        if (!canAccessRoute(pathname)) {
            return (
                <div className="flex flex-col justify-center items-center min-h-screen text-center p-4 bg-gray-100">
                    <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
                        <PiWarningCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
                        <p className="text-gray-600 mb-6">
                            You don&apos;t have permission to access this page.
                        </p>
                        <p className="text-sm text-gray-500 mb-6">
                            Route: <code className="bg-gray-100 px-2 py-1 rounded">{pathname}</code>
                        </p>
                        <Link 
                            href="/superadmin" 
                            className="inline-block px-6 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] transition-colors"
                        >
                            Return to Dashboard
                        </Link>
                    </div>
                </div>
            );
        }
    }

    return <>{children}</>;
};

export default SuperAdminProtectedRoute;