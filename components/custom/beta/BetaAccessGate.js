// components/BetaAccessGate.js
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBetaAccess } from '@/providers/BetaAccessProvider';
import { 
  PiLock, 
  PiSpinnerGap, 
  PiWarningCircle,
  PiArrowRight,
  PiEye,
  PiEyeSlash
} from 'react-icons/pi';

const BetaAccessGate = ({ children, redirectTo = '/' }) => {
  const router = useRouter();
  const {
    isAuthenticated,
    isLoading,
    isDevelopment,
    accessCode,
    error,
    setAccessCode,
    validateAccessCode,
    requiresBetaAccess
  } = useBetaAccess();

  const [showCode, setShowCode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // In production mode, redirect to homepage
    if (!isDevelopment && !isLoading) {
      router.push(redirectTo);
      return;
    }

    // In development mode, if authenticated, do nothing (show children)
    // If not authenticated and beta access is required, the gate UI will show
  }, [isDevelopment, isLoading, router, redirectTo]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate a small delay for better UX
    setTimeout(() => {
      const isValid = validateAccessCode(accessCode);
      setIsSubmitting(false);
      
      if (isValid) {
        // Access granted, component will re-render to show children
      }
    }, 500);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
          <p className="text-gray-600">Checking access...</p>
        </div>
      </div>
    );
  }

  // Production mode - redirect happens in useEffect
  if (!isDevelopment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  // Development mode - show children if authenticated
  if (isDevelopment && isAuthenticated) {
    return <>{children}</>;
  }

  // Development mode - show beta access gate
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-md w-full">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#00906D] to-[#007a5c] p-8 text-white text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
              <PiLock size={40} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Beta Access Required</h1>
            <p className="text-white/90">This application is currently in beta testing</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-6">
              <label htmlFor="accessCode" className="block text-sm font-medium text-gray-700 mb-2">
                Enter Access Code
              </label>
              <div className="relative">
                <input
                  id="accessCode"
                  type={showCode ? 'text' : 'password'}
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="Enter your beta access code"
                  className={`
                    w-full px-4 py-3 pr-12 border rounded-lg
                    focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:border-transparent
                    ${error ? 'border-red-300' : 'border-gray-300'}
                  `}
                  disabled={isSubmitting}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowCode(!showCode)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  tabIndex={-1}
                >
                  {showCode ? <PiEyeSlash size={20} /> : <PiEye size={20} />}
                </button>
              </div>
              
              {/* Error Message */}
              {error && (
                <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
                  <PiWarningCircle size={16} />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !accessCode.trim()}
              className={`
                w-full py-3 px-4 rounded-lg font-medium
                flex items-center justify-center gap-2
                transition-all duration-200
                ${isSubmitting || !accessCode.trim()
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-[#00906D] text-white hover:bg-[#007a5c] active:scale-[0.98]'
                }
              `}
            >
              {isSubmitting ? (
                <>
                  <PiSpinnerGap className="animate-spin" size={20} />
                  Verifying...
                </>
              ) : (
                <>
                  Access Beta
                  <PiArrowRight size={20} />
                </>
              )}
            </button>

            {/* Help Text */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don&apos;t have an access code?{' '}
                <a 
                  href="mailto:support@example.com" 
                  className="text-[#00906D] hover:underline font-medium"
                >
                  Request Access
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            This is a development preview. Access codes expire after 7 days.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BetaAccessGate;