// components/CourseInstructorTab.jsx
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link'; // For social links
import { PiChalkboardTeacher, PiStudent, PiFacebookLogo, PiLinkedinLogo, PiTwitterLogo } from "react-icons/pi"; // Example icons

const CourseInstructorTab = ({ instructors = [], description }) => {

    const getSocialIcon = (platform) => {
        switch (platform.toLowerCase()) {
            case 'facebook': return <PiFacebookLogo />;
            case 'twitter': return <PiTwitterLogo />;
            case 'linkedin': return <PiLinkedinLogo />;
            default: return null; // Or a generic link icon
        }
    }

    return (
        // Use prose for consistent typography if desired
        <div className="prose prose-sm sm:prose-base max-w-none text-gray-700 prose-headings:text-gray-800 prose-headings:font-semibold">
            <h2 id="instructors">Your Instructors</h2>
            {description && <p className="lead text-gray-600">{description}</p>}

            {/* Instructor List */}
            <div className="mt-6 space-y-8 not-prose"> {/* Use not-prose to reset list styles */}
                {instructors.map((instructor) => (
                    <div key={instructor.id} className="flex flex-col sm:flex-row items-start gap-4 md:gap-6 p-4 border border-gray-200 rounded-lg bg-white shadow-sm">
                        {/* Avatar */}
                        <div className="flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32">
                             <Image
                                src={instructor.avatarUrl || '/team/team_placeholder.jpg'} // Provide a default avatar
                                alt={instructor.name}
                                width={128} // Match largest size (lg:w-32)
                                height={128}
                                className="rounded-full object-cover aspect-square"
                            />
                        </div>

                        {/* Info */}
                        <div className="flex-grow">
                            {/* Name */}
                            <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-1">
                                {instructor.name}
                            </h3>
                            {/* Title/Specialization & Stats */}
                             <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-2">
                                 {instructor.title && (
                                    <span className='font-medium text-[#00906D]'>{instructor.title}</span>
                                 )}
                                 {instructor.stats?.courses !== undefined && (
                                     <span className="inline-flex items-center gap-1"><PiChalkboardTeacher /> {instructor.stats.courses} Courses</span>
                                 )}
                                 {instructor.stats?.students !== undefined && (
                                     <span className="inline-flex items-center gap-1"><PiStudent /> {instructor.stats.students} Students</span>
                                 )}
                             </div>

                            {/* Bio */}
                            <p className="text-sm text-gray-600 whitespace-pre-line mb-3">
                                {instructor.bio || 'Instructor information coming soon.'}
                            </p>

                            {/* Social Links */}
                             {instructor.socials && Object.keys(instructor.socials).length > 0 && (
                                <div className="flex items-center gap-3">
                                    {Object.entries(instructor.socials).map(([platform, url]) => (
                                        url && ( // Render only if URL exists
                                             <a
                                                key={platform}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-[#00906D] transition-colors"
                                                aria-label={`${instructor.name}'s ${platform}`}
                                            >
                                                {React.cloneElement(getSocialIcon(platform) || <></>, { className: 'w-5 h-5' })}
                                            </a>
                                        )
                                    ))}
                                </div>
                             )}
                        </div>
                    </div>
                ))}

                {instructors.length === 0 && (
                    <p className="text-gray-500 py-4">Instructor details are not yet available.</p>
                 )}
            </div>
        </div>
    );
};

export default CourseInstructorTab;