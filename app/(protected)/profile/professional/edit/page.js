// app/(protected)/profile/professional/edit/page.js
"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { 
  FaSave, FaArrowLeft, FaSpinner, FaPlus, FaTimes,
  FaLinkedin, FaTwitter, FaGlobe, FaCertificate
} from 'react-icons/fa';
import { 
  useGetProfileQuery, 
  useUpdateProfessionalProfileMutation 
} from '@/app/lib/redux/features/profile/profileApiSlice';
import FormField from '@/components/custom/base/fields/formField';

const ProfessionalProfileEditPage = () => {
  const router = useRouter();
  const { data: profileResponse, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfessionalProfileMutation();
  
  const profileData = profileResponse?.data;
  const [skills, setSkills] = useState([]);
  const [credentials, setCredentials] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const [newCredential, setNewCredential] = useState('');
  const [notification, setNotification] = useState(null);

  const methods = useForm({
    defaultValues: {
      title: '',
      location: '',
      bio: '',
      socials: {
        linkedin: '',
        twitter: '',
        website: ''
      }
    }
  });

  useEffect(() => {
    if (profileData?.professional) {
      const prof = profileData.professional;
      methods.reset({
        title: prof.title || '',
        location: prof.location || '',
        bio: prof.bio || '',
        socials: {
          linkedin: prof.socials?.linkedin || '',
          twitter: prof.socials?.twitter || '',
          website: prof.socials?.website || ''
        }
      });
      setSkills(prof.skills || []);
      setCredentials(prof.credentials || []);
    }
  }, [profileData, methods]);

  const addSkill = () => {
    if (newSkill.trim() && skills.length < 10) {
      if (!skills.includes(newSkill.trim())) {
        setSkills([...skills, newSkill.trim()]);
        setNewSkill('');
      } else {
        setNotification({
          type: 'error',
          message: 'This skill already exists'
        });
      }
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const addCredential = () => {
    if (newCredential.trim() && credentials.length < 5) {
      if (!credentials.includes(newCredential.trim())) {
        setCredentials([...credentials, newCredential.trim()]);
        setNewCredential('');
      } else {
        setNotification({
          type: 'error',
          message: 'This credential already exists'
        });
      }
    }
  };

  const removeCredential = (index) => {
    setCredentials(credentials.filter((_, i) => i !== index));
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        skills,
        credentials
      };
      
      await updateProfile(payload).unwrap();
      setNotification({
        type: 'success',
        message: 'Professional profile updated successfully!'
      });
      setTimeout(() => {
        router.push('/profile/professional');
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
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Edit Professional Profile</h1>
            <p className="text-gray-600 mt-1">Update your professional information</p>
          </div>
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Basic Information</h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  type="text"
                  name="title"
                  label="Professional Title"
                  placeholder="e.g., Risk Management Professional"
                  rules={{
                    maxLength: {
                      value: 100,
                      message: 'Title must be less than 100 characters'
                    }
                  }}
                />
                
                <FormField
                  type="text"
                  name="location"
                  label="Location"
                  placeholder="e.g., Mumbai, India"
                  rules={{
                    maxLength: {
                      value: 100,
                      message: 'Location must be less than 100 characters'
                    }
                  }}
                />
              </div>

              <FormField
                type="textarea"
                name="bio"
                label="Professional Bio"
                placeholder="Tell us about your professional background and expertise..."
                rows={4}
                rules={{
                  maxLength: {
                    value: 1000,
                    message: 'Bio must be less than 1000 characters'
                  }
                }}
              />
              <p className="text-sm text-gray-500 -mt-4">
                {methods.watch('bio')?.length || 0}/1000 characters
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Skills</h3>
            <p className="text-sm text-gray-600 mb-4">Add up to 10 skills that represent your expertise</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(index)}
                    className="ml-1 hover:text-blue-900"
                  >
                    <FaTimes size={12} />
                  </button>
                </span>
              ))}
            </div>

            {skills.length < 10 && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  placeholder="Add a skill..."
                  className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <FaPlus />
                </button>
              </div>
            )}
            
            {skills.length >= 10 && (
              <p className="text-sm text-yellow-600">Maximum 10 skills allowed</p>
            )}
          </div>

          {/* Credentials */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaCertificate className="text-gray-600" />
              Credentials & Certifications
            </h3>
            <p className="text-sm text-gray-600 mb-4">Add up to 5 professional credentials</p>
            
            <div className="space-y-2 mb-4">
              {credentials.map((credential, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                >
                  <span className="font-medium text-gray-800">{credential}</span>
                  <button
                    type="button"
                    onClick={() => removeCredential(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>

            {credentials.length < 5 && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCredential}
                  onChange={(e) => setNewCredential(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCredential())}
                  placeholder="e.g., FRM, CFA Level 2"
                  className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <button
                  type="button"
                  onClick={addCredential}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <FaPlus />
                </button>
              </div>
            )}
            
            {credentials.length >= 5 && (
              <p className="text-sm text-yellow-600">Maximum 5 credentials allowed</p>
            )}
          </div>

          {/* Social Links */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Social Links</h3>
            
            <div className="space-y-6">
              <div>
                <FormField
                  type="url"
                  name="socials.linkedin"
                  label="LinkedIn Profile"
                  placeholder="https://linkedin.com/in/username"
                  icon={<FaLinkedin />}
                  rules={{
                    pattern: {
                      value: /^https?:\/\/(www\.)?linkedin\.com\/in\/.+/,
                      message: 'Please enter a valid LinkedIn profile URL'
                    }
                  }}
                />
              </div>

              <div>
                <FormField
                  type="url"
                  name="socials.twitter"
                  label="Twitter Profile"
                  placeholder="https://twitter.com/username"
                  icon={<FaTwitter />}
                  rules={{
                    pattern: {
                      value: /^https?:\/\/(www\.)?(twitter|x)\.com\/.+/,
                      message: 'Please enter a valid Twitter/X profile URL'
                    }
                  }}
                />
              </div>

              <div>
                <FormField
                  type="url"
                  name="socials.website"
                  label="Personal Website"
                  placeholder="https://yourwebsite.com"
                  icon={<FaGlobe />}
                  rules={{
                    pattern: {
                      value: /^https?:\/\/.+\..+/,
                      message: 'Please enter a valid website URL'
                    }
                  }}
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
    </div>
  );
};

export default ProfessionalProfileEditPage;