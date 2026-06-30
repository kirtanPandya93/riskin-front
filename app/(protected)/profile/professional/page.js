// app/(protected)/profile/professional/page.js
"use client"
import React from 'react';
import { useRouter } from 'next/navigation';
import { 
  FaBriefcase, FaMapMarkerAlt, FaLinkedin, FaTwitter, 
  FaGlobe, FaEdit, FaCertificate, FaGraduationCap,
  FaLink, FaQuoteLeft
} from 'react-icons/fa';
import { useGetProfileQuery } from '@/app/lib/redux/features/profile/profileApiSlice';

const ProfessionalProfilePage = () => {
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
              {[1, 2, 3].map(i => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const professional = profileData?.professional || {};
  const hasProfessionalInfo = professional.title || professional.bio || 
    (professional.skills && professional.skills.length > 0) ||
    (professional.credentials && professional.credentials.length > 0);

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Professional Profile</h1>
          <p className="text-gray-600 mt-1">Showcase your professional background</p>
        </div>
        <button
          onClick={() => router.push('/profile/professional/edit')}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <FaEdit size={16} />
          <span>Edit Profile</span>
        </button>
      </div>

      {!hasProfessionalInfo ? (
        // Empty State
        <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaBriefcase size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Complete Your Professional Profile
            </h3>
            <p className="text-gray-600 mb-6">
              Add your professional information to help others understand your expertise and background.
            </p>
            <button
              onClick={() => router.push('/profile/professional/edit')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <FaEdit size={16} />
              <span>Add Professional Info</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Basic Professional Info */}
          <div className="bg-white rounded-xl shadow-sm border mb-6">
            <div className="p-6 lg:p-8">
              <div className="flex items-start gap-6">
                <div className="hidden sm:block p-3 bg-green-100 rounded-lg">
                  <FaBriefcase size={24} className="text-green-600" />
                </div>
                <div className="flex-1">
                  {professional.title && (
                    <h2 className="text-xl font-semibold text-gray-800">{professional.title}</h2>
                  )}
                  {professional.location && (
                    <p className="flex items-center gap-2 text-gray-600 mt-1">
                      <FaMapMarkerAlt size={16} />
                      {professional.location}
                    </p>
                  )}
                  {professional.bio && (
                    <div className="mt-4">
                      <div className="flex items-start gap-2">
                        <FaQuoteLeft className="text-gray-300 mt-1" size={16} />
                        <p className="text-gray-700 leading-relaxed">{professional.bio}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Skills & Credentials */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Skills */}
            {professional.skills && professional.skills.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <FaGraduationCap className="text-gray-600" />
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {professional.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Credentials */}
            {professional.credentials && professional.credentials.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <FaCertificate className="text-gray-600" />
                    Credentials
                  </h3>
                  <div className="space-y-3">
                    {professional.credentials.map((credential, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded">
                          <FaCertificate className="text-green-600" size={16} />
                        </div>
                        <span className="font-medium text-gray-800">{credential}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Social Links */}
          {(professional.socials?.linkedin || professional.socials?.twitter || professional.socials?.website) && (
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="p-6 lg:p-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaLink className="text-gray-600" />
                  Social Links
                </h3>
                <div className="space-y-3">
                  {professional.socials.linkedin && (
                    <a
                      href={professional.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className="p-2 bg-blue-100 rounded">
                        <FaLinkedin className="text-blue-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                          LinkedIn Profile
                        </p>
                        <p className="text-sm text-gray-600 truncate">
                          {professional.socials.linkedin}
                        </p>
                      </div>
                    </a>
                  )}

                  {professional.socials.twitter && (
                    <a
                      href={professional.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className="p-2 bg-sky-100 rounded">
                        <FaTwitter className="text-sky-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 group-hover:text-sky-600 transition-colors">
                          Twitter Profile
                        </p>
                        <p className="text-sm text-gray-600 truncate">
                          {professional.socials.twitter}
                        </p>
                      </div>
                    </a>
                  )}

                  {professional.socials.website && (
                    <a
                      href={professional.socials.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className="p-2 bg-gray-100 rounded">
                        <FaGlobe className="text-gray-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 group-hover:text-green-600 transition-colors">
                          Personal Website
                        </p>
                        <p className="text-sm text-gray-600 truncate">
                          {professional.socials.website}
                        </p>
                      </div>
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProfessionalProfilePage;