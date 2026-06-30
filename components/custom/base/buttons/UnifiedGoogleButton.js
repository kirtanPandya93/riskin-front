"use client";

import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { toast } from 'react-toastify';
import { useGetGoogleAuthUrlQuery } from '@/app/lib/redux/features/auth/authApiSlice';
import { useRouter, usePathname } from 'next/navigation';

const UnifiedGoogleButton = ({ 
    variant = 'icon', // 'icon', 'text', 'full'
    text = 'Continue with Google',
    className = '',
    size = 'medium', // 'small', 'medium', 'large'
    fullWidth = false
}) => {
    const router = useRouter();
    const pathname = usePathname();
    const { refetch, isLoading, isFetching } = useGetGoogleAuthUrlQuery({
        skip: true // Don't fetch on mount, only when button is clicked
    });

    const handleGoogleSignIn = async () => {
        // Store current path for redirect after auth
        if (pathname && pathname !== '/login' && pathname !== '/join') {
            sessionStorage.setItem('authRedirect', pathname);
        }

        try {
            const result = await refetch();

            if (result.data?.url) {
                window.location.href = result.data.url;
            } else {
                console.error("Backend did not return a valid Google Auth URL", result);
                toast.error("Could not initiate Google Sign-In. Please try again.", { 
                    position: "top-center" 
                });
            }
        } catch (error) {
            console.error("Error fetching Google Auth URL:", error);
            toast.error("Could not initiate Google Sign-In. Please check your connection.", { 
                position: "top-center" 
            });
        }
    };

    const isProcessing = isLoading || isFetching;

    // Size classes
    const sizeClasses = {
        small: {
            icon: 'w-9 h-9',
            button: 'px-3 py-1.5 text-sm',
            iconSize: 18
        },
        medium: {
            icon: 'w-12 h-12',
            button: 'px-4 py-2.5 text-base',
            iconSize: 20
        },
        large: {
            icon: 'w-14 h-14',
            button: 'px-6 py-3 text-lg',
            iconSize: 24
        }
    };

    const currentSize = sizeClasses[size] || sizeClasses.medium;

    // Base classes
    const baseClasses = `
        flex items-center justify-center
        border border-gray-300 rounded-lg
        bg-white text-gray-700
        shadow-sm transition-all duration-200
        hover:bg-gray-50 hover:shadow-md
        focus:outline-none focus:ring-2 focus:ring-[#00906D]/50 focus:ring-offset-2
        disabled:opacity-60 disabled:cursor-not-allowed
        ${fullWidth ? 'w-full' : ''}
    `;

    if (variant === 'icon') {
        return (
            <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isProcessing}
                className={`${baseClasses} ${currentSize.icon} ${className}`}
                aria-label="Sign in with Google"
            >
                {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-t-transparent border-gray-400 rounded-full animate-spin" />
                ) : (
                    <FcGoogle size={currentSize.iconSize} />
                )}
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isProcessing}
            className={`${baseClasses} ${currentSize.button} gap-3 ${className}`}
        >
            {isProcessing ? (
                <div className="w-5 h-5 border-2 border-t-transparent border-gray-400 rounded-full animate-spin" />
            ) : (
                <>
                    <FcGoogle size={currentSize.iconSize} />
                    <span className="font-medium">{text}</span>
                </>
            )}
        </button>
    );
};

export default UnifiedGoogleButton;