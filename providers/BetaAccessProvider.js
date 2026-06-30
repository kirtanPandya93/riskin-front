// providers/BetaAccessProvider.js
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { toast } from 'react-hot-toast';

// Create the context
const BetaAccessContext = createContext(null);

// Custom hook to use the beta access context
export const useBetaAccess = () => {
  const context = useContext(BetaAccessContext);
  if (!context) {
    throw new Error('useBetaAccess must be used within a BetaAccessProvider');
  }
  return context;
};

// Beta Access Provider Component
export const BetaAccessProvider = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');

  // Check environment mode
  const isDevelopment = process.env.NEXT_PUBLIC_APP_DEV_MODE_NODE_ENV === 'DEVELOPMENT';
  
  // List of valid beta access codes (for development mode)
  const VALID_BETA_CODES = [
    'BETAMODEACCESS@2025'
  ];

  // List of public paths that don't require beta access
  const PUBLIC_PATHS = [
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/about',
    '/contact'
  ];

  // Check if current path is public
  const isPublicPath = PUBLIC_PATHS.some(path => pathname.startsWith(path));

  useEffect(() => {
    // In production mode, always set as authenticated
    if (!isDevelopment) {
      setIsAuthenticated(true);
      setIsLoading(false);
      return;
    }

    // In development mode, check if user has valid beta access
    const checkBetaAccess = () => {
      try {
        const storedAccess = localStorage.getItem('beta_access');
        const storedExpiry = localStorage.getItem('beta_access_expiry');
        
        if (storedAccess === 'granted' && storedExpiry) {
          const expiryDate = new Date(storedExpiry);
          const now = new Date();
          
          if (now < expiryDate) {
            setIsAuthenticated(true);
          } else {
            // Access expired, clean up
            localStorage.removeItem('beta_access');
            localStorage.removeItem('beta_access_expiry');
            setIsAuthenticated(false);
          }
        }
      } catch (error) {
        console.error('Error checking beta access:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkBetaAccess();
  }, [isDevelopment]);

  // Function to validate access code
  const validateAccessCode = (code) => {
    setError('');
    
    if (!code || code.trim() === '') {
      setError('Please enter an access code');
      return false;
    }

    if (VALID_BETA_CODES.includes(code.toUpperCase().trim())) {
      try {
        // Grant access for 7 days
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 7);
        
        localStorage.setItem('beta_access', 'granted');
        localStorage.setItem('beta_access_expiry', expiryDate.toISOString());
        
        setIsAuthenticated(true);
        setAccessCode('');
        toast.success('Welcome to the beta! Access granted for 7 days.');
        return true;
      } catch (error) {
        console.error('Error saving beta access:', error);
        setError('Failed to save access. Please try again.');
        return false;
      }
    } else {
      setError('Invalid access code. Please check and try again.');
      return false;
    }
  };

  // Function to revoke beta access
  const revokeBetaAccess = () => {
    try {
      localStorage.removeItem('beta_access');
      localStorage.removeItem('beta_access_expiry');
      setIsAuthenticated(false);
      toast.success('Beta access revoked');
      router.push('/');
    } catch (error) {
      console.error('Error revoking beta access:', error);
    }
  };

  // Function to check if beta access is required for current path
  const requiresBetaAccess = () => {
    return isDevelopment && !isPublicPath && !isAuthenticated;
  };

  const value = {
    isAuthenticated,
    isLoading,
    isDevelopment,
    accessCode,
    error,
    setAccessCode,
    validateAccessCode,
    revokeBetaAccess,
    requiresBetaAccess,
    isPublicPath
  };

  return (
    <BetaAccessContext.Provider value={value}>
      {children}
    </BetaAccessContext.Provider>
  );
};

export default BetaAccessProvider;