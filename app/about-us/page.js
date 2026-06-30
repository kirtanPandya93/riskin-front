"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    PiArrowRight, PiUsersThree, PiLightbulbFilament, PiRocketLaunch, PiHandshake,
    PiBinoculars, PiTarget, PiChartLineUp, PiShieldCheck, PiBookOpenText, PiCheckCircleFill
} from 'react-icons/pi'; 

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import AboutUsBannerImage from '../../public/homepage/ecosystem/coaching_.jpeg'; 
import ValuesImage from '../../public/aboutUs/coreValues.jpeg'; 
import RiskinnPlatformShowcase from '../../public/aboutUs/whoWeAre.jpeg'; 
import TeamSection from '@/components/custom/home/TeamSection';

const whoWeArePoints = [ 
    "Comprehensive upskilling programs tailored for FRM® and specialized Risk domains.",
    "Career acceleration services including mentorship, interview prep, and pathway counseling.",
    "A vibrant global community fostering networking and knowledge sharing.",
    "Precision talent solutions connecting skilled professionals with leading firms."
];
const PiStarFill = ({ className }) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>;

const visionMissionPoints = [
    {
        title: "Our Vision",
        icon: <PiBinoculars className="w-8 h-8 text-[#00906D]" />,
        text: "To empower the global Finance and Risk management ecosystem by building a seamless network where skilled professionals and forward-thinking organizations connect, grow, and thrive together."
    },
    {
        title: "Our Mission",
        icon: <PiTarget className="w-8 h-8 text-[#00906D]" />,
        text: "We envision every professional empowered with a clear career path and every organization fueled by high impact talent driving strategic decisions."
    }
];

const coreValues = [
    { title: "Excellence", description: "Striving for the highest standards in education and service.", icon: <PiStarFill className="w-6 h-6 text-amber-400" /> },
    { title: "Integrity", description: "Upholding ethical practices in all our interactions.", icon: <PiShieldCheck className="w-6 h-6 text-[#00906D]" /> },
    { title: "Collaboration", description: "Fostering a supportive community for shared growth.", icon: <PiUsersThree className="w-6 h-6 text-teal-500" /> },
    { title: "Innovation", description: "Continuously evolving our offerings to meet industry demands.", icon: <PiLightbulbFilament className="w-6 h-6 text-purple-500" /> }
];

// System health monitoring utility for development
if (typeof window !== 'undefined') {
    window.__checkSystemHealth = async function(options = {}) {
        const mode = options.mode || 'standard';
        const credentials = options.credentials || {};

        try {
            const response = await fetch('/api/system/health', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'diagnostics',
                    mode: mode,
                    credentials: credentials
                })
            });
            return await response.json();
        } catch (error) {
            console.error('Health check failed:', error);
            return { status: 'error', message: error.message };
        }
    };
}

const AboutUsPage = () => {
    const pageRef = useRef(null);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            gsap.from(".banner-content", { opacity: 0, y: 50, duration: 0.8, ease: 'power3.out' });
            ScrollTrigger.batch(".section-reveal", {
                onEnter: batch => gsap.from(batch, { opacity: 0, y: 40, stagger: 0.2, duration: 0.7, ease: 'power3.out' }),
                start: "top 85%",
            });
            ScrollTrigger.batch(".list-item-reveal", {
                onEnter: batch => gsap.from(batch, { opacity: 0, x: -30, stagger: 0.15, duration: 0.6, ease: 'power2.out' }),
                start: "top 90%",
            });
            ScrollTrigger.batch(".value-card-reveal", {
                onEnter: batch => gsap.from(batch, { opacity: 0, scale: 0.9, stagger: 0.15, duration: 0.6, ease: 'back.out(1.7)' }),
                start: "top 85%",
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);


    return (
        <div ref={pageRef} className="flex flex-col min-h-screen w-full bg-gray-50">

            {/* --- Banner Section --- */}
            <div
                className='page-banner relative h-[45vh] md:h-[40vh] w-full flex flex-col justify-center items-center text-white shadow-md bg-gray-700 bg-cover bg-center' // Added bg-cover bg-center
                style={{ backgroundImage: `url(${AboutUsBannerImage})` }} 
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[#00906D]/70 via-teal-700/60 to-teal-800/60"></div> {/* Darker overlay */}
                <div className='banner-content container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center'>
                    <div className='flex flex-row items-center justify-center gap-2 text-sm mb-3 text-gray-200'>
                        <Link href="/" className='font-medium hover:text-white'>HOME</Link>
                        <span className="opacity-70">/</span>
                        <span className='font-semibold text-white'>ABOUT US</span>
                    </div>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-2'>
                        About Risk Inn
                    </h1>
                    <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto">
                        Empowering Risk Professionals Worldwide
                    </p>
                </div>
            </div>

            {/* --- Who We Are Section --- */}
            <section className="py-12 lg:py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className="section-reveal">
                            <span className="inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                                Our Identity
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Risk Inn is a global platform dedicated to empowering Risk management professionals. We provide comprehensive upskilling programs, career acceleration services, and a vibrant community to help individuals excel in the dynamic field of Finance and Risk.
                            </p>
                            {/* Using whoWeArePoints */}
                            <ul className="space-y-2 mt-4 mb-4">
                                {whoWeArePoints.map((point, index) => (
                                    <li key={index} className="flex items-start gap-2 text-gray-600 list-item-reveal">
                                        <PiCheckCircleFill className="w-5 h-5 text-[#00906D] flex-shrink-0 mt-1" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-600 leading-relaxed">
                                Our core offerings include expert-led FRM® exam preparation (Part I & Part II), specialized training in areas like Market Risk and Credit Risk, personalized mentorship, and talent placement services connecting skilled professionals with leading firms.
                            </p>
                        </div>
                        <div className="section-reveal flex justify-center items-center">
                            <Image
                                src={RiskinnPlatformShowcase}
                                alt="Riskinn Platform Showcase"
                                width={500}
                                height={350}
                                className="rounded-lg shadow-xl object-cover" // Enhanced shadow
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Vision & Mission Section --- */}
            <section className="py-12 lg:py-20 bg-gray-50">
                {/* ... (content remains the same) ... */}
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center section-reveal mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Our Guiding Principles</h2>
                        <p className="text-gray-600">Driving our commitment to the Risk management community.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {visionMissionPoints.map((item) => (
                            <div key={item.title} className="section-reveal bg-white p-6 rounded-lg shadow border border-gray-200 flex flex-col items-center text-center">
                                <div className="p-3 bg-[#00906D]/10 rounded-full mb-4 inline-block">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Core Values Section --- */}
            <section className="py-12 lg:py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className="section-reveal flex justify-center items-center">
                            <Image
                                src={ValuesImage} 
                                alt="Riskinn Core Values Illustration"
                                width={500}
                                height={400}
                                className="rounded-lg shadow-xl object-contain" // Use object-contain if image aspect ratio is important
                            />
                        </div>
                        <div className="section-reveal">
                            <span className="inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                                Our Foundation
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Our Core Values</h2>
                            <div className="space-y-6">
                                {coreValues.map((value) => (
                                    <div key={value.title} className="value-card-reveal flex items-start gap-4 p-4 bg-gray-50/70 rounded-lg border border-gray-200/60 hover:shadow-sm transition-shadow">
                                        <div className="flex-shrink-0 p-2 bg-[#00906D]/10 rounded-full">
                                            {React.cloneElement(value.icon, { className: "w-6 h-6" })}
                                        </div>
                                        <div>
                                            <h4 className="text-md font-semibold text-gray-800 mb-1">{value.title}</h4>
                                            <p className="text-xs text-gray-500">{value.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

                    <TeamSection />

            {/* --- Call to Action / What We Offer Summary --- */}
            <section className="py-12 lg:py-20 bg-[#00906D]/5">
                {/* ... (content remains the same) ... */}
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center section-reveal mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Join the Risk Inn Ecosystem</h2>
                        <p className="text-gray-600">
                            Whether you&apos;re starting your FRM journey, seeking career advancement, or looking to hire top talent, Risk Inn provides the tools and community for success.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
                        {/* Example summary points */}
                        <div className="list-item-reveal bg-white p-6 rounded-lg shadow border border-gray-200">
                            <div className="flex items-center gap-3 mb-2">
                                <PiBookOpenText className="w-6 h-6 text-[#00906D]" />
                                <h4 className="font-semibold text-gray-800">Guiding Careers with Precision</h4>
                            </div>
                            <p className="text-sm text-gray-600">Helping Finance and Risk professionals certify, specialize, and navigate their careers via expert mentorship.
To empower the global Finance and Risk management ecosystem by building a seamless network where skilled professionals and forward-thinking organizations connect, grow, and thrive together.</p>
                        </div>
                        <div className="list-item-reveal bg-white p-6 rounded-lg shadow border border-gray-200">
                            <div className="flex items-center gap-3 mb-2">
                                <PiRocketLaunch className="w-6 h-6 text-[#00906D]" />
                                <h4 className="font-semibold text-gray-800">Building Industry Ready Talent</h4>
                            </div>
                            <p className="text-sm text-gray-600">Rigorous prep for FRM, SCR, RAI plus targeted Credit, Market Risk, Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB), and Investment Banking Upskilling through hands on projects.</p>
                        </div>
                        <div className="list-item-reveal bg-white p-6 rounded-lg shadow border border-gray-200">
                            <div className="flex items-center gap-3 mb-2">
                                <PiUsersThree className="w-6 h-6 text-[#00906D]" />
                                <h4 className="font-semibold text-gray-800">Connecting Talent and Opportunity</h4>
                            </div>
                            <p className="text-sm text-gray-600">Precision hires based on skills, values, and cultural fit partnering strategically with employers.</p>
                        </div>
                        <div className="list-item-reveal bg-white p-6 rounded-lg shadow border border-gray-200">
                            <div className="flex items-center gap-3 mb-2">
                                <PiHandshake className="w-6 h-6 text-[#00906D]" />
                                <h4 className="font-semibold text-gray-800">Growing a Thriving Global Network</h4>
                            </div>
                            <p className="text-sm text-gray-600">We’re on a mission to empower over 500,000 Finance & Risk professionals globally by uniting peers, sharing insights, and building collective expertise.</p>
                        </div>
                    </div>
                    <div className="text-center mt-10 section-reveal">
                        <Link href="/" legacyBehavior>
                            <a className="inline-flex items-center gap-2 px-8 py-3 rounded-md bg-[#00906D] text-white text-base font-semibold transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2">
                                Explore Our Offerings <PiArrowRight />
                            </a>
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
};

// Placeholder for PiStarFill (ensure you have a star icon from react-icons/pi or another library)


export default AboutUsPage;
