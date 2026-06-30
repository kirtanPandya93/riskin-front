"use client";

import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { toast } from 'react-toastify';
import { useRouter, usePathname } from 'next/navigation';

const GoogleSignInButton = ({ text = "Sign in with Google", className = "" }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [isLoading, setIsLoading] = React.useState(false);

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        
        try {
            const baseUrl = process.env.NEXT_PUBLIC_APP_NODE_ENV === "DEVELOPMENT"
                ? process.env.NEXT_PUBLIC_APP_URL
                : process.env.NEXT_PUBLIC_API_BASE_URL;

            // Store current path for redirect after auth
            if (pathname && pathname !== '/login' && pathname !== '/join') {
                sessionStorage.setItem('authRedirect', pathname);
            }

            // Instead of fetching URL, directly redirect
            const googleAuthUrl = `${baseUrl}/api/v1/auth/google`;
            
            // Check if URL is valid
            if (!googleAuthUrl || !baseUrl) {
                throw new Error('Invalid configuration');
            }

            // Redirect to Google OAuth
            window.location.href = googleAuthUrl;
            
        } catch (error) {
            console.error("Error initiating Google Sign-In:", error);
            toast.error("Could not initiate Google Sign-In. Please try again.", { 
                position: "top-center" 
            });
            setIsLoading(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className={`w-12 h-12 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#00906D]/50 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
            aria-label={text}
        >
            {isLoading ? (
                <div className="w-5 h-5 border-2 border-t-transparent border-gray-400 rounded-full animate-spin"></div>
            ) : (
                <FcGoogle size={24} />
            )}
        </button>
    );
};

export default GoogleSignInButton;