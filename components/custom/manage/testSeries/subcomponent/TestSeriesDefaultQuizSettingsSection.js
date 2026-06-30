// components/test-series-builder/TestSeriesDefaultQuizSettingsSection.jsx
'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import { useFormContext, useWatch } from 'react-hook-form'; // Import useWatch
import FormField from '@/components/custom/base/fields/formField';


const TestSeriesDefaultQuizSettingsSection = ({ isOpen, onToggle }) => {
     const { control } = useFormContext();
     // Watch feedback mode to conditionally show attempts field
     const feedbackMode = useWatch({ control, name: 'defaultSettings.feedbackMode' });
     const feedbackOptions = [ /* ... same as QuizSettingsStep ... */ ];

    return (
        <div className='flex flex-col w-[100%] bg-white border border-gray-200 rounded-md shadow-sm'>
            {/* --- Header --- */}
                        <div
                            className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer border-b border-gray-200 bg-gray-50 rounded-t-md'
                            onClick={onToggle} aria-expanded={isOpen} aria-controls="ts-info-content"
                        >
                            <p className='text-lg font-semibold text-gray-800'>Default Quiz Settings</p>
                            <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </div>

            {/* --- Content --- */}
             {isOpen && (
                <div className='flex flex-col w-[100%] gap-5 p-5'>
                    <p className="text-sm text-gray-600 mb-3">Set default values for new quizzes added to this series. These can be overridden per quiz.</p>
                     {/* Mirror fields from QuizSettingsStep, but prefix name with 'defaultSettings.' */}
                     <FormField name="defaultSettings.timeLimitValue" label="Default Time Limit (Minutes)" type="number" /* ... */ />
                     <FormField name="defaultSettings.hideTimeDisplay" label="Hide Time Display by Default" type="checkbox" /* ... */ />
                     <FormField name="defaultSettings.feedbackMode" label="Default Feedback Mode" type="radioGroup" options={feedbackOptions} /* ... */ />
                     {feedbackMode === 'retry' && (
                        <FormField name="defaultSettings.attemptsAllowed" label="Default Attempts Allowed (Retry)" type="number" /* ... */ />
                     )}
                     <FormField name="defaultSettings.passingScorePercent" label="Default Passing Grade (%)" type="number" /* ... */ />

                </div>
             )}
        </div>
    );
};
TestSeriesDefaultQuizSettingsSection.propTypes = { isOpen: PropTypes.bool.isRequired, onToggle: PropTypes.func.isRequired };
export default TestSeriesDefaultQuizSettingsSection;