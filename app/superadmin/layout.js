"use client"
import SuperAdminProtectedRoute from '@/components/custom/superAdmin/SuperAdminProtectedRoute';
import SuperAdminSidebar from '@/components/custom/superAdmin/SuperAdminSidebar';
import { usePathname } from 'next/navigation';
import React from 'react';
import { ToastContainer } from 'react-toastify'; // If you use toasts in admin
import 'react-toastify/dist/ReactToastify.css';


export default function SuperAdminLayout({ children }) {

        const pathname = usePathname();
    return (
        <SuperAdminProtectedRoute>
            <div className="flex min-h-screen bg-gray-100">
                <SuperAdminSidebar />
                <main className={`${pathname !== "/superadmin/login" && 'p-6 md:p-8 ' } flex-grow  overflow-auto`}>
                    {children}
                </main>
            </div>
        </SuperAdminProtectedRoute>
    );
}
