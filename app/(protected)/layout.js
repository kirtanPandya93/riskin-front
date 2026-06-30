import ProtectedRoute from '@/components/custom/auth/ProtectedRoute';
import React from 'react';

export default function ProtectedLayout({ children }) {
    return (
        <ProtectedRoute>
            <main className="flex-grow p-4 md:p-6"> 
                {children}
            </main>
        </ProtectedRoute>
    );
}