"use client";
import React from 'react';
import Image from 'next/image';
import { getTeamMemberImage } from '@/utils/teamImageHelper';
import { FaLinkedin } from 'react-icons/fa';
// You can add social icons here if you plan to display them per instructor
// import { FaLinkedin, FaTwitter } from 'react-icons/fa';

const SingleInstructorDisplay = ({ instructor,courseData }) => {
    if (!instructor) return null;

    const imageSrc = getTeamMemberImage(instructor.profilePictureUrl || instructor.name);

    return (
        <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6 p-4 border border-gray-200 rounded-lg bg-white shadow-sm">
            {/* Avatar */}
            <div className="flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 mx-auto sm:mx-0 relative">
                <Image
                    src={imageSrc}
                    alt={instructor.name || 'Mentor'}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-full shadow-md"
                />
            </div>

            {/* Info */}
            <div className="flex-grow text-center sm:text-left">
                <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-0.5">
                    {instructor.name || 'Instructor Name'}
                </h3>
                <p className="text-sm text-[#00906D] font-medium mb-2">
                    {instructor.role || instructor.title || 'Instructor Role'}
                </p>
                
                {/* LinkedIn Connect Button */}
                {instructor.linkedIn && courseData?.courseOrigin==="riskinn" && (
                    <a
                        href={instructor.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 mb-3 bg-[#0077B5] hover:bg-[#005885] text-white text-sm font-medium rounded-md transition-colors duration-200 shadow-sm"
                    >
                        <FaLinkedin className="w-4 h-4" />
                        Connect on LinkedIn
                    </a>
                )}
                
                {/* Bio Points */}
                {instructor.bioPoints && instructor.bioPoints.length > 0 && (
                    <div className="prose prose-sm max-w-none text-gray-600 space-y-1 mb-2">
                        {instructor.bioPoints.map((point, i) => (
                            <p key={i} className="text-xs sm:text-sm leading-relaxed mb-0.5 last:mb-0">{point}</p>
                        ))}
                    </div>
                )}
                
                {/* Quote */}
                {instructor.quote && (
                    <blockquote className="mt-2 border-l-4 border-[#00906D]/50 pl-3 italic text-xs sm:text-sm text-gray-500">
                        {instructor.quote}
                    </blockquote>
                )}
            </div>
        </div>
    );
};


const InstructorProfile = ({ instructors, courseData, sectionTitle }) => {
    
    const instructorsArray = Array.isArray(instructors) ? instructors : (instructors ? [instructors] : []);

    if (!instructorsArray || instructorsArray.length === 0) {
        return (
            <section className="mb-8 p-6 rounded-lg bg-white border border-gray-200 shadow-sm">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">{sectionTitle}</h2>
                <p className="text-gray-500">Instructor details will be available soon.</p>
            </section>
        );
    }

    return (
        <section className="mb-8 p-6 rounded-lg bg-white border border-gray-200 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-5">{sectionTitle}</h2>
            <div className="space-y-6">
                {instructorsArray.map((inst, index) => (
                    <SingleInstructorDisplay key={inst._id || inst.id || index} instructor={inst} courseData={courseData}/>
                ))}
            </div>
        </section>
    );
};

export default InstructorProfile;
