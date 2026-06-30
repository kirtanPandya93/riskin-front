// app/(protected)/profile/settings/notifications/page.js
"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { 
  FaBell, FaEnvelope, FaMobile, FaArrowLeft, FaSave,
  FaSpinner, FaBook, FaFileAlt, FaChartLine, FaTag,
  FaClock, FaCalendar, FaExclamationTriangle
} from 'react-icons/fa';
import { 
  useGetProfileQuery, 
  useUpdatePreferencesMutation 
} from '@/app/lib/redux/features/profile/profileApiSlice';
import FormField from '@/components/custom/base/fields/formField';

const NotificationsSettingsPage = () => {
  const router = useRouter();
  const { data: profileData, isLoading } = useGetProfileQuery();
  const [updatePreferences, { isLoading: isUpdating }] = useUpdatePreferencesMutation();
  const [notification, setNotification] = useState(null);

  const methods = useForm({
    defaultValues: {
      emailNotifications: {
        courseUpdates: true,
        testReminders: true,
        progressReports: false,
        promotions: false,
        newContent: true,
        instructorMessages: true,
        forumReplies: true,
        achievements: true
      },
      smsNotifications: {
        enabled: false,
        testReminders: false,
        importantUpdates: false
      },
      pushNotifications: {
        enabled: true,
        courseUpdates: true,
        testReminders: true,
        messages: true
      },
      studyReminders: {
        enabled: false,
        frequency: 'daily',
        preferredTime: '19:00',
        customDays: []
      },
      digest: {
        enabled: false,
        frequency: 'weekly',
        includeProgress: true,
        includeRecommendations: true
      }
    }
  });

  useEffect(() => {
    if (profileData?.data?.preferences) {
      methods.reset(profileData.data.preferences);
    }
  }, [profileData, methods]);

  const frequencyOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'biweekly', label: 'Bi-weekly' },
    { value: 'monthly', label: 'Monthly' }
  ];

  const dayOptions = [
    { value: 0, label: 'Sunday' },
    { value: 1, label: 'Monday' },
    { value: 2, label: 'Tuesday' },
    { value: 3, label: 'Wednesday' },
    { value: 4, label: 'Thursday' },
    { value: 5, label: 'Friday' },
    { value: 6, label: 'Saturday' }
  ];

  const onSubmit = async (data) => {
    try {
      await updatePreferences(data).unwrap();
      setNotification({
        type: 'success',
        message: 'Notification preferences updated successfully!'
      });
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to update preferences'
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

  const watchStudyRemindersEnabled = methods.watch('studyReminders.enabled');
  const watchDigestEnabled = methods.watch('digest.enabled');
  const watchSmsEnabled = methods.watch('smsNotifications.enabled');
  const watchPushEnabled = methods.watch('pushNotifications.enabled');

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
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Notification Settings</h1>
            <p className="text-gray-600 mt-1">Choose how you want to be notified</p>
          </div>
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          {/* Email Notifications */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaEnvelope className="text-gray-600" />
              Email Notifications
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Control which emails you receive from us
            </p>
            
            <div className="space-y-4">
              <FormField
                type="switch"
                name="emailNotifications.courseUpdates"
                label="Course Updates"
                subLabel="New lessons, announcements from your enrolled courses"
              />
              
              <FormField
                type="switch"
                name="emailNotifications.testReminders"
                label="Test Reminders"
                subLabel="Upcoming tests and deadlines"
              />
              
              <FormField
                type="switch"
                name="emailNotifications.progressReports"
                label="Progress Reports"
                subLabel="Weekly summary of your learning progress"
              />
              
              <FormField
                type="switch"
                name="emailNotifications.instructorMessages"
                label="Instructor Messages"
                subLabel="Direct messages from course instructors"
              />
              
              <FormField
                type="switch"
                name="emailNotifications.forumReplies"
                label="Forum Replies"
                subLabel="Responses to your forum posts and comments"
              />
              
              <FormField
                type="switch"
                name="emailNotifications.achievements"
                label="Achievements"
                subLabel="Badges, certificates, and milestones"
              />
              
              <FormField
                type="switch"
                name="emailNotifications.newContent"
                label="New Content"
                subLabel="New courses and content in your areas of interest"
              />
              
              <FormField
                type="switch"
                name="emailNotifications.promotions"
                label="Promotions & Offers"
                subLabel="Special deals and discounts"
              />
            </div>
          </div>

          {/* SMS Notifications */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaMobile className="text-gray-600" />
              SMS Notifications
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Get important updates via text message
            </p>
            
            <div className="space-y-4">
              <FormField
                type="switch"
                name="smsNotifications.enabled"
                label="Enable SMS Notifications"
                subLabel="Standard messaging rates may apply"
              />
              
              {watchSmsEnabled && (
                <>
                  <FormField
                    type="switch"
                    name="smsNotifications.testReminders"
                    label="Test Reminders"
                    subLabel="Get reminded 1 hour before scheduled tests"
                  />
                  
                  <FormField
                    type="switch"
                    name="smsNotifications.importantUpdates"
                    label="Important Updates"
                    subLabel="Critical account and course information only"
                  />
                </>
              )}
            </div>
          </div>

          {/* Push Notifications - Currently not implemented in API */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6 opacity-75">
            <div className="flex items-start gap-3">
              <FaExclamationTriangle className="text-yellow-600 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Push Notifications
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Push notifications are coming soon. Enable them once available to get instant updates.
                </p>
                
                <div className="space-y-4 opacity-50 pointer-events-none">
                  <FormField
                    type="switch"
                    name="pushNotifications.enabled"
                    label="Enable Push Notifications"
                    subLabel="Get instant updates on your device"
                    disabled={true}
                  />
                  
                  {watchPushEnabled && (
                    <>
                      <FormField
                        type="switch"
                        name="pushNotifications.courseUpdates"
                        label="Course Updates"
                        disabled={true}
                      />
                      
                      <FormField
                        type="switch"
                        name="pushNotifications.testReminders"
                        label="Test Reminders"
                        disabled={true}
                      />
                      
                      <FormField
                        type="switch"
                        name="pushNotifications.messages"
                        label="Messages"
                        disabled={true}
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Study Reminders - Commented Out */}
          {/* <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaClock className="text-gray-600" />
              Study Reminders
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Set up regular reminders to maintain your study streak
            </p>
            
            <div className="space-y-4">
              <FormField
                type="switch"
                name="studyReminders.enabled"
                label="Enable Study Reminders"
                subLabel="Get reminded to study at your preferred time"
              />
              
              {watchStudyRemindersEnabled && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      type="select"
                      name="studyReminders.frequency"
                      label="Reminder Frequency"
                      options={frequencyOptions}
                    />
                    
                    <FormField
                      type="time"
                      name="studyReminders.preferredTime"
                      label="Preferred Time"
                      placeholder="Select time"
                    />
                  </div>
                  
                  {methods.watch('studyReminders.frequency') === 'daily' && (
                    <FormField
                      type="select"
                      name="studyReminders.customDays"
                      label="Select Days"
                      placeholder="Choose specific days for reminders"
                      options={dayOptions}
                      isMulti={true}
                    />
                  )}
                </>
              )}
            </div>
          </div> */}

          {/* Email Digest */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <FaCalendar className="text-gray-600" />
              Email Digest
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Receive a summary of your activity and recommendations
            </p>
            
            <div className="space-y-4">
              <FormField
                type="switch"
                name="digest.enabled"
                label="Enable Email Digest"
                subLabel="Get a periodic summary instead of individual emails"
              />
              
              {watchDigestEnabled && (
                <>
                  <FormField
                    type="select"
                    name="digest.frequency"
                    label="Digest Frequency"
                    options={frequencyOptions}
                  />
                  
                  <FormField
                    type="switch"
                    name="digest.includeProgress"
                    label="Include Progress Summary"
                    subLabel="Your learning stats and achievements"
                  />
                  
                  <FormField
                    type="switch"
                    name="digest.includeRecommendations"
                    label="Include Recommendations"
                    subLabel="Suggested courses and content"
                  />
                </>
              )}
            </div>
          </div>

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
                  <span>Save Preferences</span>
                </>
              )}
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default NotificationsSettingsPage;