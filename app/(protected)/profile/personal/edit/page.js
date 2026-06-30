// app/(protected)/profile/personal/edit/page.js
"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { 
  FaUser, FaCamera, FaSave, FaTimes, FaArrowLeft,
  FaSpinner, FaTrash
} from 'react-icons/fa';
import { 
  useGetProfileQuery, 
  useUpdateBasicProfileMutation,
  useUploadAvatarMutation,
  useDeleteAvatarMutation 
} from '@/app/lib/redux/features/profile/profileApiSlice';
import FormField from '@/components/custom/base/fields/formField';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const PersonalInfoEditPage = () => {
  const router = useRouter();
  const { data: profileResponse, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateBasicProfileMutation();
  const [uploadAvatar, { isLoading: isUploading }] = useUploadAvatarMutation();
  const [deleteAvatar, { isLoading: isDeleting }] = useDeleteAvatarMutation();
  
  const profileData = profileResponse?.data;
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [notification, setNotification] = useState(null);

  const methods = useForm({
    defaultValues: {
      name: '',
      phone: ''
    }
  });

  useEffect(() => {
    if (profileData?.basic) {
      methods.reset({
        name: profileData.basic.name || '',
        phone: profileData.basic.phone || ''
      });
      setAvatarPreview(profileData.basic.avatarUrl);
    }
  }, [profileData, methods]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file
      const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!validTypes.includes(file.type)) {
        setNotification({
          type: 'error',
          message: 'Please upload a valid image file (JPEG, PNG, or WebP)'
        });
        return;
      }

      if (file.size > maxSize) {
        setNotification({
          type: 'error',
          message: 'Image size should be less than 5MB'
        });
        return;
      }

      // Preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);

      // Upload
      try {
        const formData = new FormData();
        formData.append('avatar', file);
        
        const result = await uploadAvatar(formData).unwrap();
        setNotification({
          type: 'success',
          message: 'Avatar uploaded successfully!'
        });
      } catch (error) {
        setNotification({
          type: 'error',
          message: error.data?.message || 'Failed to upload avatar'
        });
        // Reset preview on error
        setAvatarPreview(profileData?.basic?.avatarUrl);
      }
    }
  };

  const handleDeleteAvatar = async () => {
    try {
      await deleteAvatar().unwrap();
      setAvatarPreview(null);
      setShowDeleteConfirm(false);
      setNotification({
        type: 'success',
        message: 'Avatar removed successfully!'
      });
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to remove avatar'
      });
    }
  };

  const onSubmit = async (data) => {
    try {
      await updateProfile(data).unwrap();
      setNotification({
        type: 'success',
        message: 'Profile updated successfully!'
      });
      setTimeout(() => {
        router.push('/profile/personal');
      }, 1500);
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.data?.message || 'Failed to update profile'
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
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Edit Personal Information</h1>
            <p className="text-gray-600 mt-1">Update your profile details</p>
          </div>
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          {/* Avatar Section */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Profile Photo</h3>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200">
                  {avatarPreview ? (
                    <img 
                      src={getImageWithCacheBuster(avatarPreview)} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-green-100">
                      <FaUser size={40} className="text-green-600" />
                    </div>
                  )}
                </div>
                
                <label className="absolute bottom-0 right-0 bg-green-600 text-white p-3 rounded-full cursor-pointer hover:bg-green-700 transition-colors shadow-lg">
                  <FaCamera size={20} />
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleAvatarChange}
                    className="hidden"
                    disabled={isUploading}
                  />
                </label>
              </div>
              
              <div className="text-center sm:text-left">
                <p className="text-sm text-gray-600 mb-3">
                  Upload a new avatar. Accepted formats: JPEG, PNG, WebP (Max 5MB)
                </p>
                {avatarPreview && (
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    disabled={isDeleting}
                    className="flex items-center gap-2 px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    {isDeleting ? (
                      <FaSpinner className="animate-spin" />
                    ) : (
                      <FaTrash />
                    )}
                    <span>Remove Photo</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                type="text"
                name="name"
                label="Full Name"
                placeholder="Enter your full name"
                rules={{
                  required: 'Name is required',
                  minLength: {
                    value: 3,
                    message: 'Name must be at least 3 characters'
                  }
                }}
              />
              
              <FormField
                type="phone"
                name="phone"
                label="Phone Number"
                placeholder="Enter your phone number"
                defaultCountry="in"
                preferredCountries={['in', 'us', 'gb']}
                rules={{
                  required: 'Phone number is required'
                }}
              />
            </div>

            {/* Read-only fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={profileData?.basic?.email || ''}
                    disabled
                    className="w-full px-4 py-2 border rounded-lg bg-gray-50 text-gray-600"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-gray-500">
                    Cannot be changed here
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  To change email, go to Security settings
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Type
                </label>
                <input
                  type="text"
                  value={profileData?.basic?.role || ''}
                  disabled
                  className="w-full px-4 py-2 border rounded-lg bg-gray-50 text-gray-600 capitalize"
                />
              </div>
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
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </FormProvider>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Remove Profile Photo?
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to remove your profile photo? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAvatar}
                disabled={isDeleting}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Removing...</span>
                  </>
                ) : (
                  <>
                    <FaTrash />
                    <span>Remove</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalInfoEditPage;