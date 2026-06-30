// app/(protected)/profile/student/page.js
"use client"
import React from 'react';
import { useRouter } from 'next/navigation';
import { 
  FaGraduationCap, FaEdit, FaCalendar, FaClock, FaLanguage,
  FaBullseye, FaBriefcase, FaUniversity, FaBookOpen,
  FaChartLine, FaVideo, FaFileAlt, FaDesktop, FaUsers
} from 'react-icons/fa';
import { MdSchool } from 'react-icons/md';
import { useGetProfileQuery } from '@/app/lib/redux/features/profile/profileApiSlice';

const StudentProfilePage = () => {
  const router = useRouter();
  const { data: profileResponse, isLoading } = useGetProfileQuery();
  const profileData = profileResponse?.data;

  // Redirect if not a student
  if (!isLoading && profileData?.basic?.role !== 'student') {
    router.push('/profile/dashboard');
    return null;
  }

  if (isLoading) {
    return (
      <div className="p-4 lg:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-40 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const student = profileData?.student || {};
  const hasStudentInfo = student.targetExams?.length > 0 || 
    student.learningGoals?.length > 0 || 
    student.currentOccupation;

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const contentTypeIcons = {
    'Video': FaVideo,
    'Text': FaFileAlt,
    'Interactive': FaDesktop,
    'Practice Tests': FaFileAlt,
    'Live Sessions': FaUsers
  };

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Learning Profile</h1>
          <p className="text-gray-600 mt-1">Your personalized learning preferences and goals</p>
        </div>
        <button
          onClick={() => router.push('/profile/student/edit')}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <FaEdit size={16} />
          <span>Edit Profile</span>
        </button>
      </div>

      {!hasStudentInfo ? (
        // Empty State
        <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaGraduationCap size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Set Up Your Learning Profile
            </h3>
            <p className="text-gray-600 mb-6">
              Tell us about your learning goals and preferences to get personalized recommendations.
            </p>
            <button
              onClick={() => router.push('/profile/student/edit')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <FaEdit size={16} />
              <span>Complete Learning Profile</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Exam Goals */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaBullseye className="text-gray-600" />
              Target Exams
            </h3>
            
            {student.targetExams?.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {student.targetExams.map((exam, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg font-medium"
                    >
                      {exam}
                    </span>
                  ))}
                </div>
                
                {student.examDates?.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-600">Scheduled Dates:</p>
                    {student.examDates.map((examDate, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-800">{examDate.exam}</span>
                        <span className="text-sm text-gray-600 flex items-center gap-1">
                          <FaCalendar size={12} />
                          {formatDate(examDate.targetDate)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500">No target exams set</p>
            )}
          </div>

          {/* Learning Goals */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaChartLine className="text-gray-600" />
              Learning Goals
            </h3>
            
            {student.learningGoals?.length > 0 ? (
              <div className="space-y-3">
                {student.learningGoals.map((goal, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-green-700">{index + 1}</span>
                    </div>
                    <p className="text-gray-700">{goal}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No learning goals set</p>
            )}
          </div>

          {/* Background Information */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <MdSchool className="text-gray-600" />
              Background
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaBriefcase className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Current Occupation</p>
                  <p className="font-medium text-gray-800">
                    {student.currentOccupation || 'Not specified'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <FaClock className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Experience</p>
                  <p className="font-medium text-gray-800">
                    {student.yearsOfExperience || 0} years
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <FaGraduationCap className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Education Level</p>
                  <p className="font-medium text-gray-800">
                    {student.educationLevel || 'Not specified'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <FaUniversity className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Institution</p>
                  <p className="font-medium text-gray-800">
                    {student.institutionName || 'Not specified'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Preferences */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaBookOpen className="text-gray-600" />
              Learning Preferences
            </h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Preferred Study Time</p>
                <p className="font-medium text-gray-800 flex items-center gap-2">
                  <FaClock className="text-gray-400" />
                  {student.learningPreferences?.preferredStudyTime || 'Not set'}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-1">Daily Study Hours</p>
                <p className="font-medium text-gray-800">
                  {student.learningPreferences?.averageStudyHours || 0} hours/day
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-1">Preferred Language</p>
                <p className="font-medium text-gray-800 flex items-center gap-2">
                  <FaLanguage className="text-gray-400" />
                  {student.preferredLanguage || 'English'}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-2">Content Preferences</p>
                <div className="flex flex-wrap gap-2">
                  {student.learningPreferences?.preferredContentType?.map((type, index) => {
                    const Icon = contentTypeIcons[type] || FaFileAlt;
                    return (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm"
                      >
                        <Icon size={14} />
                        {type}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentProfilePage;