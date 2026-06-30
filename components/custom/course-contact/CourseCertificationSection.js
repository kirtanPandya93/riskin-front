"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { PiCertificateDuotone, PiSealCheckFill, PiDownloadSimpleBold } from 'react-icons/pi';
import { getCertificateImage } from '@/utils/certificateHelper';

const defaultCertificateData = {
    recipientName: "Ayush Sharma", // Placeholder, should come from API or user context
    courseName: "Investment Banking Intensive Certification", // From courseData
    completionDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), // Dynamic or from courseData
    issuingOrganization: "Risk Inn",
    organizationLogoUrl: "/risk-inn-logo.jpeg", // Path to RiskInn logo (ensure this exists in /public)
    instructorName: "CA Yash Jain", // From courseData or a default
    instructorTitle: "Chief Faculty", // From courseData or a default
    // signatureImageUrl: "/signatures/sample-signature.png", // Placeholder path (ensure this exists or use a text signature)
    certificateId: `RI-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`
};

const CourseCertificationSection = ({
    title = "Industry Recognized Certification",
    courseTitle,
    courseId, // Add courseId prop to identify the course
    certificate,
    certificateData = defaultCertificateData, // Use default if no data passed
    cheifFaculty = "Mr. Ripul Dutt",
    isLoading = false // Add a loading state if data is fetched async
}) => {
    const sectionRef = useRef(null);
    const certificateRef = useRef(null);
    
    // Check if we have a real certificate image for this course
    const realCertificateImage = getCertificateImage(courseId);

    if (isLoading) {
        return (
            <section ref={sectionRef} className="py-12 md:py-16 bg-white text-black">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="h-8 w-3/4 max-w-md mx-auto bg-white rounded animate-pulse mb-4"></div>
                    <div className="aspect-[1.414/1] max-w-xl mx-auto bg-white rounded-lg shadow-2xl animate-pulse"></div>
                </div>
            </section>
        );
    }

    const data = certificateData || defaultCertificateData;

    return (
        <section ref={sectionRef} className="py-12 md:py-16  text-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="section-title-cert text-2xl md:text-3xl font-bold mb-10 md:mb-12 relative inline-block pb-2 text-black">
                    {title}
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-transparent via-[#00E676] to-transparent"></span>
                </h2>

                {realCertificateImage ? (
                    // Display the real certificate image if it exists
                    <div className="relative aspect-[1.414/1] max-w-xl mx-auto rounded-lg shadow-2xl overflow-hidden">
                        <Image 
                            src={realCertificateImage} 
                            alt={`${courseTitle} Certificate`}
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                ) : (
                    // Display the default generated certificate if no real certificate exists
                    <div
                        ref={certificateRef}
                        className="relative aspect-[1.414/1] max-w-xl mx-auto bg-white text-gray-800 rounded-lg shadow-2xl p-4 sm:p-6 md:p-8 border-2 md:border-4 border-gray-300 overflow-hidden"
                        style={{ perspective: '1000px' }} // For 3D hover effect
                    >
                        {/* Ornate Border Elements - using pseudo-elements or SVGs would be more complex but possible */}
                        <div className="absolute top-1 left-1 right-1 bottom-1 sm:top-2 sm:left-2 sm:right-2 sm:bottom-2 border-2 border-gray-400/50 rounded-md"></div>
                        <div className="absolute top-2 left-2 right-2 bottom-2 sm:top-4 sm:left-4 sm:right-4 sm:bottom-4 border border-gray-300/60 rounded-sm"></div>

                        {/* Certificate Content */}
                        <div className="relative z-10 flex flex-col items-center h-full justify-between py-2 sm:py-0">
                            {data.organizationLogoUrl && (
                                <div className='h-[50px] w-[50px] sm:h-[70px] sm:w-[70px] md:h-[100px] md:w-[100px] relative flex-shrink-0'>
                                <Image src={data.organizationLogoUrl} alt={`${data.issuingOrganization} Logo`} fill className="object-contain mb-1 md:mb-4" />
                                </div>
                            )}
                            <p className="text-[10px] sm:text-xs md:text-xs uppercase tracking-widest text-gray-500 mb-1">Certificate of Completion</p>
                            <p className="text-xs sm:text-sm md:text-sm text-gray-600 mb-2">This certificate is proudly presented to</p>

                            <h1 className="text-base sm:text-xl md:text-3xl font-[cursive] text-[#005642] my-2 md:my-3 px-2 sm:px-4 py-1 border-b-2 border-t-2 border-dotted border-[#00906D]/50 inline-block text-center">
                                {data.recipientName || "Recipient Name"}
                            </h1>

                            <p className="text-[10px] sm:text-xs md:text-sm text-gray-600 mb-1 md:mb-4 max-w-md mx-auto leading-relaxed px-2 text-center">
                                For successfully completing the course
                                <span className="font-semibold text-[#007A5B] block mt-0.5">&ldquo;{courseTitle || "Course Name Here"}&rdquo;</span>
                                by {data.issuingOrganization}.
                            </p>

                            <div className="w-full border-t border-gray-200 my-2 md:my-4"></div>

                            <div className="flex flex-col sm:flex-row justify-between items-center w-full text-[10px] sm:text-xs mt-auto pt-2 gap-3 sm:gap-0">
                                <div className="text-center sm:text-left">
                                    {data.signatureImageUrl ? (
                                        <Image src={data.signatureImageUrl} alt={`${cheifFaculty} Signature`} width={100} height={40} objectFit="contain" />
                                    ) : (
                                        <div className="h-8 sm:h-10 w-20 sm:w-24 border-b border-gray-400 mx-auto sm:mx-0"></div>
                                    )}
                                    <p className="font-semibold mt-1 text-[10px] sm:text-xs">{cheifFaculty || "Instructor Name"}</p>
                                    <p className="text-gray-500 text-[9px] sm:text-xs">{data.instructorTitle || "Instructor Title"}</p>
                                </div>
                                <div className="text-center sm:text-right">
                                    <p className="font-semibold text-[10px] sm:text-xs">{data.completionDate || "Date of Completion"}</p>
                                    <p className="text-gray-500 text-[9px] sm:text-xs">Date Issued</p>
                                </div>
                            </div>

                            {/* Gold Seal */}
                            <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6">
                                <PiSealCheckFill className="w-8 h-8 sm:w-10 sm:h-10 md:w-16 md:h-16 text-yellow-500 opacity-80 transform rotate-[-15deg]" />
                            </div>
                            {/* Sample Watermark (Optional) */}
                            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl sm:text-6xl md:text-8xl font-bold text-gray-500/30 opacity-50 transform rotate-[-20deg] select-none pointer-events-none">
                                SAMPLE
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CourseCertificationSection;