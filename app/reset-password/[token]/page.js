"use client";

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation'; 
import { PiLockKey, PiCheckCircle } from 'react-icons/pi'; 
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useResetPasswordMutation, useVerifyResetTokenQuery } from '@/app/lib/redux/features/auth/authApiSlice';

const ResetPasswordPage = () => {
    const params = useParams();
    const router = useRouter();
    const { token } = params; // Get token from URL dynamic segment

    // State to control rendering based on token validity
    const [isTokenValid, setIsTokenValid] = useState(false);
    const [verificationError, setVerificationError] = useState('');

    // --- Verify Token Query ---
    // Skip query if token is not yet available from params
    const { data: tokenStatus, error: tokenError, isLoading: isLoadingToken } = useVerifyResetTokenQuery(token, {
        skip: !token,
    });

    // --- Reset Password Mutation ---
    const [resetPassword, { isLoading: isUpdatingPassword }] = useResetPasswordMutation();

    // --- React Hook Form ---
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
        mode: 'onBlur',
    });

    // Check token status when query finishes
    useEffect(() => {
        if (tokenStatus?.valid) {
            setIsTokenValid(true);
            setVerificationError('');
        } else if (tokenStatus || tokenError) {
            // If query ran and didn't return valid:true, or if there was an error
            setIsTokenValid(false);
            setVerificationError(tokenError?.data?.message || tokenStatus?.message || "This password reset link is invalid or has expired.");
        }
    }, [tokenStatus, tokenError]);

    // Watch the value of the new password field for confirmation validation
    const newPassword = watch("newPassword", "");

    // Handle form submission
    const onSubmit = async (data) => {
        if (!token) {
            toast.error("Invalid request state.", { position: "top-center" });
            return;
        }
        try {
            const result = await resetPassword({
                token: token,
                password: data.newPassword // Send only the new password (backend verifies token again)
            }).unwrap();

            toast.success(result?.message || "Password updated successfully! Please log in.", { position: "top-center", autoClose: 3000 });
            reset(); // Clear the form
            // Redirect to login page after a short delay
            setTimeout(() => {
                router.push('/login');
            }, 3000);

        } catch (err) {
            toast.error(err?.data?.message || "Failed to update password. The link may have expired.", { position: "top-center" });
            console.error('Failed to reset password:', err);
        }
    };

    // --- Input/Error Styling (Consistent Theme) ---
    const inputClasses = "w-full px-4 py-2.5 border rounded-md text-sm shadow-sm placeholder-gray-400 bg-white focus:outline-none focus:ring-1 focus:ring-[#00906D] focus:border-[#00906D] transition-shadow";
    const errorClasses = "text-red-600 text-xs mt-1";

    // --- Render Logic ---

    // Loading state while verifying token
    if (isLoadingToken || (!tokenStatus && !tokenError && token)) { // Show loading if token exists but query hasn't resolved
        return <div className="flex justify-center items-center min-h-screen">Verifying link...</div>;
    }

    return (
        // Main container - Center the form card
        <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4 py-12">
             <ToastContainer />
            <div className="w-full max-w-md p-6 sm:p-8 bg-white rounded-lg border border-gray-200 shadow-md mx-auto">

                <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-6 leading-tight">
                    Set New Password
                </h2>

                {/* Show form only if token is valid */}
                {isTokenValid ? (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <p className="text-sm text-center text-gray-600 mb-5">
                            Please enter and confirm your new password below.
                        </p>

                        {/* New Password */}
                        <div>
                            <label htmlFor="newPassword" className="sr-only">New Password</label>
                            <input
                                id="newPassword"
                                type="password"
                                placeholder="New Password (min. 8 characters)"
                                className={`${inputClasses} ${errors.newPassword ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-gray-300'}`}
                                {...register("newPassword", {
                                    required: "New password is required",
                                    minLength: { value: 8, message: "Password must be at least 8 characters" }
                                    // Add pattern for complexity if needed
                                })}
                                disabled={isUpdatingPassword}
                            />
                            {errors.newPassword && <p className={errorClasses}>{errors.newPassword.message}</p>}
                        </div>

                        {/* Confirm New Password */}
                        <div>
                            <label htmlFor="confirmPassword" className="sr-only">Confirm New Password</label>
                            <input
                                id="confirmPassword"
                                type="password"
                                placeholder="Confirm New Password"
                                className={`${inputClasses} ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-gray-300'}`}
                                {...register("confirmPassword", {
                                    required: "Please confirm your new password",
                                    validate: value => value === newPassword || "Passwords do not match" // Validate against watched password
                                })}
                                disabled={isUpdatingPassword}
                            />
                            {errors.confirmPassword && <p className={errorClasses}>{errors.confirmPassword.message}</p>}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isUpdatingPassword}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
                        >
                             <PiLockKey size={18} /> {isUpdatingPassword ? 'Updating...' : 'Update Password'}
                        </button>
                    </form>
                ) : (
                    // Show error if token is invalid/expired
                    <div className="text-center">
                         <p className="text-red-600 mb-4">{verificationError || "Could not verify password reset request."}</p>
                         <Link href="/forgot-password" className="font-medium text-sm text-[#00906D] hover:underline">
                            Request a new reset link
                         </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResetPasswordPage;