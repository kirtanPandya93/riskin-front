// components/auth/VerifyOtpStep.jsx
"use client";

import { useVerifyOtpMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import React from 'react';
import { useForm } from 'react-hook-form';
import { PiShieldCheck } from "react-icons/pi"; // Example icon
import { toast } from 'react-toastify';

const VerifyOtpStep = ({ email, onVerifySuccess }) => {
    const [verifyOtpMutation, { isLoading }] = useVerifyOtpMutation();
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({ mode: 'onBlur' });

    const onSubmit = async (data) => {
        const submissionData = { email, otp: data.otp };

        if (!email) {
            toast.error("Email address is missing. Please restart registration.", { position: "top-center" });
            return;
        }

        try {
            // Call the mutation hook from your authApiSlice
            const userData = await verifyOtpMutation(submissionData).unwrap();

            toast.success('Verification Successful! Redirecting...', { position: "top-center", autoClose: 1500 });
            reset(); // Reset OTP field

            // Call success handler passed from parent (which might handle redirect)
            if (onVerifySuccess) {
                onVerifySuccess(userData); // Pass user data if needed
            }

        } catch (err) {
            toast.error(err?.data?.message || err?.error || 'OTP Verification failed', { position: "top-center" });
            console.error('Failed to verify OTP:', err);
        }
    };

    // Input field styling
    const inputClasses = "w-full px-4 py-2.5 border rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#00906D] focus:border-[#00906D] tracking-widest text-center"; // Center OTP text
    const errorClasses = "text-red-600 text-xs mt-1";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
             <p className="text-sm text-center text-gray-600">
                Enter the 6-digit code sent to <span className="font-medium text-gray-800">{email}</span>.
             </p>
            {/* OTP Input */}
            <div>
                <label htmlFor="otp" className="sr-only">OTP Code</label>
                <input
                    id="otp"
                    type="text" // Use text for easier input on mobile, pattern handles digits
                    placeholder="Enter OTP"
                    maxLength={6}
                    className={`${inputClasses} ${errors.otp ? 'border-red-500' : 'border-gray-300'}`}
                    {...register("otp", {
                        required: "OTP is required",
                        minLength: { value: 6, message: "OTP must be 6 digits" },
                        maxLength: { value: 6, message: "OTP must be 6 digits" },
                        pattern: { value: /^\d{6}$/, message: "Please enter a valid 6-digit OTP" }
                    })}
                    disabled={isLoading}
                    inputMode="numeric" // Hint for mobile keyboards
                    autoComplete="one-time-code" // Browser hint
                />
                {errors.otp && <p className={errorClasses}>{errors.otp.message}</p>}
            </div>

            {/* Resend OTP Link (Add functionality later) */}
            <div className="text-center text-xs text-gray-500">
                 Didn&apos;t receive code? <button type="button" className="font-medium text-[#00906D] hover:underline">Resend</button>
                 {/* TODO: Implement resend OTP logic */}
            </div>


            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
            >
                 <PiShieldCheck size={18} /> {isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
        </form>
    );
};

export default VerifyOtpStep;