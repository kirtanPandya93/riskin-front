import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaTwitter, FaInstagram } from 'react-icons/fa'; 
import { PiArrowRight } from "react-icons/pi"; 
import { usePathname } from 'next/navigation';

const Footer = () => {
    const currentYear = new Date().getFullYear(); 

    const pathname = usePathname();

    const linksColumn1 = [
        { name: 'FRM® Part I Live', href: '/courses-contact/ace-frm-2025-live' },
        { name: 'Investment Banking Intensive (IBI) Certification Program', href: '/courses-contact/investment-banking-intensive-certification-summer-bootcamp' },
        { name: 'Deep Quant Finance', href: '/courses-contact/deep-quant-finance' },
        { name: 'Market Risk Modeling Certificate (Excel and Python) ', href: '/courses-contact/market-risk-bootcamp-excel-python' },
    ];

    const linksColumn2 = [
        { name: 'Credit Risk Modeling Certificate ( Excel and Python ) ', href: '/courses-contact/credit-risk-modelling-bootcamp' },
        // { name: 'Specialized Training', href: '/training' },
        { name: 'Resources/Blog', href: '/research' },
        { name: 'About Us', href: '/about-us' },
        // { name: 'Contact Us', href: '/contact' },
    ];

    const socialLinks = [
        // { name: 'Facebook', icon: <FaFacebookF />, href: '#' }, // Add actual URLs
        { name: 'LinkedIn', icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/company/riskinn/' },
        { name: 'Twitter', icon: <FaTwitter />, href: '#' },
        { name: 'Instagram', icon: <FaInstagram />, href: 'https://www.instagram.com/riskinnofficial/' },
        { name: 'Youtube', icon: <FaYoutube />, href: 'https://www.youtube.com/@RiskInnGCC' },
    ];

    const bottomLinks = [
        { name: 'Cookies', href: '/privacy-policy' },
        { name: 'Privacy', href: '/privacy-policy' },
        { name: 'Terms', href: '/privacy-policy' },
    ];

    return (
        <>
            {
                !pathname.startsWith('/profile') && !pathname.startsWith('/courses/content') && !pathname.startsWith('/superadmin') && !pathname.startsWith('/test-series') 
                &&

                <footer className={`bg-white text-gray-800 rounded-t-lg shadow-lg mt-16 ${pathname.startsWith('/courses-contact') && 'pb-[40px]'}`}> 
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

                            {/* Column 1: Contact Info */}
                            <div className="md:col-span-4 lg:col-span-3">
                                <h3 className="text-sm font-semibold uppercase text-gray-500 tracking-wider mb-4">
                                    Contact Us
                                </h3>
                                <address className="text-sm text-gray-600 not-italic space-y-2">
                                    <p>
                                        Risk Inn Pvt. Ltd.<br />
                                    </p>
                                    <p>
                                        <a
                                            href="tel:+91 885 970 2673" // Add actual phone number
                                            className="inline-block px-2 py-1 rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 hover:text-[#00906D] transition-colors"
                                        >
                                            +91 885 970 2673
                                        </a>
                                    </p>
                                    <p>
                                        <a
                                            href="tel:+1 415 960 7534" // Add actual phone number
                                            className="inline-block px-2 py-1 rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 hover:text-[#00906D] transition-colors"
                                        >
                                            +1 415 960 7534
                                        </a>
                                    </p>
                                    <p>
                                        <a
                                            href="mailto:ripul.dutt@riskinn.com" // Add actual email
                                            className="inline-block px-2 py-1 rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 hover:text-[#00906D] transition-colors"
                                        >
                                            ripul.dutt@riskinn.com
                                        </a>
                                    </p>
                                </address>
                            </div>

                            {/* Vertical Separator (Desktop) */}
                            <div className="hidden md:block md:col-span-1 lg:col-span-1">
                                <div className="border-l border-gray-200 h-full mx-auto w-px"></div>
                            </div>

                            {/* Column 2 & 3: Links */}
                            <div className="md:col-span-6 lg:col-span-4">
                                <h3 className="text-sm font-semibold uppercase text-gray-500 tracking-wider mb-4">
                                    Quick Links
                                </h3>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                    {/* Link Column 1 */}
                                    <ul className="space-y-2">
                                        {linksColumn1.map((link) => (
                                            <li key={link.name}>
                                                <Link
                                                    href={link.href}
                                                    className="text-sm text-gray-600 hover:text-[#00906D] transition-colors"
                                                >
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                    {/* Link Column 2 */}
                                    <ul className="space-y-2">
                                        {linksColumn2.map((link) => (
                                            <li key={link.name}>
                                                <Link
                                                    href={link.href}
                                                    className="text-sm text-gray-600 hover:text-[#00906D] transition-colors"
                                                >
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Vertical Separator (Desktop) */}
                            <div className="hidden md:block md:col-span-1 lg:col-span-1">
                                <div className="border-l border-gray-200 h-full mx-auto w-px"></div>
                            </div>

                            {/* Column 4: Follow Us */}
                            <div className="md:col-span-12 lg:col-span-3"> {/* Adjust span for layout */}
                                <h3 className="text-sm font-semibold uppercase text-gray-500 tracking-wider mb-4">
                                    Follow Us
                                </h3>
                                <ul className="space-y-2">
                                    {socialLinks.map((link) => (
                                        <li key={link.name}>
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center text-sm text-gray-600 hover:text-[#00906D] transition-colors group"
                                            >
                                                <PiArrowRight className="w-4 h-4 mr-2 opacity-70 group-hover:opacity-100" />
                                                {/* Optional: Add icon before name */}
                                                {/* <span className="mr-2">{link.icon}</span> */}
                                                {link.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Bottom Bar */}
                        <div className="mt-10 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center">
                            {/* Copyright */}
                            <p className="text-xs text-gray-500 order-2 sm:order-1 mt-4 sm:mt-0">
                                &copy; {currentYear} Risk Inn. All Rights Reserved.
                            </p>
                            {/* Bottom Links */}
                            <ul className="flex space-x-4 order-1 sm:order-2">
                                {bottomLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-xs text-gray-500 hover:text-[#00906D] transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </footer>
            }
        </>
    );
};

export default Footer;