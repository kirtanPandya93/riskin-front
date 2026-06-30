"use client";

import React, { useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { jwtDecode } from 'jwt-decode';
import { setCredentials } from '@/app/lib/redux/features/auth/authSlice';

function AuthCallbackContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const dispatch = useDispatch();

    useEffect(() => {
        const token = searchParams.get('token');
        const name = searchParams.get('name');
        const role = searchParams.get('role');
        const email = searchParams.get('email');
        const avatarUrl = searchParams.get('avatarUrl');
        const error = searchParams.get('error');

        if (error) {
            console.error("Authentication Error:", error);
            
            // Handle different error types
            let errorMessage = 'Authentication failed';
            let redirectPath = '/login';
            
            switch(error) {
                case 'GoogleAuthFailed':
                    errorMessage = 'Google authentication failed. Please try again or use email/password login.';
                    redirectPath = '/login?error=GoogleAuthFailed';
                    break;
                case 'UserNotFound':
                    errorMessage = 'No account found with this Google account. Please sign up first.';
                    redirectPath = '/join';
                    break;
                case 'TokenGenerationFailed':
                    errorMessage = 'Failed to complete authentication. Please try again.';
                    break;
                default:
                    errorMessage = `Authentication failed: ${error}`;
            }
            
            toast.error(errorMessage, { 
                position: "top-center", 
                autoClose: 5000 
            });
            
            setTimeout(() => router.push(redirectPath), 2000);
            
        } else if (token) {
            try {
                // Decode token to get user info
                const decodedToken = jwtDecode(token);
                
                // Extract user info needed for the Redux state
                const userData = {
                    _id: decodedToken.id || decodedToken.sub,
                    name: name,
                    email: email,
                    role: role,
                    avatarUrl: avatarUrl,
                };

                // Store in localStorage
                localStorage.setItem('authToken', token);
                localStorage.setItem('email', email);
                localStorage.setItem('name', name);
                localStorage.setItem('role', role);
                localStorage.setItem('profilePic', avatarUrl || '');
                
                // Update Redux store
                dispatch(setCredentials({ user: userData, token }));

                toast.success("Authentication successful! Redirecting...", { 
                    position: "top-center", 
                    autoClose: 1500 
                });

                // Check if there was a redirect URL stored
                const redirectUrl = sessionStorage.getItem('authRedirect');
                if (redirectUrl) {
                    sessionStorage.removeItem('authRedirect');
                    router.push(redirectUrl);
                } else {
                    router.push('/profile');
                }
                
            } catch (err) {
                console.error("Error processing authentication:", err);
                toast.error("Failed to process authentication. Please try again.", { 
                    position: "top-center", 
                    autoClose: 4000 
                });
                setTimeout(() => router.push('/login'), 3000);
            }
        } else {
            // No token and no error - unexpected state
            console.warn("Auth callback reached without token or error.");
            toast.warn("Authentication flow interrupted. Please try again.", { 
                position: "top-center", 
                autoClose: 3000 
            });
            setTimeout(() => router.push('/login'), 2000);
        }

    }, [searchParams, router, dispatch]);

    return (
        <div className="flex flex-col justify-center items-center min-h-screen text-center p-4 bg-gray-50">
            <ToastContainer />
            <div className="bg-white p-8 rounded-lg shadow-md">
                {/* Custom Loader */}
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-gray-200 rounded-full mx-auto mb-4"></div>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 border-4 border-t-[#00906D] rounded-full animate-spin"></div>
                </div>
                
                <h2 className="text-xl font-semibold text-gray-700 mb-2">
                    Processing Authentication
                </h2>
                <p className="text-sm text-gray-500">
                    Please wait while we complete your sign-in...
                </p>
                
                {/* Error retry button */}
                {searchParams.get('error') && (
                    <button
                        onClick={() => router.push('/login')}
                        className="mt-4 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00906D]/90 transition-colors"
                    >
                        Back to Login
                    </button>
                )}
            </div>
        </div>
    );
}

export default function AuthCallbackPage() {
    return (
        <Suspense fallback={
            <div className="flex justify-center items-center min-h-screen">
                <div className="w-12 h-12 border-4 border-gray-200 border-t-[#00906D] rounded-full animate-spin"></div>
            </div>
        }>
            <AuthCallbackContent />
        </Suspense>
    );
}