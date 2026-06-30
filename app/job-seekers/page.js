"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import {
    PiArrowRight, PiCheckCircleFill, PiBriefcase, PiUserFocus,
    PiCertificate, PiRocketLaunch, PiUserList, PiHeadset, PiChartLineUp, PiBinoculars
} from 'react-icons/pi';

import JobSeekerHeroImage from '../../public/homepage/hero-background.jpg';

const JobSeekerPage = () => {

    // Placeholder data adapted for Job Seekers
    const highlights = [
        { icon: <PiBinoculars />, text: 'Access Vetted Jobs' },
        { icon: <PiRocketLaunch />, text: 'Career Acceleration' },
        { icon: <PiUserFocus />, text: 'Showcase Your Skills' }
    ];

    const whatsIncluded = [
        'Targeted Interview Preparation Resources',
        'Access to Exclusive Job Listings from Top Firms',
        'Personalized Career Guidance & Mentorship Options',
        'Profile Creation to Highlight Your Expertise',
        'Skill Validation through FRM® Prep & Training'
    ];

    const primeFeatures = [
        { icon: <PiUserFocus />, title: 'Enhanced Profile Visibility', description: 'Create a detailed profile showcasing your FRM® certification status, completed Risk Inn training, skills, and experience to stand out to top recruiters.' },
        { icon: <PiCertificate />, title: 'Skill & Credential Validation', description: 'Highlight your verified credentials and Risk Inn course performance (where applicable), giving employers confidence in your qualifications.' },
        { icon: <PiHeadset />, title: 'Interview Support Tools', description: 'Prepare effectively with tailored interview question banks designed for Risk roles, competency assessment guides, and optional mock interview coaching.' },
        { icon: <PiBriefcase />, title: 'Targeted Job Matching', description: 'Connect with relevant opportunities matched to your profile, skills, and career aspirations within the Finance and Risk management sectors.' }
    ];

    // --- Add GSAP entrance animations here if desired ---
    // const sectionRef = useRef(null);
    // useGSAP(() => { ... }, { scope: sectionRef });

    return (
        <div /* ref={sectionRef} */ className="flex flex-col min-h-screen w-full bg-gray-50">

            {/* --- Banner Section --- */}
            <div className='page-banner bg-gradient-to-r from-[#00906D]/10 via-white to-[#00906D]/10 h-[30vh] md:h-[25vh] w-full flex flex-col justify-center items-center text-center shadow-sm'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    {/* Breadcrumbs */}
                    <div className='flex flex-row items-center justify-center gap-2 text-sm mb-2'>
                        <Link href="/" className='font-medium text-gray-600 hover:text-[#00906D]'>Home</Link>
                        <span className="text-gray-400">/</span>
                        <span className='font-semibold text-gray-800'>For Job Seekers</span>
                    </div>
                    {/* Title */}
                    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-1'>
                        Accelerate Your Risk Management Career
                    </h1>
                </div>
            </div>
            {/* --- End Banner Section --- */}

            {/* --- Main Content --- */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex-grow">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">

                    {/* --- Left Column (Main Content) --- */}
                    <div className="lg:col-span-2 space-y-10">

                        {/* Top Highlights Bar */}
                        <div className="bg-[#00906D]/10 border border-[#00906D]/20 rounded-lg p-6">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                                {highlights.map((item, index) => (
                                    <div key={index} className="flex flex-col items-center">
                                        <span className="text-[#00906D] text-3xl mb-2">
                                            {React.cloneElement(item.icon, { weight: "duotone" })}
                                        </span>
                                        <p className="text-sm font-semibold text-gray-800">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* What's Included */}
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">What&apos;s Included</h3>
                            <ul className="space-y-2">
                                {whatsIncluded.map((item, index) => (
                                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                        <PiCheckCircleFill className="w-4 h-4 text-[#00906D] flex-shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Prime Features */}
                        <div className="bg-[#00906D]/10 border border-[#00906D]/20 rounded-lg p-6 space-y-6">
                            <h3 className="text-xl font-semibold text-gray-800 mb-0">Key Features for Your Success</h3>
                            {primeFeatures.map((feature, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <span className="text-[#00906D] text-2xl mt-1 flex-shrink-0">
                                        {React.cloneElement(feature.icon, { weight: "duotone" })}
                                    </span>
                                    <div>
                                        <h4 className="text-md font-semibold text-gray-800 mb-1">{feature.title}</h4>
                                        <p className="text-sm text-gray-600">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 text-center lg:text-left">
                            {/* <Link href="/jobs" legacyBehavior> */}
                            <a
                                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-gray-800 text-white text-sm font-medium transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                            >
                                Browse Job Listings <PiArrowRight />
                            </a>
                            {/* </Link> */}
                        </div>

                    </div>
                    {/* --- End Left Column --- */}


                    {/* --- Right Column (Side Card) --- */}
                    <div className="lg:col-span-1 lg:sticky lg:top-24 self-start">
                        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-lg text-center">
                            <Image
                                src={JobSeekerHeroImage} // Use job seeker specific image
                                alt="Advance your Risk Career"
                                width={200}
                                height={180}
                                className="mx-auto mb-4 rounded-md object-contain" // Use object-contain if image isn't square/circular
                            />
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                Ready to Get Started?
                            </h3>
                            {/* <Link href="/signup" legacyBehavior> */}
                            <a className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-base font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 transform hover:scale-[1.02] active:scale-[0.98]">
                                Create Your Profile <PiArrowRight />
                            </a>
                            {/* </Link> */}
                        </div>
                    </div>
                    {/* --- End Right Column --- */}

                </div>
            </div>
            {/* --- End Main Content --- */}

        </div>
    );
};

export default JobSeekerPage;