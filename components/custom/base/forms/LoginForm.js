"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLoginMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/app/lib/redux/features/auth/authSlice';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import { FcGoogle } from 'react-icons/fc';
import UnifiedGoogleButton from '@/components/custom/base/buttons/UnifiedGoogleButton';
import GoogleSignInButton from '@/components/custom/base/buttons/GoogleSignInButton';
import { useGoogleOneTap } from '@/hooks/useGoogleOneTap';

const LoginForm = ({ redirectUrl }) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const dispatch = useDispatch();
    const [login, { isLoading }] = useLoginMutation();
    const { resetDismissal } = useGoogleOneTap();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState({});

    // Check for Google auth error in URL params
    useEffect(() => {
        const error = searchParams.get('error');
        if (error === 'GoogleAuthFailed') {
            toast.error('Google authentication failed. Please try again or use email/password login.', {
                position: "top-center",
                autoClose: 5000
            });
            // Clear the error from URL
            const newUrl = window.location.pathname;
            window.history.replaceState({}, document.title, newUrl);
            
            // Reset Google One Tap dismissal to allow retry
            resetDismissal();
        }
    }, [searchParams, resetDismissal]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const result = await login(formData).unwrap();
            
            if (result.token) {
                const decodedToken = jwtDecode(result?.token);
                const userData = {
                    _id: decodedToken?.id || decodedToken?.sub,
                    name: result?.name,
                    email: result?.email,
                    role: result?.role || 'user',
                    avatarUrl: result?.avatarUrl,
                };

                // Store in localStorage
                localStorage.setItem('authToken', result?.token);
                localStorage.setItem('email', result?.email);
                localStorage.setItem('name', result?.name);
                localStorage.setItem('role', result?.role || 'user');
                localStorage.setItem('profilePic', result?.avatarUrl || '');

                // Update Redux store
                dispatch(setCredentials({ user: userData, token: result?.token }));

                toast.success("Login successful!", { position: "top-center", autoClose: 1500 });
                
                // Redirect to intended page or profile
                const redirect = redirectUrl || searchParams.get('redirect') || '/profile';
                router.push(redirect);
            }
        } catch (err) {
            const message = err?.data?.message || 'Login failed. Please try again.';
            toast.error(message, { position: "top-center" });
        }
    };

    const handleGoogleSignIn = () => {
        const baseUrl = process.env.NEXT_PUBLIC_APP_NODE_ENV === "DEVELOPMENT"
            ? process.env.NEXT_PUBLIC_APP_URL
            : process.env.NEXT_PUBLIC_API_BASE_URL;
        
        // Store redirect URL in sessionStorage to use after OAuth callback
        if (redirectUrl || searchParams.get('redirect')) {
            sessionStorage.setItem('authRedirect', redirectUrl || searchParams.get('redirect'));
        }
        
        window.location.href = `${baseUrl}/api/v1/auth/google`;
    };

    return (
        <div className="w-full max-w-md mx-auto p-6">
            <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Welcome Back</h2>
                
                {/* Google Sign In Options */}
                <div className="space-y-3 mb-6">
                    {/* Main Google Sign-in button */}
                    <UnifiedGoogleButton 
                        variant="full"
                        text="Sign in with Google"
                        size="medium"
                        fullWidth={true}
                    />
                    
                    {/* OR divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">OR</span>
                        </div>
                    </div>
                </div>

                {/* Email/Password Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] ${
                                errors.email ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Enter your email"
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] ${
                                errors.password ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Enter your password"
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                        )}
                    </div>

                    <div className="flex items-center justify-between">
                        <Link href="/forgot-password" className="text-sm text-[#00906D] hover:underline">
                            Forgot Password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-2.5 px-4 bg-[#00906D] text-white rounded-lg font-medium hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00906D] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Don&apos;t have an account?{' '}
                    <Link href="/join" className="text-[#00906D] font-medium hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;