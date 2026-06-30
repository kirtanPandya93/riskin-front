// components/custom/auth/GoogleOneTap.js
"use client";

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import { setCredentials } from '@/app/lib/redux/features/auth/authSlice';
import { useGoogleOneTap } from '@/hooks/useGoogleOneTap';

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export default function GoogleOneTap({ 
    promptMomentNotification = true,
    autoSelect = false,
    cancelOnTapOutside = true 
}) {
    const router = useRouter();
    const dispatch = useDispatch();
    const { dismissOneTap } = useGoogleOneTap();

    const handleCredentialResponse = useCallback(async (response) => {
        try {
            // Send the credential to your backend
            const baseUrl = process.env.NEXT_PUBLIC_APP_NODE_ENV === "DEVELOPMENT"
                ? process.env.NEXT_PUBLIC_APP_URL
                : process.env.NEXT_PUBLIC_API_BASE_URL;

            const res = await fetch(`${baseUrl}/api/v1/auth/google/one-tap`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    credential: response.credential
                }),
            });

            const data = await res.json();

            if (res.ok && data.token) {
                // Decode token to get user info
                const decodedToken = jwtDecode(data.token);
                
                const userData = {
                    _id: decodedToken.id || decodedToken.sub,
                    name: data.user.name,
                    email: data.user.email,
                    role: data.user.role || 'user',
                    avatarUrl: data.user.avatarUrl,
                };

                // Store in localStorage
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('email', data.user.email);
                localStorage.setItem('name', data.user.name);
                localStorage.setItem('role', data.user.role || 'user');
                localStorage.setItem('profilePic', data.user.avatarUrl || '');

                // Update Redux store
                dispatch(setCredentials({ user: userData, token: data.token }));

                toast.success("Successfully signed in with Google!", { 
                    position: "top-center", 
                    autoClose: 1500 
                });

                // Check for stored redirect URL
                const redirectUrl = sessionStorage.getItem('authRedirect');
                if (redirectUrl) {
                    sessionStorage.removeItem('authRedirect');
                    router.push(redirectUrl);
                } else if (data.isNewUser) {
                    router.push('/profile?welcome=true');
                } else {
                    router.push('/profile');
                }
            } else {
                throw new Error(data.message || 'Authentication failed');
            }
        } catch (error) {
            console.error('Google One Tap error:', error);
            toast.error("Failed to sign in with Google. Please try again.", { 
                position: "top-center" 
            });
            // Dismiss One Tap on error to prevent repeated failures
            dismissOneTap();
        }
    }, [dispatch, router, dismissOneTap]);

    useEffect(() => {
        if (!GOOGLE_CLIENT_ID) {
            console.warn('Google Client ID not found');
            return;
        }

        // Check if user is already authenticated
        const token = localStorage.getItem('authToken');
        if (token) {
            return; // Don't show One Tap if user is already logged in
        }

        const initializeGoogleOneTap = () => {
            if (window.google && window.google.accounts) {
                window.google.accounts.id.initialize({
                    client_id: GOOGLE_CLIENT_ID,
                    callback: handleCredentialResponse,
                    auto_select: autoSelect,
                    cancel_on_tap_outside: cancelOnTapOutside,
                    itp_support: true,
                    context: 'signin',
                    ux_mode: 'popup',
                });

                // Display the One Tap prompt
                window.google.accounts.id.prompt((notification) => {
                    if (promptMomentNotification) {
                        if (notification.isNotDisplayed()) {
                            
                            // If it's due to cooldown, we might want to retry later
                            if (notification.getNotDisplayedReason() === 'opt_out_or_no_session') {
                                // User has opted out or no Google session
                                dismissOneTap();
                            }
                        } else if (notification.isSkippedMoment()) {
                            
                            // Store dismissal time if user cancelled
                            if (notification.getSkippedReason() === 'user_cancel' || 
                                notification.getSkippedReason() === 'tap_outside') {
                                dismissOneTap();
                            }
                        }
                    }
                });
            }
        };

        // Load Google Identity Services library
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = initializeGoogleOneTap;
        
        // Check if script is already loaded
        const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
        if (existingScript && window.google && window.google.accounts) {
            initializeGoogleOneTap();
        } else if (!existingScript) {
            document.body.appendChild(script);
        }

        return () => {
            // Cleanup
            if (window.google && window.google.accounts) {
                window.google.accounts.id.disableAutoSelect();
                window.google.accounts.id.cancel();
            }
        };
    }, [handleCredentialResponse, autoSelect, cancelOnTapOutside, promptMomentNotification, dismissOneTap]);

    return null; // No visual component needed, Google handles the UI
}