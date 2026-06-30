"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PiLockKey, PiSignIn, PiSpinnerGap } from 'react-icons/pi';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Image from 'next/image';
import RiskInnLogo from '@/public/risk-inn-logo.jpeg'; // Adjust path if necessary
import { useDispatch } from 'react-redux';
import { useSuperAdminLoginMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import { setSuperAdminCredentials } from '@/app/lib/redux/features/auth/authSlice';

const SuperAdminLoginPage = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [superAdminLogin, { isLoading, error: apiError, isError }] = useSuperAdminLoginMutation();

    // Optional: Redirect if already logged in (check for superAdminToken)
    useEffect(() => {
        if (typeof window !== 'undefined' && localStorage.getItem('superAdminToken')) {
            // Consider redirecting only if the token is valid, or let protected route handle it.
            // For simplicity here, if token exists, assume valid for this dummy setup.
            // router.replace('/superadmin/dashboard');
        }
    }, [router]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please enter both email and password.', { position: "top-center" });
            return;
        }

        try {
            // Call the RTK Query mutation
            // The backend should return { token: 'yourSuperAdminJWT', user: { id, name, email, role } }
            const response = await superAdminLogin({ email, password }).unwrap();
            // .unwrap() will throw an error if the API call fails, which is caught by the catch block.

            if (response.token && response.user) {
                // Dispatch action to set credentials in Redux state
                dispatch(setSuperAdminCredentials({ token: response.token, user: response.user }));
                // localStorage persistence is handled within the authSlice reducer itself.

                toast.success('Login Successful! Redirecting to dashboard...', { position: "top-center", autoClose: 1500 });
                router.push('/superadmin/dashboard');
            } else {
                // This case should ideally be handled by the .unwrap() throwing an error
                // if the backend response is not as expected (e.g., missing token or user).
                toast.error('Login failed: Invalid response from server.', { position: "top-center" });
            }
        } catch (err) {
            // err from .unwrap() will contain the error object from the server (if using createApi's error handling)
            // or the error thrown by fetchBaseQuery.
            const errorMessage = err.data?.message || err.error || 'Login failed. Please check your credentials or server status.';
            toast.error(errorMessage, { position: "top-center" });
            console.error("Superadmin login error:", err);
        }
    };


    const inputClasses = "w-full px-4 py-3 border border-gray-300 rounded-lg text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-[#00906D] transition-shadow";
    const errorClasses = "text-red-600 text-xs mt-1"; // Not used with direct state, but good for RHF later

    return (
        <>
            <ToastContainer />
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-[#00906D] p-4">
                <div className="w-full max-w-md p-8 sm:p-10 bg-white rounded-xl shadow-2xl border border-gray-200/30">
                    <div className="text-center mb-8">
                        <Image src={RiskInnLogo} alt="RiskInn Logo" width={80} height={80} className="mx-auto rounded-md mb-4" />
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                            Superadmin Panel
                        </h1>
                        <p className="text-sm text-gray-500">Restricted Access</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email-superadmin" className="block text-xs font-medium text-gray-600 mb-1">Email Address</label>
                            <input
                                id="email-superadmin"
                                type="email"
                                placeholder="admin@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={inputClasses}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        <div>
                            <label htmlFor="password-superadmin" className="block text-xs font-medium text-gray-600 mb-1">Password</label>
                            <input
                                id="password-superadmin"
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={inputClasses}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-lg bg-[#00906D] text-white text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 focus:ring-offset-white disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <PiSpinnerGap className="animate-spin h-5 w-5 text-white" />
                            ) : (
                                <PiSignIn size={20} />
                            )}
                            <span>{isLoading ? 'Authenticating...' : 'Sign In'}</span>
                        </button>
                    </form>
                </div>
                <p className="text-center text-xs text-gray-300 mt-8">
                    &copy; {new Date().getFullYear()} Risk Inn Superadmin. All rights reserved.
                </p>
            </div>
        </>
    );
};

export default SuperAdminLoginPage;
