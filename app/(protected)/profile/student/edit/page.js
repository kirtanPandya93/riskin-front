// app/(protected)/profile/student/edit/page.js
"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { 
  FaSave, FaArrowLeft, FaSpinner, FaPlus, FaTimes,
  FaGraduationCap, FaCalendar, FaBook, FaClock
} from 'react-icons/fa';
import { 
  useGetProfileQuery, 
  useUpdateStudentProfileMutation 
} from '@/app/lib/redux/features/profile/profileApiSlice';
import FormField from '@/components/custom/base/fields/formField';
import Select from 'react-select';

const StudentProfileEditPage = () => {
  const router = useRouter();
  const { data: profileResponse, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateStudentProfileMutation();
  
  const profileData = profileResponse?.data;
  const [targetExams, setTargetExams] = useState([]);
  const [examDates, setExamDates] = useState([]);
  const [learningGoals, setLearningGoals] = useState([]);
  const [newGoal, setNewGoal] = useState('');
  const [notification, setNotification] = useState(null);

  const methods = useForm({
    defaultValues: {
      preferredLanguage: '',
      currentOccupation: '',
      yearsOfExperience: 0,
      educationLevel: '',
      institutionName: '',
      learningPreferences: {
        preferredStudyTime: '',
        averageStudyHours: 1,
        preferredContentType: []
      }
    }
  });

  const { control, setValue, watch } = methods;

  // Redirect if not a student
  useEffect(() => {
    if (!isLoading && profileData?.basic?.role !== 'student') {
      router.push('/profile/dashboard');
    }
  }, [isLoading, profileData, router]);

  useEffect(() => {
    if (profileData?.student) {
      const student = profileData.student;
      
      // Set form values
      methods.reset({
        preferredLanguage: student.preferredLanguage || 'English',
        currentOccupation: student.currentOccupation || '',
        yearsOfExperience: student.yearsOfExperience || 0,
        educationLevel: student.educationLevel || '',
        institutionName: student.institutionName || '',
        learningPreferences: {
          preferredStudyTime: student.learningPreferences?.preferredStudyTime || '',
          averageStudyHours: student.learningPreferences?.averageStudyHours || 1,
          preferredContentType: student.learningPreferences?.preferredContentType || []
        }
      });
      
      // Set other state
      setTargetExams(student.targetExams || []);
      setLearningGoals(student.learningGoals || []);
      
      // Set exam dates with proper format
      const formattedExamDates = (student.examDates || []).map(ed => ({
        exam: ed.exam || ed,
        targetDate: ed.targetDate || ''
      }));
      setExamDates(formattedExamDates);
    }
  }, [profileData, methods]);

  const examOptions = [
    { value: 'FRM-Part-1', label: 'FRM Part 1' },
    { value: 'FRM-Part-2', label: 'FRM Part 2' },
    { value: 'CFA-Level-1', label: 'CFA Level 1' },
    { value: 'CFA-Level-2', label: 'CFA Level 2' },
    { value: 'CFA-Level-3', label: 'CFA Level 3' },
    { value: 'PRM', label: 'PRM' },
    { value: 'CQF', label: 'CQF' },
    { value: 'Other', label: 'Other' }
  ];

  const educationLevelOptions = [
    { value: 'High School', label: 'High School' },
    { value: 'Bachelor', label: "Bachelor's Degree" },
    { value: 'Master', label: "Master's Degree" },
    { value: 'PhD', label: 'PhD' },
    { value: 'Professional', label: 'Professional Certification' },
    { value: 'Other', label: 'Other' }
  ];

  const studyTimeOptions = [
    { value: 'Early Morning', label: 'Early Morning (5-8 AM)' },
    { value: 'Morning', label: 'Morning (8-12 PM)' },
    { value: 'Afternoon', label: 'Afternoon (12-5 PM)' },
    { value: 'Evening', label: 'Evening (5-9 PM)' },
    { value: 'Night', label: 'Night (9 PM-12 AM)' },
    { value: 'Late Night', label: 'Late Night (12-5 AM)' }
  ];

  const contentTypeOptions = [
    { value: 'Video', label: 'Video Lectures' },
    { value: 'Text', label: 'Text/Reading Materials' },
    { value: 'Interactive', label: 'Interactive Content' },
    { value: 'Practice Tests', label: 'Practice Tests' },
    { value: 'Live Sessions', label: 'Live Sessions' }
  ];

  const languageOptions = [
    { value: 'English', label: 'English' },
    { value: 'Hindi', label: 'Hindi' },
    { value: 'Spanish', label: 'Spanish' },
    { value: 'French', label: 'French' }
  ];

  const addLearningGoal = () => {
    if (newGoal.trim() && learningGoals.length < 5) {
      setLearningGoals([...learningGoals, newGoal.trim()]);
      setNewGoal('');
    }
  };

  const removeLearningGoal = (index) => {
    setLearningGoals(learningGoals.filter((_, i) => i !== index));
  };

  const handleTargetExamsChange = (selectedOptions) => {
    const exams = selectedOptions ? selectedOptions.map(opt => opt.value) : [];
    setTargetExams(exams);
    
    // Update exam dates based on selected exams
    const currentExamDates = [...examDates];
    
    // Add new exam dates for newly selected exams
    exams.forEach(exam => {
      if (!currentExamDates.find(ed => ed.exam === exam)) {
        currentExamDates.push({ exam, targetDate: '' });
      }
    });
    
    // Remove exam dates for deselected exams
    const filteredExamDates = currentExamDates.filter(ed => exams.includes(ed.exam));
    setExamDates(filteredExamDates);
  };

  const updateExamDate = (exam, date) => {
    setExamDates(examDates.map(ed => 
      ed.exam === exam ? { ...ed, targetDate: date } : ed
    ));
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        targetExams,
        examDates: examDates.filter(ed => ed.targetDate),
        learningGoals
      };
      
      await updateProfile(payload).unwrap();
      setNotification({
        type: 'success',
        message: 'Learning profile updated successfully!'
      });
      setTimeout(() => {
        router.push('/profile/student');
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

  if (isLoading || profileData?.basic?.role !== 'student') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <FaSpinner className="animate-spin text-green-600" size={32} />
      </div>
    );
  }

  // Helper function to get value for react-select
  const getSelectValue = (value, options) => {
    if (!value) return null;
    return options.find(opt => opt.value === value) || null;
  };

  // Helper function for multi-select values
  const getMultiSelectValue = (values, options) => {
    if (!values || !Array.isArray(values)) return [];
    return values.map(val => options.find(opt => opt.value === val)).filter(Boolean);
  };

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
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Edit Learning Profile</h1>
            <p className="text-gray-600 mt-1">Customize your learning preferences and goals</p>
          </div>
        </div>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          {/* Target Exams */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaBook className="text-gray-600" />
              Target Exams
            </h3>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Your Target Exams
              </label>
              <Select
                isMulti
                options={examOptions}
                value={getMultiSelectValue(targetExams, examOptions)}
                onChange={handleTargetExamsChange}
                placeholder="Choose exams you're preparing for"
                className="react-select-container"
                classNamePrefix="react-select"
              />
            </div>

            {/* Exam Dates */}
            {/* {targetExams.length > 0 && (
              <div className="space-y-4">
                <p className="text-sm font-medium text-gray-700">Set Target Dates</p>
                {targetExams.map(exam => {
                  const examDate = examDates.find(ed => ed.exam === exam);
                  return (
                    <div key={exam} className="flex items-center gap-4">
                      <span className="w-32 text-sm font-medium">{exam}</span>
                      <input
                        type="date"
                        value={examDate?.targetDate || ''}
                        onChange={(e) => updateExamDate(exam, e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      />
                    </div>
                  );
                })}
              </div>
            )} */}
          </div>

          {/* Learning Goals */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Learning Goals</h3>
            <p className="text-sm text-gray-600 mb-4">Add up to 5 learning goals</p>
            
            <div className="space-y-2 mb-4">
              {learningGoals.map((goal, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-800">{goal}</span>
                  <button
                    type="button"
                    onClick={() => removeLearningGoal(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>

            {learningGoals.length < 5 && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLearningGoal())}
                  placeholder="e.g., Complete FRM Part 1 by May 2025"
                  className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <button
                  type="button"
                  onClick={addLearningGoal}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <FaPlus />
                </button>
              </div>
            )}
          </div>

          {/* Background Information */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Background Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                type="text"
                name="currentOccupation"
                label="Current Occupation"
                placeholder="e.g., Risk Analyst, Student"
              />
              
              <FormField
                type="number"
                name="yearsOfExperience"
                label="Years of Experience"
                placeholder="0"
                min={0}
                max={50}
              />
              
              {/* Education Level - Custom Controller */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Education Level
                </label>
                <Controller
                  name="educationLevel"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={educationLevelOptions}
                      value={getSelectValue(field.value, educationLevelOptions)}
                      onChange={(selected) => field.onChange(selected?.value || '')}
                      placeholder="Select your education level"
                      className="react-select-container"
                      classNamePrefix="react-select"
                    />
                  )}
                />
              </div>
              
              <FormField
                type="text"
                name="institutionName"
                label="Institution Name"
                placeholder="e.g., Mumbai University"
              />
            </div>
          </div>

          {/* Learning Preferences */}
          <div className="bg-white rounded-xl shadow-sm border p-6 lg:p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Learning Preferences</h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Preferred Study Time - Custom Controller */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Study Time
                  </label>
                  <Controller
                    name="learningPreferences.preferredStudyTime"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={studyTimeOptions}
                        value={getSelectValue(field.value, studyTimeOptions)}
                        onChange={(selected) => field.onChange(selected?.value || '')}
                        placeholder="When do you prefer to study?"
                        className="react-select-container"
                        classNamePrefix="react-select"
                      />
                    )}
                  />
                </div>
                
                <FormField
                  type="number"
                  name="learningPreferences.averageStudyHours"
                  label="Daily Study Hours"
                  placeholder="1"
                  min={1}
                  max={24}
                />
              </div>
              
              {/* Preferred Content Type - Custom Controller */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Content Types
                </label>
                <Controller
                  name="learningPreferences.preferredContentType"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      isMulti
                      options={contentTypeOptions}
                      value={getMultiSelectValue(field.value, contentTypeOptions)}
                      onChange={(selected) => {
                        const values = selected ? selected.map(item => item.value) : [];
                        field.onChange(values);
                      }}
                      placeholder="Select your preferred learning formats"
                      className="react-select-container"
                      classNamePrefix="react-select"
                    />
                  )}
                />
              </div>
              
              {/* Preferred Language - Custom Controller */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Language
                </label>
                <Controller
                  name="preferredLanguage"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={languageOptions}
                      value={getSelectValue(field.value, languageOptions)}
                      onChange={(selected) => field.onChange(selected?.value || '')}
                      placeholder="Select language"
                      className="react-select-container"
                      classNamePrefix="react-select"
                    />
                  )}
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

export default StudentProfileEditPage;