// hooks/useGoogleOneTap.js
"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function useGoogleOneTap() {
    const pathname = usePathname();
    const [shouldShowOneTap, setShouldShowOneTap] = useState(false);

    useEffect(() => {
        // Check if user is authenticated
        const token = localStorage.getItem('authToken');
        const isAuthenticated = !!token;

        // Check if One Tap was recently dismissed
        const dismissedTime = localStorage.getItem('googleOneTapDismissed');
        let recentlyDismissed = false;
        
        if (dismissedTime) {
            const hoursSinceDismissed = (Date.now() - parseInt(dismissedTime)) / (1000 * 60 * 60);
            recentlyDismissed = hoursSinceDismissed < 24;
        }

        // Define pages where One Tap should NOT appear
        const excludedPaths = [
            '/login',
            '/join',
            '/signup',
            '/auth/callback',
            '/forgot-password',
            '/reset-password',
            '/profile',
            '/superadmin',
            '/test-series',
            '/courses/content'
        ];

        // Check if current path should be excluded
        const isExcludedPath = excludedPaths.some(path => pathname.startsWith(path));

        // Determine if One Tap should be shown
        setShouldShowOneTap(!isAuthenticated && !recentlyDismissed && !isExcludedPath);

    }, [pathname]);

    return { shouldShowOneTap };
}