"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import Link from 'next/link';
import Logo from "../../../../public/risk-inn-logo.jpeg"; 
import { FaAngleDown, FaArrowRight, FaRegBookmark, FaRegUser, FaRegQuestionCircle } from 'react-icons/fa';
import { IoHomeOutline } from 'react-icons/io5';
import { PiBookOpenUserLight, PiBookOpenText } from 'react-icons/pi';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { RxHamburgerMenu } from "react-icons/rx";
import { usePathname, useRouter } from 'next/navigation';
import { clearLocalStorage, getFromLocalStorage } from '@/utils/localStorageUtils'; 
import InitialsAvatar from '../../base/avatar/InitialsAvatar'; 
import { sendGAEvent } from '@/utils/gtag'; 
import { IoIosLogOut } from 'react-icons/io';

const Header = ({ setIsSidebarOpen }) => {
    const router = useRouter();
    const [openDropdown, setOpenDropdown] = useState(null);
    const pathname = usePathname();

    const navItems = [
        {
            name: 'Hire & Be Hired',
            dropdown: [
                { name: 'Submit your candidacy', href: 'https://bit.ly/candidate-information-risk-global', gaLabel: 'Submit Candidacy (Hire)' },
                { name: 'Hire Top Talent', href: '/recruiters', gaLabel: 'Hire Top Talent' },
                { name: 'Model Governance Stats in Mumbai', href: 'https://www.linkedin.com/jobs/view/4164131721/', gaLabel: 'Job: Model Governance Mumbai' },
                { name: 'Credit, Market Risk Analytics in Kuwait', href: 'https://www.linkedin.com/posts/global-careers-club-at-risk-inn_riskmanagement-creditrisk-marketrisk-activity-7295882443755028492-JmYa/?', gaLabel: 'Job: Risk Analytics Kuwait' },
                { name: 'Market Risk Analytics at Big4', href: 'https://www.linkedin.com/posts/global-careers-club-at-risk-inn_marketrisk-riskmanagement-analyticsjobs-activity-7282716641082101760-Msk2/?', gaLabel: 'Job: Market Risk Big4' },
                { name: 'Market Risk at State Street', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7280649686472888321/', gaLabel: 'Job: Market Risk State Street' },
                { name: 'Career Counselling', href: 'https://bit.ly/3Bzyd4W', gaLabel: 'Career Counselling (Hire)' }
            ]
        },
        {
            name: 'Corporate Solutions',
            href: '/corporate-training-solutions'
        },
        {
            name: 'Career Accelerator',
            dropdown: [
                { name: 'Champions Career Counselling', href: 'https://topmate.io/riskinnofficial/1403814', gaLabel: 'Champions Career Counselling' },
                { name: 'Interview Playbook', href: 'https://topmate.io/riskinnofficial/1292730', gaLabel: 'Interview Playbook' },
                { name: 'FRM Pathway Counselling', href: 'https://topmate.io/riskinnofficial/1408853', gaLabel: 'FRM Pathway Counselling (Career Accel)' },
                { name: 'FRM 1:1 Live Mentoring', href: '/courses-contact/ace-frm-2025-guided', gaLabel: 'FRM 1:1 Live Mentoring (Career Accel)' },
                { name: 'Investment Banking Intensive (IBI) Certification Program', href: '/courses-contact/investment-banking-intensive-certification-summer-bootcamp', gaLabel: 'Investment Banking Intensive (IBI) Certification' },
                { name: 'Credit Risk Modeling Certificate ( Excel and Python )', href: '/courses-contact/credit-risk-modelling-bootcamp', gaLabel: 'Master Credit Risk' },
                { name: 'Market Risk Modeling Certificate (Excel and Python)', href: '/courses-contact/market-risk-bootcamp-excel-python', gaLabel: 'Master Market Risk' },
                { name: 'Master Quant Finance', href: '/courses-contact/deep-quant-finance', gaLabel: 'Master Quant Finance' },
                { name: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel', href: '/courses-contact/icaap-ilaap-irrbb-excel', gaLabel: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel' },
            ]
        },
        {
            name: 'FRM Prep', // Combined FRM Dropdown
            type: 'multi-column-dropdown', // Custom type to identify this dropdown
            columns: [
                {
                    title: 'FRM Part I',
                    gaCategoryPrefix: 'FRM Part I', // For GA event category
                    links: [
                        { name: 'FRM 1 Guided Prep', href: '/courses-contact/frm-guided-classes', gaLabel: 'FRM 1 Guided Prep' },
                        { name: 'FRM 1 Live Course', href: '/courses-contact/frm-classes', gaLabel: 'FRM 1 Live Course' },
                        { name: 'Foundation of Risk Management', href: '/courses/view/frm1-foundations', gaLabel: 'FRM 1 Foundations Course' }, // Example internal link
                        { name: 'Quantitative Analysis', href: '/courses/view/frm1-quant', gaLabel: 'FRM 1 Quant Course' },
                        { name: 'Financial Markets & Products', href: '/courses/view/frm1-fmp', gaLabel: 'FRM 1 FMP Course' },
                        { name: 'Valuation & Risk Models', href: '/courses/view/frm1-vrm', gaLabel: 'FRM 1 VRM Course' },
                        { name: 'FRM I Integrated Test Series', href: '/test-series/frm1', gaLabel: 'FRM 1 Test Series' },
                    ]
                },
                {
                    title: 'FRM Part II',
                    gaCategoryPrefix: 'FRM Part II', // For GA event category
                    links: [
                        { name: 'FRM 2 Pathway Counselling', href: 'https://topmate.io/riskinnofficial/1408853', gaLabel: 'FRM 2 Pathway Counselling' },
                        { name: 'FRM 2 1:1 Live Mentoring', href: 'https://form.jotform.com/duttripul7/Certification-Mentorship-student', gaLabel: 'FRM 2 1:1 Live Mentoring' },
                        { name: 'FRM 2 Live Group Mentoring', href: 'https://topmate.io/riskinnofficial/1408974', gaLabel: 'FRM 2 Live Group Mentoring' },
                        { name: 'Market Risk Measurement & Management', href: '/courses/view/frm2-market-risk', gaLabel: 'FRM 2 Market Risk Course' },
                        { name: 'Credit Risk Measurement & Management', href: '/courses/view/frm2-credit-risk', gaLabel: 'FRM 2 Credit Risk Course' },
                        { name: 'Operational Risk & Resilience', href: '/courses/view/frm2-operational-risk', gaLabel: 'FRM 2 OpRisk Course' },
                        { name: 'Liquidity & Treasury Risk', href: '/courses/view/frm2-liquidity-risk', gaLabel: 'FRM 2 Liquidity Risk Course' },
                        { name: 'Risk Management & Investment Management', href: '/courses/view/frm2-investment-risk', gaLabel: 'FRM 2 Investment Risk Course' },
                        { name: 'FRM 2 Integrated Test Series', href: '/test-series/frm2', gaLabel: 'FRM 2 Test Series' },
                    ]
                }
            ]
        },
        {
            name:'IB',
            dropdown: [
                { name: 'Investment Banking Intensive (IBI) Certification Program', href: '/courses-contact/investment-banking-intensive-certification-summer-bootcamp', gaLabel: 'Investment Banking Intensive (IBI) Certification' },
                { name: 'Self Paced Learning', href: '/courses-contact/investment-banking-intensive-certification-summer-bootcamp', gaLabel: 'Self Paced Learning' }
            ]
        },
        {
            name:'Risk Management',
            dropdown: [
                { name: 'Market Risk Modeling Certificate (Excel and Python)', href: '/courses-contact/market-risk-bootcamp-excel-python', gaLabel: 'Market Risk' },
                { name: 'Credit Risk Modeling Certificate ( Excel and Python )', href: '/courses-contact/credit-risk-modelling-bootcamp', gaLabel: 'Credit Risk' },
                { name: 'Risk & AI', href: '/courses-contact/garp-risk-and-ai-exam-prep', gaLabel: 'Risk & AI' },
                { name: 'Climate Risk ', href: '#', gaLabel: 'Climate Risk ' },
                { name: 'Deep Quant Finance (DQF) Certificate', href: '/courses-contact/deep-quant-finance', gaLabel: 'Deep Quant Finance' },
                { name: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel', href: '/courses-contact/icaap-ilaap-irrbb-excel', gaLabel: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel' },
            ]
        },
        {
            name: 'Timed Testing',
            dropdown: [
                { name: 'FRM 1 Mock Test with Ranking', href: '/login', gaLabel: 'Test: FRM 1 Mock Ranked' },
                { name: 'FRM 2 Mock Test with Ranking', href: '/login', gaLabel: 'Test: FRM 2 Mock Ranked' },
                { name: 'RAI Mock Test with Ranking', href: '/login', gaLabel: 'Test: RAI Mock Ranked' },
                { name: 'SCR Mock Test with Ranking', href: '/login', gaLabel: 'Test: SCR Mock Ranked' }
            ]
        },
        {
            name:'About Us',
            href: '/about-us'
        },
    ];

    const profileMenuItems = [
        // { name: 'Dashboard', icon: <IoHomeOutline />, path: '/profile?type=dashboard', gaLabel: 'Profile Dashboard' },
        { name: 'My Profile', icon: <FaRegUser />, path: '/profile?type=my-profile', gaLabel: 'Profile My Profile' },
        // { name: 'Enrolled Courses', icon: <PiBookOpenUserLight />, path: '/profile?type=courses', gaLabel: 'Profile Enrolled Courses' },
        // { name: 'Wishlist', icon: <FaRegBookmark />, path: '/profile?type=wishlist', gaLabel: 'Profile Wishlist' },
        // { name: 'My Quiz Attempts', icon: <FaRegQuestionCircle />, path: '/profile?type=quizzes', gaLabel: 'Profile Quiz Attempts' },
        // { name: 'Order History', icon: <MdOutlineShoppingCart />, path: '/profile?type=orders', gaLabel: 'Profile Order History' }
    ];


    const sizeClasses = {
        sm: 'h-8 w-8 text-xs',
        md: 'h-9 w-9 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
        '3xl': 'h-32 w-32 text-3xl font-bold',
    };

    const handleNavLinkClick = (gaLabel, category = 'Header Desktop Nav') => {
        sendGAEvent({
            action: 'navigate',
            category: category,
            label: gaLabel,
        });
        setOpenDropdown(null); // Close dropdown on click
    };
    
    const handleProfileLinkClick = (gaLabel) => {
        sendGAEvent({
            action: 'navigate',
            category: 'Header Profile Dropdown',
            label: gaLabel,
        });
        setOpenDropdown(null); // Close dropdown on click
    };

    const handleGetStartedClick = () => {
        sendGAEvent({
            action: 'click',
            category: 'Header CTA',
            label: 'Get Started Button',
        });
    };
     const handleLogoutClick = () => {
        sendGAEvent({
            action: 'click',
            category: 'Header Profile Dropdown',
            label: 'Logout Button',
        });
        clearLocalStorage();
        router.push('/');
        setOpenDropdown(null);
    };


    return (
        <>
            { !pathname.startsWith('/courses/content') && !pathname.startsWith('/superadmin') &&  !pathname.startsWith('/test-series/') && (
                <header className="sticky top-0 z-50 w-full  md:backdrop-blur-md md:shadow-md">
                    <div className="mx-auto flex h-16 md:justify-center justify-between items-center px-4 sm:px-6 lg:px-8 gap-10">
                        <div className="flex-shrink-0">
                            <Link href="/" className="flex items-center" onClick={() => handleNavLinkClick('Logo Click', 'Header Logo')}>
                                <Image src={Logo} alt='Risk inn Logo' height={55} width={55} priority={true} className='rounded-md' />
                            </Link>
                        </div>
                        <nav className="hidden md:flex items-center justify-center">
                            <div className="flex items-center space-x-1 rounded-full bg-gray-800/80 px-3 shadow-md"> {/* Darker pill, added shadow */}
                                {navItems.map((item) => (
                                    <div
                                        key={item.name}
                                        className="relative py-1.5"
                                        onMouseEnter={() => (item.dropdown || item.columns) && setOpenDropdown(item.name)}
                                        onMouseLeave={() => (item.dropdown || item.columns) && setOpenDropdown(null)}
                                    >
                                        {item.href ? (
                                            <Link
                                                href={item.href}
                                                className="flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium text-gray-200 transition-colors hover:bg-gray-700/70 hover:text-white"
                                                onClick={() => handleNavLinkClick(item.gaLabel || item.name)}
                                            >
                                                {item.name}
                                            </Link>
                                        ) : (
                                            <button
                                                className="flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium text-gray-200 transition-colors hover:bg-gray-700/70 hover:text-white focus:outline-none"
                                                onClick={() => (item.dropdown || item.columns) && setOpenDropdown(openDropdown === item.name ? null : item.name)} // Toggle on click
                                            >
                                                {item.name}
                                                {(item.dropdown || item.columns) && (
                                                    <FaAngleDown
                                                        className={`transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''}`}
                                                    />
                                                )}
                                            </button>
                                        )}

                                        {/* Single Column Dropdown */}
                                        {item.dropdown && openDropdown === item.name && (
                                            <div className="absolute left-1/2 top-full z-[100] pt-2 w-64 -translate-x-1/2 transform animate-fadeIn">
                                                <div className="overflow-hidden rounded-md bg-white shadow-xl ">
                                                    <div className="py-1">
                                                        {item.dropdown.map((subItem) => (
                                                            <Link
                                                                key={subItem.name}
                                                                href={subItem.href || '#'}
                                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#00906D]"
                                                                onClick={() => handleNavLinkClick(subItem.gaLabel || subItem.name, `Header ${item.name} Dropdown`)}
                                                            >
                                                                {subItem.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Multi-Column Dropdown (FRM Prep) */}
                                        {item.type === 'multi-column-dropdown' && openDropdown === item.name && (
                                            <div className="absolute left-1/2 top-full z-[100] pt-2 w-max max-w-3xl -translate-x-1/2 transform animate-fadeIn">
                                                <div className="overflow-hidden rounded-md bg-white shadow-lg ">
                                                    <div className="flex p-4 gap-6">
                                                        {item.columns.map((column) => (
                                                            <div key={column.title} className="w-60"> {/* Fixed width for each column */}
                                                                <h3 className="mb-2 px-2 text-sm font-semibold text-[#00906D]">
                                                                    {column.title}
                                                                </h3>
                                                                <ul className="space-y-1">
                                                                    {column.links.map((link) => (
                                                                        <li key={link.name}>
                                                                            <Link
                                                                                href={link.href || '#'}
                                                                                className="block rounded px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#00906D]"
                                                                                onClick={() => handleNavLinkClick(link.gaLabel || link.name, `Header ${column.gaCategoryPrefix} Dropdown`)}
                                                                            >
                                                                                {link.name}
                                                                            </Link>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </nav>

                        {/* Desktop Right Side: Action Button & Profile */}
                        <div className="hidden md:flex items-center gap-4">
                            {!getFromLocalStorage('authToken') ? (
                                <Link
                                    href="/join"
                                    className="flex items-center gap-2 rounded-full bg-[#00906D] px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#00906D]/70 focus:ring-offset-2 focus:ring-offset-gray-800"
                                    onClick={handleGetStartedClick}
                                >
                                    Get Started
                                    <FaArrowRight />
                                </Link>
                            ) : (
                                <div
                                    className='relative'
                                    onMouseEnter={() => setOpenDropdown('Profile')}
                                    onMouseLeave={() => setOpenDropdown(null)}
                                >
                                    {getFromLocalStorage('profilePic') ? (
                                        <Image src={getFromLocalStorage('profilePic')} alt='profilePic' width={36} height={36} className={`${sizeClasses.md} rounded-full object-cover border-2 border-gray-400 hover:border-[#00906D]`} priority={true} />
                                    ) : (
                                        <InitialsAvatar name={getFromLocalStorage('name')} size="md" />
                                    )}

                                    {openDropdown === 'Profile' && (
                                        <div className="absolute right-0 top-full z-[100] pt-2 w-64 origin-top-right transform animate-fadeIn">
                                            <div className="overflow-hidden rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                                                <div className="border-b border-gray-200 px-4 py-3">
                                                    <div className='flex items-center gap-3'>
                                                        {getFromLocalStorage('profilePic') ? (
                                                            <Image src={getFromLocalStorage('profilePic')} alt='profilePic' width={36} height={36} className={`${sizeClasses.md} rounded-full object-cover`} priority={true} />
                                                        ) : (
                                                            <InitialsAvatar name={getFromLocalStorage('name')} size="md" />
                                                        )}
                                                        <div>
                                                            <p className='text-sm font-semibold text-gray-900'>{getFromLocalStorage('name')}</p>
                                                            <Link href="/profile" onClick={() => handleProfileLinkClick('View Profile')} className='text-xs font-semibold text-[#00906D] hover:underline'>
                                                                View Profile
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='py-1'>
                                                    {profileMenuItems.map((item) => (
                                                        <Link
                                                            href={item.path || '#'}
                                                            key={item.name}
                                                            className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#00906D]'
                                                            onClick={() => handleProfileLinkClick(item.gaLabel || item.name)}
                                                        >
                                                            <span className="text-gray-500">{item.icon}</span>
                                                            {item.name}
                                                        </Link>
                                                    ))}
                                                    <Link
                                                        href="/test-series/enrolled"
                                                        className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#00906D]'
                                                        onClick={() => handleProfileLinkClick('My Test Series')}
                                                    >
                                                        <span className="text-gray-500"><PiBookOpenText /></span>
                                                        My Test Series
                                                    </Link>
                                                    <button
                                                        onClick={handleLogoutClick}
                                                        className='flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 hover:text-red-700'
                                                    >
                                                        <IoIosLogOut className="text-red-600" /> {/* Example icon for logout */}
                                                        Logout
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="flex items-center md:hidden">
                            <button
                                onClick={() => {
                                    setIsSidebarOpen(true);
                                    sendGAEvent({ action: 'click', category: 'Header Mobile', label: 'Hamburger Menu Open' });
                                }}
                                className="inline-flex items-center justify-center rounded-md p-1.5 text-white bg-[#0000006d]  border focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                                aria-controls="mobile-menu"
                                aria-expanded="false"
                            >
                                <span className="sr-only">Open main menu</span>
                                <RxHamburgerMenu className="block h-6 w-6 " aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    <style jsx global>{`
                        @keyframes fadeIn {
                            from { opacity: 0; transform: translateY(-10px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                        .animate-fadeIn {
                            animation: fadeIn 0.2s ease-out forwards;
                        }
                    `}</style>
                </header>
            )}
        </>
    );
}

export default Header;

