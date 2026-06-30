// app/(protected)/profile/settings/privacy/page.js
"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { 
  FaShieldAlt, FaArrowLeft, FaSave, FaSpinner, FaEye,
  FaUserShield, FaDatabase, FaShare, FaChartBar,
  FaDownload, FaTrash, FaExclamationTriangle, FaInfoCircle
} from 'react-icons/fa';
import { MdPrivacyTip } from 'react-icons/md';
import { 
  useGetProfileQuery, 
  useUpdatePrivacySettingsMutation,
  useExportUserDataMutation,
  useDeactivateAccountMutation
} from '@/app/lib/redux/features/profile/profileApiSlice';
import FormField from '@/components/custom/base/fields/formField';

const PrivacySettingsPage = () => {
  const router = useRouter();
  const { data: profileData, isLoading } = useGetProfileQuery();
  const [updatePrivacy, { isLoading: isUpdating }] = useUpdatePrivacySettingsMutation();
  const [exportData, { isLoading: isExporting }] = useExportUserDataMutation();
  const [deactivateAccount, { isLoading: isDeactivating }] = useDeactivateAccountMutation();
  
  const [notification, setNotification] = useState(null);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [deactivateReason, setDeactivateReason] = useState('');

  const methods = useForm({
    defaultValues: {
      profileVisibility: 'public',
      showEmail: false,
      showPhone: false,
      showProgress: true,
      showAchievements: true,
      showCourses: true,
      allowMessages: true,
      allowForumMentions: true,
      shareDataForImprovements: true,
      personalizedRecommendations: true,
      marketingPreferences: {
        categories: []
      },
      dataRetention: 'default',
      searchEngineIndexing: true,
      showInstructorProfile: true
    }
  });

  useEffect(() => {
    if (profileData?.data?.privacy) {
      methods.reset({
        ...profileData.data.privacy,
        profileVisibility: profileData.data.privacy.profileVisibility || 'public',
        showEmail: profileData.data.privacy.showEmail || false,
        showPhone: profileData.data.privacy.showPhone || false,
        showProgress: profileData.data.privacy.showProgress !== false,
        showAchievements: profileData.data.privacy.showAchievements !== false,
        showCourses: profileData.data.privacy.showCourses !== false,
        allowMessages: profileData.data.privacy.allowMessages !== false,
        allowForumMentions: profileData.data.privacy.allowForumMentions !== false,
        shareDataForImprovements: profileData.data.privacy.shareDataForImprovements !== false,
        personalizedRecommendations: profileData.data.privacy.personalizedRecommendations !== false,
        dataRetention: profileData.data.privacy.dataRetention || 'default',
        searchEngineIndexing: profileData.data.privacy.searchEngineIndexing !== false,
        showInstructorProfile: profileData.data.privacy.showInstructorProfile !== false,
        marketingPreferences: profileData.data.privacy.marketingPreferences || { categories: [] }
      });
    }
  }, [profileData, methods]);

  const visibilityOptions = [
    { value: 'public', label: 'Public - Anyone can view your profile' },
    { value: 'users', label: 'Users Only - Only logged-in users can view' },
    { value: 'private', label: 'Private - Only you can view your profile' }
  ];

  const marketingCategoryOptions = [
    { value: 'frm', label: 'FRM Updates' },
    { value: 'cfa', label: 'CFA Updates' },
    { value: 'risk-management', label: 'Risk Management' },
    { value: 'finance', label: 'Finance & Banking' },
    { value: 'new-courses', label: 'New Courses' },
    { value: 'webinars', label: 'Webinars & Events' }
  ];

  const dataRetentionOptions = [
    { value: 'default', label: 'Default (Keep data as per policy)' },
    { value: '1year', label: 'Delete after 1 year of inactivity' },
    { value: '2years', label: 'Delete after 2 years of inactivity' },
    { value: 'never', label: 'Never delete my data' }
  ];

  const handleExportData = async () => {
    try {
      const result = await exportData().unwrap();
      setNotification({
        type: 'success',
        message: result.data?.message || 'Data export initiated! You will receive an email with the download link.'
      });
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to export data'
      });
    }
  };

  const handleDeactivateAccount = async () => {
    if (!deactivateReason.trim()) {
      setNotification({
        type: 'error',
        message: 'Please provide a reason for deactivation'
      });
      return;
    }

    try {
      await deactivateAccount({ reason: deactivateReason }).unwrap();
      setNotification({
        type: 'success',
        message: 'Account deactivated. You can reactivate by logging in again.'
      });
      setTimeout(() => {
        router.push('/logout');
      }, 2000);
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to deactivate account'
      });
    }
  };

  const onSubmit = async (data) => {
    try {
      await updatePrivacy(data).unwrap();
      setNotification({
        type: 'success',
        message: 'Privacy settings updated successfully!'
      });
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to update privacy settings'
      });
    }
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

  const isInstructor = profileData?.data?.basic?.role === 'instructor';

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
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Privacy Settings</h1>
            <p className="text-gray-600 mt-1">Control your privacy and data sharing preferences</p>
          </div>
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          {/* Profile Visibility */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaEye className="text-gray-600" />
              Profile Visibility
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Choose who can see your profile information
            </p>
            
            <div className="space-y-4">
              <FormField
                type="radioGroup"
                name="profileVisibility"
                label="Profile Access Level"
                options={visibilityOptions}
              />
              
              <div className="pt-4 space-y-4">
                <h4 className="font-medium text-gray-700">Show on Profile:</h4>
                
                <FormField
                  type="switch"
                  name="showEmail"
                  label="Email Address"
                  subLabel="Display your email on your public profile"
                />
                
                <FormField
                  type="switch"
                  name="showPhone"
                  label="Phone Number"
                  subLabel="Display your phone number on your public profile"
                />
                
                <FormField
                  type="switch"
                  name="showProgress"
                  label="Learning Progress"
                  subLabel="Show your course completion and study stats"
                />
                
                <FormField
                  type="switch"
                  name="showAchievements"
                  label="Achievements & Badges"
                  subLabel="Display your earned achievements"
                />
                
                <FormField
                  type="switch"
                  name="showCourses"
                  label="Enrolled Courses"
                  subLabel="Show which courses you're enrolled in"
                />

                {isInstructor && (
                  <FormField
                    type="switch"
                    name="showInstructorProfile"
                    label="Instructor Profile"
                    subLabel="Show your instructor profile and courses"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Communication Preferences */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaUserShield className="text-gray-600" />
              Communication Preferences
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Control how others can interact with you
            </p>
            
            <div className="space-y-4">
              <FormField
                type="switch"
                name="allowMessages"
                label="Allow Direct Messages"
                subLabel="Let other users send you direct messages"
              />
              
              <FormField
                type="switch"
                name="allowForumMentions"
                label="Allow Forum Mentions"
                subLabel="Let others mention you in forum discussions"
              />
            </div>
          </div>

          {/* Data & Analytics */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaChartBar className="text-gray-600" />
              Data & Analytics
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              How we use your data to improve our services
            </p>
            
            <div className="space-y-4">
              <FormField
                type="switch"
                name="shareDataForImprovements"
                label="Share Usage Data"
                subLabel="Help us improve by sharing anonymous usage statistics"
              />
              
              <FormField
                type="switch"
                name="personalizedRecommendations"
                label="Personalized Recommendations"
                subLabel="Use your activity to suggest relevant courses and content"
              />
              
              <FormField
                type="switch"
                name="searchEngineIndexing"
                label="Search Engine Visibility"
                subLabel="Allow search engines to index your public profile"
              />
            </div>
          </div>

          {/* Marketing Preferences */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaShare className="text-gray-600" />
              Marketing Preferences
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Choose what types of marketing communications you want to receive
            </p>
            
            <FormField
              type="select"
              name="marketingPreferences.categories"
              label="Interested Categories"
              placeholder="Select categories you're interested in"
              options={marketingCategoryOptions}
              isMulti={true}
            />
          </div>

          {/* Data Management - Commented Out */}
          {/* <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaDatabase className="text-gray-600" />
              Data Management
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Manage your data retention and export options
            </p>
            
            <div className="space-y-6">
              <FormField
                type="select"
                name="dataRetention"
                label="Data Retention Policy"
                options={dataRetentionOptions}
              />
              
              <div className="pt-4">
                <h4 className="font-medium text-gray-700 mb-3">Export Your Data</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Download a copy of all your data including profile, courses, and activity
                </p>
                <button
                  type="button"
                  onClick={handleExportData}
                  disabled={isExporting}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {isExporting ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      <span>Exporting...</span>
                    </>
                  ) : (
                    <>
                      <FaDownload />
                      <span>Export My Data</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div> */}

          {/* Danger Zone - Commented Out */}
          {/* <div className="bg-red-50 border border-red-200 rounded-xl p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-red-800 mb-2 flex items-center gap-2">
              <FaExclamationTriangle />
              Danger Zone
            </h3>
            <p className="text-sm text-red-700 mb-6">
              Irreversible actions - please proceed with caution
            </p>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-red-800 mb-2">Deactivate Account</h4>
                <p className="text-sm text-red-700 mb-3">
                  Temporarily disable your account. You can reactivate it by logging in again.
                </p>
                <button
                  type="button"
                  onClick={() => setShowDeactivateModal(true)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Deactivate Account
                </button>
              </div>
              
              <div className="pt-4">
                <h4 className="font-medium text-red-800 mb-2">Delete Account</h4>
                <p className="text-sm text-red-700 mb-3">
                  Permanently delete your account and all associated data. This cannot be undone.
                </p>
                <button
                  type="button"
                  onClick={() => router.push('/profile/settings/delete-account')}
                  className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Delete Account Permanently
                </button>
              </div>
            </div>
          </div> */}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              {isUpdating ? (
                <>
                  <FaSpinner className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>Save Settings</span>
                </>
              )}
            </button>
          </div>
        </form>
      </FormProvider>

      {/* Deactivate Account Modal - Commented out but kept for reference */}
      {/* {showDeactivateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Deactivate Account?
            </h3>
            <p className="text-gray-600 mb-4">
              Your profile will be hidden and you won&apos;t receive any notifications. 
              You can reactivate your account anytime by logging in.
            </p>
            <textarea
              value={deactivateReason}
              onChange={(e) => setDeactivateReason(e.target.value)}
              placeholder="Please tell us why you're deactivating (required)"
              className="w-full p-3 border rounded-lg mb-4"
              rows={3}
              required
            />
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => {
                  setShowDeactivateModal(false);
                  setDeactivateReason('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeactivateAccount}
                disabled={isDeactivating || !deactivateReason.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {isDeactivating ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Deactivating...</span>
                  </>
                ) : (
                  <>
                    <FaTrash />
                    <span>Deactivate</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default PrivacySettingsPage;