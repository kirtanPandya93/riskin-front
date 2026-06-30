// components/custom/auth/GoogleOneTapButton.js
"use client";

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import { setCredentials } from '@/app/lib/redux/features/auth/authSlice';

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export default function GoogleOneTapButton({ 
    text = "signin_with", // Options: "signin_with", "signup_with", "continue_with", "signin"
    className = "",
    theme = "outline", // "outline", "filled_blue", "filled_black"
    size = "large", // "large", "medium", "small"
    type = "standard", // "standard" or "icon"
    shape = "rectangular", // "rectangular", "pill", "circle", "square"
    logo_alignment = "left", // "left" or "center"
    width = null, // Custom width in pixels
    locale = "en" // Language code
}) {
    const buttonRef = useRef(null);
    const router = useRouter();
    const dispatch = useDispatch();

    const handleCredentialResponse = async (response) => {
        try {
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

                // Redirect based on user status
                router.push(data.isNewUser ? '/profile' : '/profile');
            } else {
                throw new Error(data.message || 'Authentication failed');
            }
        } catch (error) {
            toast.error("Failed to sign in with Google. Please try again.", { 
                position: "top-center" 
            });
        }
    };

    useEffect(() => {
        if (!GOOGLE_CLIENT_ID) {
            console.log('Google Client ID not found');
            return;
        }

        let isInitialized = false;

        const initializeGoogleSignIn = () => {
            if (window.google && window.google.accounts && buttonRef.current) {
                // Initialize if not already done
                if (!isInitialized) {
                    window.google.accounts.id.initialize({
                        client_id: GOOGLE_CLIENT_ID,
                        callback: handleCredentialResponse,
                        context: 'signin',
                        ux_mode: 'popup',
                    });
                    isInitialized = true;
                }

                // Render the button
                const buttonConfig = {
                    theme,
                    size,
                    type,
                    shape,
                    text,
                    logo_alignment,
                    locale,
                };

                if (width) {
                    buttonConfig.width = width;
                }

                window.google.accounts.id.renderButton(
                    buttonRef.current,
                    buttonConfig
                );
            }
        };

        // Load Google Identity Services library if not already loaded
        const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
        
        if (existingScript) {
            // Script already exists, just initialize
            if (window.google && window.google.accounts) {
                initializeGoogleSignIn();
            } else {
                // Wait for script to load
                existingScript.addEventListener('load', initializeGoogleSignIn);
            }
        } else {
            // Load the script
            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.defer = true;
            script.onload = initializeGoogleSignIn;
            document.body.appendChild(script);
        }

        return () => {
            // Cleanup if needed
            if (existingScript) {
                existingScript.removeEventListener('load', initializeGoogleSignIn);
            }
        };
    }, [theme, size, type, shape, text, logo_alignment, width, locale, router, dispatch]);

    return (
        <div 
            ref={buttonRef}
            className={className}
            style={{ display: 'inline-block' }}
        />
    );
}