// components/auth/RegisterStep.jsx
"use client";

import { useRegisterMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import React from 'react';
import { useForm } from 'react-hook-form';
import { PiEnvelopeSimple } from 'react-icons/pi';
import { toast } from 'react-toastify';

const RegisterStep = ({ onRegisterSuccess }) => {
    const [registerMutation, { isLoading }] = useRegisterMutation();
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({ mode: 'onBlur' });

    const onSubmit = async (data) => {
        try {
            // Call the mutation hook from your authApiSlice
            const result = await registerMutation({
                name: data.fullName,
                email: data.email,
                password: data.password,
            }).unwrap(); // Use unwrap to catch errors properly

            toast.success(result?.message || 'OTP sent successfully! Please check your email.', { position: "top-center" });
            reset(); // Reset form fields

            // Call the success handler passed from parent, providing the email
            if (onRegisterSuccess) {
                onRegisterSuccess(data.email);
            }

        } catch (err) {
            toast.error(err?.data?.message || err?.error || 'Registration failed', { position: "top-center" });
            console.error('Failed to register:', err);
        }
    };

    // Input field styling (reuse from previous forms)
    const inputClasses = "w-full px-4 py-2.5 border rounded-md text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#00906D] focus:border-[#00906D]";
    const errorClasses = "text-red-600 text-xs mt-1";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
             {/* Optional: Newsletter Checkbox (copied from previous signup) */}
             <div className="flex items-start">
                <input
                    id="offers"
                    type="checkbox"
                    {...register("sendOffers")}
                    className="h-4 w-4 rounded border-gray-300 text-[#00906D] focus:ring-[#00906D] mt-0.5"
                />
                <label htmlFor="offers" className="ml-2 block text-xs sm:text-sm text-gray-600">
                    Send me special offers, personalized recommendations, and learning tips from Risk Inn.
                </label>
            </div>

            {/* Full Name */}
            <div>
                <label htmlFor="fullName" className="sr-only">Full name</label>
                <input
                    id="fullName"
                    type="text"
                    placeholder="Full name"
                    className={`${inputClasses} ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`}
                    {...register("fullName", { required: "Full name is required" })}
                    disabled={isLoading} // Disable while loading
                />
                {errors.fullName && <p className={errorClasses}>{errors.fullName.message}</p>}
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Email"
                     className={`${inputClasses} ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                    {...register("email", {
                        required: "Email is required",
                        pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" }
                    })}
                    disabled={isLoading}
                />
                {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Password (min. 8 characters)"
                    className={`${inputClasses} ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                    {...register("password", {
                        required: "Password is required",
                        minLength: { value: 8, message: "Password must be at least 8 characters" }
                    })}
                    disabled={isLoading}
                />
                {errors.password && <p className={errorClasses}>{errors.password.message}</p>}
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
            >
                <PiEnvelopeSimple size={18} /> {isLoading ? 'Sending...' : 'Continue with email'}
            </button>
        </form>
    );
};

export default RegisterStep;