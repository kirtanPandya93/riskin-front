// app/(protected)/profile/settings/security/page.js
"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { 
  FaLock, FaArrowLeft, FaSave, FaSpinner, FaShieldAlt,
  FaKey, FaMobileAlt, FaHistory, FaExclamationTriangle,
  FaCheckCircle, FaTimesCircle, FaEnvelope, FaGoogle
} from 'react-icons/fa';
import { MdSecurity } from 'react-icons/md';
import { 
  useGetProfileQuery, 
  useChangePasswordMutation,
  useChangeEmailMutation,
  useGetLoginHistoryQuery
} from '@/app/lib/redux/features/profile/profileApiSlice';
import FormField from '@/components/custom/base/fields/formField';

const SecuritySettingsPage = () => {
  const router = useRouter();
  const { data: profileResponse, isLoading } = useGetProfileQuery();
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();
  const [changeEmail, { isLoading: isChangingEmail }] = useChangeEmailMutation();
  const { data: loginHistoryResponse } = useGetLoginHistoryQuery(10);
  
  const profileData = profileResponse?.data;
  const loginHistory = loginHistoryResponse?.data || [];
  
  const [notification, setNotification] = useState(null);
  const [showChangeEmail, setShowChangeEmail] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const passwordMethods = useForm({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  });

  const emailMethods = useForm({
    defaultValues: {
      newEmail: '',
      password: ''
    }
  });

  // Check if user is connected via Google
  const isGoogleConnected = profileData?.basic?.authProvider === 'google' || profileData?.connectedAccounts?.googleId;

  const handlePasswordChange = async (data) => {
    if (data.newPassword !== data.confirmPassword) {
      setNotification({
        type: 'error',
        message: 'New passwords do not match'
      });
      return;
    }

    try {
      await changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
      }).unwrap();
      
      setNotification({
        type: 'success',
        message: 'Password changed successfully!'
      });
      passwordMethods.reset();
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to change password'
      });
    }
  };

  const handleEmailChange = async (data) => {
    try {
      await changeEmail(data).unwrap();
      
      setNotification({
        type: 'success',
        message: 'Email change initiated! Check both email addresses for verification.'
      });
      emailMethods.reset();
      setShowChangeEmail(false);
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to change email'
      });
    }
  };

  const passwordStrength = (password) => {
    if (!password) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    
    const strengthLevels = [
      { strength: 0, label: '', color: '' },
      { strength: 1, label: 'Weak', color: 'red' },
      { strength: 2, label: 'Fair', color: 'orange' },
      { strength: 3, label: 'Good', color: 'yellow' },
      { strength: 4, label: 'Strong', color: 'green' }
    ];
    
    return strengthLevels[strength];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <FaSpinner className="animate-spin text-green-600" size={32} />
      </div>
    );
  }

  const newPassword = passwordMethods.watch('newPassword');
  const strength = passwordStrength(newPassword);

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
          notification.type === 'success' 
            ? 'bg-green-600 text-white' 
            : 'bg-red-600 text-white'
        }`}>
          <p>{notification.message}</p>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FaArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Security Settings</h1>
            <p className="text-gray-600 mt-1">Manage your account security and access</p>
          </div>
        </div>
      </div>

      {/* Change Password - Blurred for Google accounts */}
      <div className={`bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6 relative ${isGoogleConnected ? 'overflow-hidden' : ''}`}>
        {isGoogleConnected && (
          <>
            {/* Blur overlay */}
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center">
              <div className="bg-white p-6 rounded-lg shadow-lg max-w-md text-center">
                <FaGoogle className="text-blue-600 mx-auto mb-3" size={40} />
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Google Connected Account</h4>
                <p className="text-gray-600">
                  Password management is not available for Google connected accounts. 
                  Please manage your password through your Google account settings.
                </p>
              </div>
            </div>
          </>
        )}
        
        <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <FaKey className="text-gray-600" />
          Change Password
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Update your password regularly to keep your account secure
        </p>
        
        <FormProvider {...passwordMethods}>
          <form onSubmit={passwordMethods.handleSubmit(handlePasswordChange)}>
            <div className="space-y-4">
              <FormField
                type="password"
                name="currentPassword"
                label="Current Password"
                placeholder="Enter your current password"
                rules={{
                  required: 'Current password is required'
                }}
              />
              
              <div>
                <FormField
                  type="password"
                  name="newPassword"
                  label="New Password"
                  placeholder="Enter a new password"
                  rules={{
                    required: 'New password is required',
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters'
                    },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
                      message: 'Password must include uppercase, lowercase, number, and special character'
                    }
                  }}
                />
                
                {/* Password Strength Indicator */}
                {newPassword && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${
                            strength.color === 'red' ? 'bg-red-500' :
                            strength.color === 'orange' ? 'bg-orange-500' :
                            strength.color === 'yellow' ? 'bg-yellow-500' :
                            strength.color === 'green' ? 'bg-green-500' : ''
                          }`}
                          style={{ width: `${strength.strength * 25}%` }}
                        />
                      </div>
                      <span className={`text-sm font-medium ${
                        strength.color === 'red' ? 'text-red-600' :
                        strength.color === 'orange' ? 'text-orange-600' :
                        strength.color === 'yellow' ? 'text-yellow-600' :
                        strength.color === 'green' ? 'text-green-600' : ''
                      }`}>
                        {strength.label}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              
              <FormField
                type="password"
                name="confirmPassword"
                label="Confirm New Password"
                placeholder="Confirm your new password"
                rules={{
                  required: 'Please confirm your password',
                  validate: value => value === newPassword || 'Passwords do not match'
                }}
              />
            </div>
            
            <div className="mt-6">
              <button
                type="submit"
                disabled={isChangingPassword || isGoogleConnected}
                className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {isChangingPassword ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Changing...</span>
                  </>
                ) : (
                  <>
                    <FaSave />
                    <span>Change Password</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>

      {/* Email Address - Without change button */}
      <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <FaEnvelope className="text-gray-600" />
          Email Address
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Your email is used for account recovery and important notifications
        </p>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-800">{profileData?.basic?.email}</p>
            <p className="text-sm text-gray-500 mt-1">Primary email address</p>
            {isGoogleConnected && (
              <p className="text-sm text-blue-600 mt-1 flex items-center gap-1">
                <FaGoogle size={14} />
                Connected via Google
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <FaMobileAlt className="text-gray-600" />
          Two-Factor Authentication
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Add an extra layer of security to your account
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {twoFactorEnabled ? (
              <FaCheckCircle className="text-green-600" size={24} />
            ) : (
              <FaTimesCircle className="text-gray-400" size={24} />
            )}
            <div>
              <p className="font-medium text-gray-800">
                {twoFactorEnabled ? 'Enabled' : 'Disabled'}
              </p>
              <p className="text-sm text-gray-500">
                {twoFactorEnabled 
                  ? 'Your account is protected with 2FA' 
                  : 'Enable 2FA for enhanced security'
                }
              </p>
            </div>
          </div>
          <button
            onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              twoFactorEnabled
                ? 'border border-red-600 text-red-600 hover:bg-red-50'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
          </button>
        </div>
      </div>

      {/* Login History - Without show all button */}
      <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <FaHistory className="text-gray-600" />
          Recent Login Activity
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Monitor access to your account
        </p>
        
        <div className="space-y-3">
          {loginHistory.slice(0, 5).map((login) => (
            <div 
              key={login.id} 
              className={`p-4 rounded-lg border ${
                login.status === 'failed' 
                  ? 'border-red-200 bg-red-50' 
                  : 'border-gray-200 hover:bg-gray-50'
              } transition-colors`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    login.status === 'failed' 
                      ? 'bg-red-100 text-red-600' 
                      : 'bg-green-100 text-green-600'
                  }`}>
                    {login.status === 'failed' ? (
                      <FaExclamationTriangle size={20} />
                    ) : (
                      <FaShieldAlt size={20} />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {login.device}
                      {login.current && (
                        <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          Current Session
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-gray-600">
                      {login.location} • IP: {login.ip}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(login.time)}
                    </p>
                  </div>
                </div>
                {!login.current && login.status === 'success' && (
                  <button className="text-sm text-red-600 hover:text-red-800">
                    Revoke Access
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Recommendations */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center gap-2">
          <MdSecurity />
          Security Recommendations
        </h3>
        <ul className="space-y-2 text-sm text-blue-700">
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Use a unique password that you don&apos;t use on other websites</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Enable two-factor authentication for maximum security</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Regularly review your login history for suspicious activity</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Keep your email address up to date for account recovery</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SecuritySettingsPage;