// components/custom/base/modals/OTPVerificationModal.js
"use client";

import React, { useState, useEffect } from 'react';
import { useVerifyOtpMutation } from '@/app/lib/redux/features/auth/authApiSlice';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/app/lib/redux/features/auth/authSlice';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import { IoClose } from 'react-icons/io5';
import { useRouter } from 'next/navigation';

const OTPVerificationModal = ({ isOpen, onClose, email, onSuccess }) => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [resendTimer, setResendTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);

    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [resendTimer]);

    const handleOtpChange = (index, value) => {
        if (value.length > 1) return; // Prevent multiple characters
        
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError(''); // Clear error when user types

        // Auto-focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }

        // Auto-submit when all fields are filled
        if (newOtp.every(digit => digit) && newOtp.join('').length === 6) {
            handleSubmit(newOtp.join(''));
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6);
        const newOtp = [...otp];
        
        for (let i = 0; i < pastedData.length && i < 6; i++) {
            newOtp[i] = pastedData[i];
        }
        
        setOtp(newOtp);
        
        // Focus on the next empty field or last field
        const nextEmptyIndex = newOtp.findIndex(digit => !digit);
        const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
        document.getElementById(`otp-${focusIndex}`)?.focus();

        // Auto-submit if complete
        if (newOtp.every(digit => digit)) {
            handleSubmit(newOtp.join(''));
        }
    };

    const handleSubmit = async (otpString = otp.join('')) => {
        if (otpString.length !== 6) {
            setError('Please enter all 6 digits');
            return;
        }

        try {
            const result = await verifyOtp({ email, otp: otpString }).unwrap();
            
            // Check if the response indicates success
            if (result.success && result.token) {
                // Decode token to get user info
                const decodedToken = jwtDecode(result.token);
                
                // Create user data object from the response
                const userData = {
                    _id: result._id || decodedToken.id || decodedToken.sub,
                    name: result.name,
                    email: result.email,
                    role: result.role || 'student',
                    isVerified: result.isVerified || true,
                    avatarUrl: result.avatarUrl || '',
                };

                // Store in localStorage
                localStorage.setItem('authToken', result.token);
                localStorage.setItem('email', result.email);
                localStorage.setItem('name', result.name);
                localStorage.setItem('role', result.role || 'student');
                localStorage.setItem('profilePic', result.avatarUrl || '');
                localStorage.setItem('isVerified', 'true');

                // Update Redux store
                dispatch(setCredentials({ user: userData, token: result.token }));

                // Show appropriate success message based on verification status
                if (result.alreadyVerified) {
                    toast.success(result.message || "User already verified. Logging you in...", { 
                        position: "top-center",
                        autoClose: 2000
                    });
                } else {
                    toast.success(result.message || "Email verified successfully!", { 
                        position: "top-center",
                        autoClose: 2000
                    });
                }

                // Close modal and redirect to profile
                setTimeout(() => {
                    onSuccess();
                    router.push('/profile');
                }, 500);
                
            } else {
                // Handle unexpected response format
                throw new Error('Unexpected response format');
            }
        } catch (err) {
            console.error('OTP verification error:', err);
            
            // Extract error message
            let errorMessage = 'Verification failed. Please try again.';
            
            if (err?.data?.message) {
                errorMessage = err.data.message;
                
                // Handle specific error cases
                if (errorMessage.includes('Invalid or expired OTP')) {
                    errorMessage = 'Invalid or expired OTP. Please check your code or request a new one.';
                } else if (errorMessage.includes('No unverified user found')) {
                    errorMessage = 'No account found with this email. Please sign up first.';
                    // Optionally redirect to signup after a delay
                    setTimeout(() => {
                        onClose();
                        router.push('/join');
                    }, 3000);
                }
            }
            
            setError(errorMessage);
            toast.error(errorMessage, { position: "top-center" });
            
            // Clear OTP fields on error
            setOtp(['', '', '', '', '', '']);
            // Focus on first field
            document.getElementById('otp-0')?.focus();
        }
    };

    const handleResend = async () => {
        setCanResend(false);
        setResendTimer(60);
        setError('');
        setOtp(['', '', '', '', '', '']);
        
        try {
            // Call your resend OTP API here
            // const result = await resendOtp({ email }).unwrap();
            toast.info("OTP resent to your email", { position: "top-center" });
            
            // Focus on first OTP field
            setTimeout(() => {
                document.getElementById('otp-0')?.focus();
            }, 100);
        } catch (error) {
            toast.error("Failed to resend OTP. Please try again.", { position: "top-center" });
            setCanResend(true); // Allow immediate retry on error
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Close modal"
                >
                    <IoClose size={24} />
                </button>

                <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
                    Verify Your Email
                </h2>
                <p className="text-center text-gray-600 mb-6">
                    We&apos;ve sent a 6-digit code to<br />
                    <span className="font-medium text-gray-800">{email}</span>
                </p>

                <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                    <div className="flex justify-center gap-2 mb-6">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleOtpChange(index, e.target.value.replace(/\D/g, ''))}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={index === 0 ? handlePaste : undefined}
                                className={`w-12 h-12 text-center text-lg font-semibold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent transition-all ${
                                    error ? 'border-red-500 bg-red-50' : 'border-gray-300'
                                }`}
                                autoComplete="off"
                                autoFocus={index === 0}
                            />
                        ))}
                    </div>

                    {error && (
                        <p className="text-center text-sm text-red-500 mb-4">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading || otp.join('').length !== 6}
                        className="w-full py-2.5 px-4 bg-[#00906D] text-white rounded-lg font-medium hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00906D] disabled:opacity-60 disabled:cursor-not-allowed transition-colors mb-4"
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Verifying...
                            </span>
                        ) : 'Verify OTP'}
                    </button>
                </form>

                <div className="text-center text-sm text-gray-600">
                    Didn&apos;t receive the code?{' '}
                    {canResend ? (
                        <button
                            onClick={handleResend}
                            className="text-[#00906D] font-medium hover:underline focus:outline-none"
                        >
                            Resend OTP
                        </button>
                    ) : (
                        <span className="text-gray-500">
                            Resend in {resendTimer}s
                        </span>
                    )}
                </div>

                <div className="mt-4 text-center">
                    <button
                        onClick={() => {
                            onClose();
                            router.push('/join');
                        }}
                        className="text-sm text-gray-500 hover:text-gray-700 underline"
                    >
                        Wrong email? Go back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OTPVerificationModal;