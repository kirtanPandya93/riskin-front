"use client";

import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { getFromLocalStorage } from '@/utils/localStorageUtils';


const ProtectedRoute = ({ children }) => {
    const router = useRouter();
    const isAuthenticated = getFromLocalStorage('authToken')

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]); 

    if (!isAuthenticated) {
         return <div className="flex justify-center items-center min-h-screen">Redirecting...</div>;
    }

    return <>{children}</>;
};

export default ProtectedRoute;