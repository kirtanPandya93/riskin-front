"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoClose } from 'react-icons/io5';
import Logo from "../../../../public/risk-inn-logo.jpeg";
import SidebarAccordionItem from '../../base/accordian/SidebarAccordionItem';
import SidebarBanner from "../../../../public/homepage/adBanner/main_banner.jpeg"

const sideBarContent = [
    {
        type: 'dropdown',
        id: 'cerv1', // Changed placeholder IDs for unique keys
        title: 'Hire & Be Hired',
        isMultiple: true,
        detail: [
            { type: 'lesson', id: 'cerv1_1', title: 'Submit your candidacy', isMultiple: false, href: 'https://bit.ly/candidate-information-risk-global' }, // Added href
            { type: 'lesson', id: 'cerv1_2', title: 'Hire Top Talent', isMultiple: false, href: '/recruiters' }, // Added href
            { type: 'lesson', id: 'cerv1_3', title: 'Model Governance Stats in Mumbai', isMultiple: false, href: "https://www.linkedin.com/jobs/view/4164131721/" }, // Added href
            { type: 'lesson', id: 'cerv1_4', title: 'Credit, Market Risk Analytics in Kuwait', isMultiple: false, href: 'https://www.linkedin.com/posts/global-careers-club-at-risk-inn_riskmanagement-creditrisk-marketrisk-activity-7295882443755028492-JmYa/?' }, // Added href
            { type: 'lesson', id: 'cerv1_5', title: 'Market Risk Analytics at Big4', isMultiple: false, href: 'https://www.linkedin.com/posts/global-careers-club-at-risk-inn_marketrisk-riskmanagement-analyticsjobs-activity-7282716641082101760-Msk2/?' }, // Added href
            { type: 'lesson', id: 'cerv1_6', title: 'Market Risk at State Street', isMultiple: false, href: 'https://www.linkedin.com/feed/update/urn:li:activity:7280649686472888321/' }, // Added href
            { type: 'lesson', id: 'cerv1_7', title: 'Career Counselling', isMultiple: false, href: 'https://bit.ly/3Bzyd4W' } // Added href
        ]
    },
    {
        type: 'module',
        id: 'cerv2',
        title: 'Career Accelerator',
        isMultiple: true,
        detail: [
            { type: 'lesson', id: 'cerv2_1', title: 'Champions Career Counselling', isMultiple: false, href: 'https://topmate.io/riskinnofficial/1403814' }, // Added href
            { type: 'lesson', id: 'cerv2_2', title: 'Interview Playbook', isMultiple: false, href: 'https://topmate.io/riskinnofficial/1292730' }, // Added href
            { type: 'lesson', id: 'cerv2_3', title: 'FRM Pathway Counselling', isMultiple: false, href: 'https://topmate.io/riskinnofficial/1408853' }, // Added href
            { type: 'lesson', id: 'cerv2_4', title: 'FRM 1:1 Live Mentoring', isMultiple: false, href: '/courses-contact/ace-frm-2025-guided' }, 
            { type: 'lesson', id: 'cerv2_5', title: 'Investment Banking Intensive (IBI) Certification Program', isMultiple: false, href: '/courses-contact/investment-banking-intensive-certification-summer-bootcamp' }, 
            { type: 'lesson', id: 'cerv2_6', title: 'Credit Risk Modeling Certificate ( Excel and Python )', isMultiple: false, href: '/courses-contact/credit-risk-modelling-bootcamp' }, 
            { type: 'lesson', id: 'cerv2_7', title: 'Market Risk Modeling Certificate (Excel and Python)', isMultiple: false, href: '/courses-contact/market-risk-bootcamp-excel-python' }, 
            { type: 'lesson', id: 'cerv2_8', title: 'Master Quant Finance', isMultiple: false, href: '/courses-contact/deep-quant-finance' }, 
            { type: 'lesson', id: 'cerv2_9', title: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel', isMultiple: false, href: '/courses-contact/icaap-ilaap-irrbb-excel' }
        ]
    },
    {
        type: 'module',
        id: 'cerv3',
        title: 'FRM I',
        isMultiple: true,
        detail: [
            { type: 'lesson', id: 'cerv3_3', title: 'FRM 1 Guided Prep', isMultiple: false, href: '/courses-contact/frm-guided-classes' }, // Added href
            { type: 'lesson', id: 'cerv3_4', title: 'FRM 1 Live Course', isMultiple: false, href: '/courses-contact/frm-classes' }, // Added href
            { type: 'lesson', id: 'cerv3_5', title: 'Foundation of Risk Management', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv3_6', title: 'Quantitative Analysis', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv3_7', title: 'Financial Markets & Products', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv3_8', title: 'Valuation & Risk Models', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv3_9', title: 'FRM I Integrated Test Series', isMultiple: false, href: '#' } // Added href
        ]
    },
    {
        type: 'module',
        id: 'cerv4',
        title: 'FRM II',
        isMultiple: true,
        detail: [
            { type: 'lesson', id: 'cerv4_1', title: 'FRM 2 Pathway Counselling', isMultiple: false, href: 'https://topmate.io/riskinnofficial/1408853' }, // Added href
            { type: 'lesson', id: 'cerv4_2', title: 'FRM 2 1:1 Live Mentoring', isMultiple: false, href: 'https://form.jotform.com/duttripul7/Certification-Mentorship-student' }, // Added href
            { type: 'lesson', id: 'cerv4_3', title: 'FRM 2 Live Group Mentoring', isMultiple: false, href: 'https://topmate.io/riskinnofficial/1408974' }, // Added href
            { type: 'lesson', id: 'cerv4_4', title: 'Market Risk Measurement & Management', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv4_5', title: 'Credit Risk Measurement & Management', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv4_6', title: 'Operational Risk & Resilience', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv4_7', title: 'Liquidity & Treasury Risk', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv4_8', title: 'Risk Management & Investment Management', isMultiple: false, href: '#' }, // Added href
            { type: 'lesson', id: 'cerv4_9', title: 'FRM 2 Integrated Test Series', isMultiple: false, href: '#' } // Added href
        ]
    },
    {
        type: 'module',
        id: 'cerv5',
        title: 'IB',
        isMultiple: true,
        detail: [
            { type: 'lesson', id: 'cerv5_1', title: 'Investment Banking Intensive (IBI) Certification Program', isMultiple: false, href: '/courses-contact/investment-banking-intensive-certification-summer-bootcamp' },
            { type: 'lesson', id: 'cerv5_2', title: 'Self Paced Learning ', isMultiple: false, href: '/courses-contact/investment-banking-intensive-certification-summer-bootcamp' }
        ]
    },
    {
        type: 'module',
        id: 'cerv6',
        title: 'Risk Management',
        isMultiple: true,
        detail: [
            { type: 'lesson', id: 'cerv6_1', title: 'Market Risk Modeling Certificate (Excel and Python)', isMultiple: false, href: '/courses-contact/market-risk-bootcamp-excel-python' },
            { type: 'lesson', id: 'cerv6_2', title: 'Credit Risk Modeling Certificate ( Excel and Python )', isMultiple: false, href: '/courses-contact/credit-risk-modelling-bootcamp' },
            { type: 'lesson', id: 'cerv6_3', title: 'Risk & AI', isMultiple: false, href: '/courses-contact/garp-risk-and-ai-exam-prep' },
            { type: 'lesson', id: 'cerv6_4', title: 'Climate Risk', isMultiple: false, href: '#' },
            { type: 'lesson', id: 'cerv6_5', title: 'Deep Quant Finance (DQF) Certificate', isMultiple: false, href: '/courses-contact/deep-quant-finance' },
            { type: 'lesson', id: 'cerv6_6', title: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel', isMultiple: false, href: '/courses-contact/icaap-ilaap-irrbb-excel' }
        ]
    },
    {
        type: 'module',
        id: 'cerv7',
        title: 'Timed Testing',
        isMultiple: true,
        detail: [
            { type: 'lesson', id: 'cerv7_1', title: 'FRM 1 Mock Test with Ranking', isMultiple: false, href: '/login' },
            { type: 'lesson', id: 'cerv7_2', title: 'FRM 2 Mock Test with Ranking ', isMultiple: false, href: '/login' },
            { type: 'lesson', id: 'cerv7_3', title: 'RAI Mock Test with Ranking', isMultiple: false, href: '/login' },
            { type: 'lesson', id: 'cerv7_4', title: 'SCR Mock Test with Ranking', isMultiple: false, href: '/login' }
        ]
    },
    {
        type: 'module',
        id: 'cerv8',
        title: 'About Us',
        isMultiple: false,
        href:'/about-us'
    },
];

const MobileSidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {

    // Function to close sidebar - pass this down
    const handleClose = () => setIsSidebarOpen(false);

    return (
        // Overlay with transition based on isSidebarOpen prop
        <div className={`fixed inset-0 z-[1000] transition-opacity duration-300 ease-in-out ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose}></div>

            {/* Sidebar Panel with transition */}
            {/* Adjust width percentages and max-width as needed */}
            <div className={`fixed top-0 left-0 flex flex-col w-[85%] sm:w-[70%] md:w-[50%] lg:w-[35%] max-w-md h-full bg-white shadow-xl transition-transform duration-300 ease-in-out transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {/* Header */}
                <div className='flex flex-row w-full justify-between items-center p-4 border-b border-gray-200 flex-shrink-0'>
                    <Link href="/" onClick={handleClose}>
                        {/* Ensure Logo path is correct */}
                        <Image src={Logo} alt='Riskinn Logo' height={45} width={120} objectFit="contain" priority={true} className='cursor-pointer' />
                    </Link>
                    <button className='text-gray-500 hover:text-gray-800 text-2xl p-1' onClick={handleClose} aria-label="Close menu">
                        <IoClose />
                    </button>
                </div>

                {/* Scrollable Menu Content */}
                <div className="flex-grow overflow-y-auto">

                    <Link href="/corporate-training-solutions"  onClick={handleClose} className="flex items-center px-4 rounded-md">
                        <Image src={SidebarBanner} alt='Riskinn Logo' priority={true} className='rounded-md' />
                    </Link>
                    {/* Map over your exact sideBarContent */}
                    {sideBarContent.map((item) => (
                        <SidebarAccordionItem
                            key={item.id || item.title} // Use unique ID from data
                            item={item}
                            onLinkClick={handleClose} // Pass close handler
                        />
                    ))}

                    {/* Optional: Add direct links like Login/Signup here */}
                    <div className="border-t border-gray-200 mt-auto p-4 space-y-3"> {/* Use mt-auto to push down */}
                        <Link href="/login" onClick={handleClose} className="block text-md font-medium text-gray-700 hover:text-[#00906D]">Log In</Link>
                        <Link href="/signup" onClick={handleClose} className="block text-md font-medium text-gray-700 hover:text-[#00906D]">Sign Up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MobileSidebar;