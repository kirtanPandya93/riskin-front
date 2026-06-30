// components/quiz-builder/QuizInfoStep.jsx
'use client';

import React from 'react';
import FormField from '@/components/custom/base/fields/formField';

const QuizInfoStep = () => {
    // FormField uses useFormContext(), so no RHF hooks needed here explicitly

    return (
        <div className="space-y-5">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Quiz Information</h3>
            <FormField
                name="quizTitle"
                label="Quiz Title"
                type="text"
                placeholder="Type your quiz title here"
                rules={{ required: 'Quiz title is required.' }}
                // Add subLabel styling if needed
            />
            <FormField
                name="quizSummary"
                label="Quiz Summary"
                type="textarea"
                placeholder="Add a summary..."
                rows={4}
                subLabel="Add a summary of short text to prepare students for the quiz."
                // Add validation rules if needed
            />
        </div>
    );
};

// No props needed for this simple version
// QuizInfoStep.propTypes = {};

export default QuizInfoStep;