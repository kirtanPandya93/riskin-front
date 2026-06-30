// app/(protected)/profile/personal/page.js
"use client"
import React from 'react';
import { useRouter } from 'next/navigation';
import { 
  FaUser, FaEnvelope, FaPhone, FaCalendar, FaCheckCircle, 
  FaEdit, FaShieldAlt, FaIdCard, FaUserTag, FaClock,
  FaGoogle, FaBuilding
} from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import { useGetProfileQuery } from '@/app/lib/redux/features/profile/profileApiSlice';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const PersonalInfoPage = () => {
  const router = useRouter();
  const { data: profileResponse, isLoading } = useGetProfileQuery();
  const profileData = profileResponse?.data;

  if (isLoading) {
    return (
      <div className="p-4 lg:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="bg-white rounded-lg p-6">
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const basicInfo = profileData?.basic;
  const connectedAccounts = profileData?.connectedAccounts;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Personal Information</h1>
          <p className="text-gray-600 mt-1">Manage your basic profile details</p>
        </div>
        <button
          onClick={() => router.push('/profile/personal/edit')}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <FaEdit size={16} />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm border mb-6">
        <div className="p-6 lg:p-8">
          {/* Avatar and Basic Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
            <div className="relative">
              <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden bg-gray-200">
                {basicInfo?.avatarUrl ? (
                  <img 
                    src={getImageWithCacheBuster(basicInfo.avatarUrl)} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-green-100">
                    <FaUser size={40} className="text-green-600" />
                  </div>
                )}
              </div>
              {basicInfo?.isVerified && (
                <div className="absolute bottom-0 right-0 bg-white rounded-full p-1">
                  <MdVerified className="text-green-600" size={24} />
                </div>
              )}
            </div>
            
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-semibold text-gray-800">{basicInfo?.name}</h2>
              <p className="text-gray-600 mt-1">{basicInfo?.email}</p>
              <div className="flex flex-wrap items-center gap-3 mt-3 justify-center sm:justify-start">
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                  basicInfo?.role === 'instructor' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  <FaUserTag size={14} />
                  {basicInfo?.role === 'instructor' ? 'Instructor' : 'Student'}
                </span>
                {basicInfo?.isVerified && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    <FaCheckCircle size={14} />
                    Verified
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <FaIdCard className="text-gray-600" />
                Contact Information
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FaEnvelope className="text-gray-400 mt-1" size={18} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Email Address</p>
                    <p className="font-medium text-gray-800">{basicInfo?.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <FaPhone className="text-gray-400 mt-1" size={18} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Phone Number</p>
                    <p className="font-medium text-gray-800">
                      {basicInfo?.phone || 'Not provided'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <FaShieldAlt className="text-gray-600" />
                Account Information
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FaCalendar className="text-gray-400 mt-1" size={18} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Member Since</p>
                    <p className="font-medium text-gray-800">
                      {formatDate(basicInfo?.createdAt)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <FaClock className="text-gray-400 mt-1" size={18} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Last Login</p>
                    <p className="font-medium text-gray-800">
                      {formatDateTime(basicInfo?.lastLogin)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaIdCard className="text-gray-400 mt-1" size={18} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Referral Code</p>
                    <p className="font-medium text-gray-800 font-mono">
                      {basicInfo?.referralCode}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connected Accounts */}
      <div className="bg-white rounded-xl shadow-sm border mb-6">
        <div className="p-6 lg:p-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Connected Accounts</h3>
          
          <div className="space-y-3">
            {/* Google Account */}
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 rounded-lg">
                  <FaGoogle className="text-red-600" size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Google Account</p>
                  <p className="text-sm text-gray-600">
                    {connectedAccounts?.googleId 
                      ? 'Connected for quick sign-in' 
                      : 'Connect for faster login'
                    }
                  </p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                connectedAccounts?.googleId
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {connectedAccounts?.googleId ? 'Connected' : 'Not Connected'}
              </span>
            </div>

            {/* Organization Account */}
            {connectedAccounts?.organizationId && (
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <FaBuilding className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Organization Account</p>
                    <p className="text-sm text-gray-600">Connected via your organization</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  Connected
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Security Options */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 lg:p-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Security Options</h3>
          
          <div className="space-y-3">
            <button 
              onClick={() => router.push('/profile/settings/security')}
              className="w-full text-left p-4 border rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FaShieldAlt className="text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-800">Change Password</p>
                    <p className="text-sm text-gray-600">Update your password regularly for security</p>
                  </div>
                </div>
                <FaEdit className="text-gray-400 group-hover:text-gray-600" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoPage;