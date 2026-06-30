// components/CourseOverviewTab.jsx
import React from 'react';
import { PiCheckCircleFill } from 'react-icons/pi'; // Checkmark icon

const CourseOverviewTab = ({ course }) => {
    // Use dummy content if course data isn't fully populated yet
    const description = course?.longDescription || "Detailed course description will appear here. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\n\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
    const outcomes = course?.learningOutcomes || [
        "Placeholder learning outcome one.",
        "Placeholder learning outcome two.",
        "Placeholder: Master key concepts.",
        "Placeholder: Apply practical skills.",
        "Placeholder: Prepare for certification.",
        "Placeholder: Enhance career prospects.",
    ];

    return (
        // Add prose for typography styling from @tailwindcss/typography
        <div className="prose prose-sm sm:prose-base max-w-none text-gray-700 prose-headings:text-gray-800 prose-headings:font-semibold prose-a:text-[#00906D] hover:prose-a:text-[#00906D]/80">
            {/* Course Description */}
            <h2 id="course-description">Course Description</h2>
            {/* Render paragraphs correctly from newline characters */}
            <div className="whitespace-pre-line">{description}</div>

            {/* Learning Outcomes */}
            <h2 id="learning-outcomes" className="mt-6">What Will I Learn From This Course?</h2>
            <p>Key skills and knowledge you will acquire upon completing this course:</p>
            {/* Two-column list for outcomes */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 not-prose list-none p-0 mt-4"> {/* Use not-prose to reset list style */}
                {outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                        <PiCheckCircleFill className="w-4 h-4 text-[#00906D] flex-shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CourseOverviewTab;