"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { PiPaperPlaneRight } from 'react-icons/pi'; // Icon for send button
// Import RTK Query hook and toast
import { useRequestPasswordResetMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import { toast } from 'react-toastify'; // Assuming react-toastify is configured

const ForgotPasswordForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        mode: 'onBlur',
    });

    const [requestPasswordReset, { isLoading: isSending }] = useRequestPasswordResetMutation();

    // Handle form submission
    const onSubmit = async (data) => {
        try {
            // Call the mutation hook
            await requestPasswordReset({ email: data.email }).unwrap();

            // IMPORTANT: For security, show a generic success message regardless
            // of whether the email actually exists in your system.
            // This prevents attackers from confirming valid email addresses.
            toast.info("If an account with that email exists, a password reset link has been sent.", { position: "top-center", autoClose: 5000 });
            reset(); // Clear the form

        } catch (err) {
            // Still show a generic message on error for security
            toast.info("If an account with that email exists, a password reset link has been sent.", { position: "top-center", autoClose: 5000 });
            console.error('Failed to send password reset link:', err); // Log error internally
        }
    };

    // Input field styling (consistent theme)
    const inputClasses = "w-full px-4 py-2.5 border rounded-md text-sm shadow-sm placeholder-gray-400 bg-white focus:outline-none focus:ring-1 focus:ring-[#00906D] focus:border-[#00906D] transition-shadow";
    const errorClasses = "text-red-600 text-xs mt-1";

    return (
        // Form Container - Reuse styling from Login/Signup
        <div className="w-full max-w-md p-6 sm:p-8 bg-white rounded-lg border border-gray-200 shadow-md mx-auto my-10"> {/* Added my-10 for spacing */}
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-3 leading-tight">
                Forgot Your Password?
            </h2>
            <p className="text-center text-sm text-gray-600 mb-6">
                No worries! Enter your email below, and we&apos;ll send you a link to reset it.
            </p>

            {/* Email Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Email Input */}
                <div>
                    <label htmlFor="resetEmail" className="sr-only">Email</label>
                    <input
                        id="resetEmail"
                        type="email"
                        placeholder="Enter your account email"
                        className={`${inputClasses} ${errors.email ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-gray-300'}`}
                        {...register("email", {
                            required: "Email address is required",
                            pattern: {
                                value: /^\S+@\S+\.\S+$/, // Basic email pattern
                                message: "Please enter a valid email address"
                            }
                        })}
                        disabled={isSending}
                    />
                    {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSending}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
                >
                     <PiPaperPlaneRight size={18} /> {isSending ? 'Sending Link...' : 'Send Reset Link'}
                </button>
            </form>

            {/* Back to Login Link */}
            <p className="mt-6 pt-6 border-t border-gray-100 text-center text-sm text-gray-600">
                Remember your password?{' '}
                <Link href="/login" className="font-medium text-[#00906D] hover:underline">
                    Log in here
                </Link>
            </p>
        </div>
    );
};

export default ForgotPasswordForm;