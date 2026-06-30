// components/custom/research/ResearchSidebar.js
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    PiArrowRight, PiFlaskDuotone, PiChartBarDuotone, PiUsersDuotone,
    PiBookBookmarkDuotone, PiPresentationChartDuotone, PiBankDuotone, PiBrainDuotone
} from 'react-icons/pi'; // Example icons

// --- Placeholder Data for New Sidebar Sections ---

const featuredResearchData = [ // Renamed from featuredPostsData for clarity
    {
        id: 'fr1',
        title: 'AI in Business Management: Improving Efficiency and Decision Making',
        author: 'Ethan Caldwell',
        date: 'July 7, 2024',
        category: 'Management', // This could be a primary tag
        imageUrl: 'https://placehold.co/300x180/00906D/FFFFFF?text=AI+Management&font=roboto',
        href: '/research/ai-business-management'
    },
    {
        id: 'fr2',
        title: 'Navigating the New Era of ESG Compliance in Finance',
        author: 'Dr. Lena Petrova',
        date: 'June 28, 2024',
        category: 'ESG',
        imageUrl: 'https://placehold.co/300x180/007a5c/FFFFFF?text=ESG+Compliance&font=roboto',
        href: '/research/esg-compliance-finance'
    },
];

const keyMethodologiesData = [
    { id: 'quant-analysis', name: 'Quantitative Analysis', description: 'Papers employing advanced statistical and mathematical modeling.', icon: <PiChartBarDuotone />, href: '/research/category/quantitative-analysis' },
    { id: 'stress-testing', name: 'Stress Testing Frameworks', description: 'Research on assessing resilience under adverse scenarios.', icon: <PiFlaskDuotone />, href: '/research/category/stress-testing' },
    { id: 'regulatory-impact', name: 'Regulatory Impact Studies', description: 'Analysis of new and existing financial regulations.', icon: <PiBankDuotone />, href: '/research/category/regulatory-impact' },
    { id: 'ai-risk', name: 'AI in Risk Prediction', description: 'Application of machine learning in identifying and mitigating risks.', icon: <PiBrainDuotone />, href: '/research/category/ai-risk-prediction' },
];

const authorsSpotlightData = [
    { id: 'author1', name: 'Dr. Aris Thorne', institution: 'Risk Inn Research Lead', expertise: 'AI & Financial Modeling', imageUrl: 'https://placehold.co/40x40/00906D/FFF?text=AT', href: '/authors/aris-thorne' },
    { id: 'author2', name: 'Prof. Lena Hanson', institution: 'Global Finance Institute', expertise: 'Market Volatility & Geopolitics', imageUrl: 'https://placehold.co/40x40/007a5c/FFF?text=LH', href: '/authors/lena-hanson' },
    // Add more authors or institutions
];

const relatedRiskInnContentData = [
    { id: 'course1', title: 'FRM® Part I: Quantitative Analysis Deep Dive', type: 'Course', href: '/courses/view/frm1-quant' },
    { id: 'webinar1', title: 'Webinar: Understanding the Latest ESG Directives', type: 'Webinar', href: '/webinars/esg-directives-2025' },
    { id: 'tool1', title: 'Risk Assessment Toolkit', type: 'Tool', href: '/tools/risk-assessment' },
];


// --- Sidebar Section Component ---
const SidebarSection = ({ title, children, titleClassName = "text-xs uppercase font-semibold text-gray-500 tracking-wider mb-4 pb-2 border-b border-gray-200" }) => (
    <div className="mb-8 p-5 bg-white rounded-lg shadow-md border border-gray-200/70">
        {title && <h4 className={titleClassName}>
            {title}
        </h4>}
        {children}
    </div>
);

const ResearchSidebar = () => {
    return (
        <aside className="w-full lg:sticky lg:top-24 self-start">
            <SidebarSection title="Featured Research">
                {featuredResearchData.map(post => (
                    <Link href={post.href} key={post.id} legacyBehavior>
                        <a className="block group mb-4 last:mb-0 hover:bg-gray-50 p-2 -m-2 rounded-md transition-colors">
                            <div className="flex items-start gap-3">
                                <div className="relative w-20 h-12 rounded overflow-hidden flex-shrink-0 bg-gray-200">
                                    {post.imageUrl && <Image src={post.imageUrl} alt={post.title} layout="fill" objectFit="cover" />}
                                </div>
                                <div className="flex-grow">
                                    {post.category && <span className="text-[10px] font-semibold uppercase text-[#00906D]">{post.category}</span>}
                                    <h5 className="text-xs font-semibold text-gray-800 group-hover:text-[#007a5c] line-clamp-2 leading-tight mt-0.5">
                                        {post.title}
                                    </h5>
                                    {/* <p className="text-[10px] text-gray-500">
                                        {post.author} on {post.date}
                                    </p> */}
                                </div>
                            </div>
                        </a>
                    </Link>
                ))}
            </SidebarSection>

            <SidebarSection title="Key Methodologies">
                <ul className="space-y-3">
                    {keyMethodologiesData.map((method, index) => (
                        <li key={method.id || index}>
                            <Link href={method.href} legacyBehavior>
                                <a className="flex items-center gap-2.5 group text-sm text-gray-700 hover:text-[#00906D] transition-colors">
                                    <span className="text-[#00906D]/80">{method.icon || <PiFlaskDuotone />}</span>
                                    <span className="font-medium">{method.name}</span>
                                </a>
                            </Link>
                        </li>
                    ))}
                </ul>
            </SidebarSection>

            {/* <SidebarSection title="Authors & Institutions">
                 <ul className="space-y-3">
                    {authorsSpotlightData.map((author, index) => (
                        <li key={author.id || index}>
                            <Link href={author.href} legacyBehavior>
                                <a className="flex items-center gap-3 group p-1 -m-1 hover:bg-gray-50 rounded-md transition-colors">
                                    <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                                        {author.imageUrl && <Image src={author.imageUrl} alt={author.name} layout="fill" objectFit="cover" />}
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-gray-800 group-hover:text-[#00906D]">{author.name}</p>
                                        <p className="text-[10px] text-gray-500">{author.institution}</p>
                                    </div>
                                </a>
                            </Link>
                        </li>
                    ))}
                </ul>
            </SidebarSection> */}

            <SidebarSection title="Related Risk Inn Content">
                <ul className="space-y-2.5">
                    {relatedRiskInnContentData.map((content, index) => (
                        <li key={content.id || index}>
                            <Link href={content.href} legacyBehavior>
                                <a className="group text-sm text-gray-700 hover:text-[#00906D] transition-colors">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">{content.title}</span>
                                        <PiArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                                    </div>
                                    <span className="text-[10px] bg-[#00906D]/10 text-[#00906D] px-1.5 py-0.5 rounded font-medium">{content.type}</span>
                                </a>
                            </Link>
                        </li>
                    ))}
                </ul>
            </SidebarSection>

        </aside>
    );
};

export default ResearchSidebar;
