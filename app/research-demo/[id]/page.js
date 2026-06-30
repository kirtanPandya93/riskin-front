"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
    PiArrowLeft, PiLinkedinLogo, PiShareNetwork, PiPrinter, PiTag, PiCalendarDots, PiUser,
    PiSpinnerGap,
    PiWarningCircle
} from 'react-icons/pi';


import ResearchSidebar from '@/components/custom/researchPaper/ResearchSidebar';
import ReadNextSection from '@/components/custom/researchPaper/ReadNextSection';
import LexicalDisplay from '@/components/custom/base/fields/LexicalDisplay';
import NewsletterSubscription from '@/components/custom/shared/NewsletterSubscription';
import kp1 from "@/public/homepage/kp/kp1.jpeg"
import { useGetPublishedResearchPaperBySlugQuery, useGetRelatedResearchPapersQuery } from '@/app/lib/redux/features/research/researchApiSlice';
import { convertToDirectGoogleDriveImageUrl } from '@/utils/imageUtils';

const initialTopResearchPapers = [
    { id: 'ai-risk-modeling-2025', title: 'The Impact of AI on Financial Risk Modeling in 2025', author: 'Dr. Aris Thorne', date: 'May 15, 2025', excerpt: 'Exploring how artificial intelligence is revolutionizing predictive accuracy and efficiency in modern risk assessment frameworks.', imageUrl: kp1, categoryTags: ['AI & ML', 'Financial Risk'], href: '/research/ai-risk-modeling-2025', fullContentJson: { "root": { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Introduction to AI in Risk", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h2" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Artificial Intelligence (AI) and Machine Learning (ML) are no longer futuristic concepts but are actively reshaping the financial landscape. This paper delves into the profound impact these technologies are having on financial risk modeling, exploring advancements, challenges, and the outlook for 2025. We will examine how AI enhances predictive accuracy, automates complex processes, and uncovers hidden patterns in vast datasets, leading to more robust and efficient risk management frameworks.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Key Areas of Impact", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h3" }, { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Credit Scoring & Default Prediction: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "AI algorithms can analyze a much wider array of data points, including non-traditional data, to create more accurate and dynamic credit scores.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 1 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Market Risk & Algorithmic Trading: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "ML models can identify subtle market patterns and anomalies, improving VaR calculations and high-frequency trading risk controls.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 2 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Fraud Detection & AML: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "AI excels at detecting unusual patterns indicative of fraudulent activities or money laundering, often in real-time.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 3 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Operational Risk: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "Predictive maintenance for systems, analysis of internal process data to identify potential failures, and natural language processing (NLP) for compliance monitoring.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 4 }], "direction": "ltr", "format": "", "indent": 0, "type": "list", "version": 1, "listType": "bullet", "start": 1, "tag": "ul" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Challenges and Considerations", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h3" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Despite the immense potential, the adoption of AI in risk modeling is not without its challenges. These include data quality and bias, model interpretability (explainability), regulatory hurdles, the need for specialized talent, and the ethical implications of automated decision-making. This paper will discuss these challenges and propose potential mitigation strategies.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "The Future Outlook for 2025", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h3" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Looking ahead, we anticipate further integration of AI into all facets of risk management. Advancements in areas like deep learning, reinforcement learning, and NLP will continue to drive innovation. The focus will likely shift towards developing more transparent, robust, and ethically sound AI models that can adapt to rapidly changing market conditions and regulatory landscapes. Collaboration between financial institutions, tech providers, and regulators will be key to harnessing the full potential of AI in financial risk management.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "root", "version": 1 } }, linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7280649686472888321/' },
    { id: 'geopolitics-market-volatility', title: 'Geopolitical Shifts and Their Effect on Market Volatility', author: 'Prof. Lena Hanson', date: 'May 10, 2025', excerpt: 'An in-depth analysis of recent geopolitical events and their cascading impact on global financial market stability.', imageUrl: kp1, categoryTags: ['Market Risk', 'Geopolitics'], href: '/research/geopolitics-market-volatility', fullContentJson: { "root": { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Content for Geopolitics paper...", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "root", "version": 1 } }, linkedinPostUrl: 'https://www.linkedin.com/' },
    { id: 'esg-credit-risk', title: 'Sustainable Finance: Integrating ESG into Credit Risk Assessment', author: 'Dr. Kenji Tanaka', date: 'May 05, 2025', excerpt: 'This paper presents a novel framework for embedding Environmental, Social, and Governance (ESG) factors into credit risk models.', imageUrl: kp1, categoryTags: ['ESG', 'Credit Risk'], href: '/research/esg-credit-risk', fullContentJson: { "root": { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Content for ESG paper...", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "root", "version": 1 } }, linkedinPostUrl: 'https://www.linkedin.com/' },
];

const fetchResearchPaperDetails = async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const allPapers = [
        { id: 'ai-risk-modeling-2025', title: 'The Impact of AI on Financial Risk Modeling in 2025', author: 'Dr. Aris Thorne', date: 'May 15, 2025', excerpt: 'Exploring how artificial intelligence is revolutionizing predictive accuracy and efficiency in modern risk assessment frameworks.', imageUrl: kp1, categoryTags: ['AI & ML', 'Financial Risk'], href: '/research/ai-risk-modeling-2025', fullContentJson: { "root": { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Introduction to AI in Risk", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h2" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Artificial Intelligence (AI) and Machine Learning (ML) are no longer futuristic concepts but are actively reshaping the financial landscape. This paper delves into the profound impact these technologies are having on financial risk modeling, exploring advancements, challenges, and the outlook for 2025. We will examine how AI enhances predictive accuracy, automates complex processes, and uncovers hidden patterns in vast datasets, leading to more robust and efficient risk management frameworks.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Key Areas of Impact", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h3" }, { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Credit Scoring & Default Prediction: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "AI algorithms can analyze a much wider array of data points, including non-traditional data, to create more accurate and dynamic credit scores.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 1 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Market Risk & Algorithmic Trading: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "ML models can identify subtle market patterns and anomalies, improving VaR calculations and high-frequency trading risk controls.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 2 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Fraud Detection & AML: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "AI excels at detecting unusual patterns indicative of fraudulent activities or money laundering, often in real-time.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 3 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Operational Risk: ", "type": "text", "version": 1 }, { "detail": 0, "format": 1, "mode": "normal", "style": "", "text": "Predictive maintenance for systems, analysis of internal process data to identify potential failures, and natural language processing (NLP) for compliance monitoring.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "listitem", "version": 1, "value": 4 }], "direction": "ltr", "format": "", "indent": 0, "type": "list", "version": 1, "listType": "bullet", "start": 1, "tag": "ul" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Challenges and Considerations", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h3" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Despite the immense potential, the adoption of AI in risk modeling is not without its challenges. These include data quality and bias, model interpretability (explainability), regulatory hurdles, the need for specialized talent, and the ethical implications of automated decision-making. This paper will discuss these challenges and propose potential mitigation strategies.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "The Future Outlook for 2025", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "heading", "version": 1, "tag": "h3" }, { "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Looking ahead, we anticipate further integration of AI into all facets of risk management. Advancements in areas like deep learning, reinforcement learning, and NLP will continue to drive innovation. The focus will likely shift towards developing more transparent, robust, and ethically sound AI models that can adapt to rapidly changing market conditions and regulatory landscapes. Collaboration between financial institutions, tech providers, and regulators will be key to harnessing the full potential of AI in financial risk management.", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "root", "version": 1 } }, linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7280649686472888321/' },
        { id: 'geopolitics-market-volatility', title: 'Geopolitical Shifts and Their Effect on Market Volatility', author: 'Prof. Lena Hanson', date: 'May 10, 2025', excerpt: 'An in-depth analysis of recent geopolitical events and their cascading impact on global financial market stability.', imageUrl: kp1, categoryTags: ['Market Risk', 'Geopolitics'], href: '/research/geopolitics-market-volatility', fullContentJson: { "root": { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Content for Geopolitics paper...", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "root", "version": 1 } }, linkedinPostUrl: 'https://www.linkedin.com/' },
        { id: 'esg-credit-risk', title: 'Sustainable Finance: Integrating ESG into Credit Risk Assessment', author: 'Dr. Kenji Tanaka', date: 'May 05, 2025', excerpt: 'This paper presents a novel framework for embedding Environmental, Social, and Governance (ESG) factors into credit risk models.', imageUrl: kp1, categoryTags: ['ESG', 'Credit Risk'], href: '/research/esg-credit-risk', fullContentJson: { "root": { "children": [{ "children": [{ "detail": 0, "format": 0, "mode": "normal", "style": "", "text": "Content for ESG paper...", "type": "text", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "paragraph", "version": 1 }], "direction": "ltr", "format": "", "indent": 0, "type": "root", "version": 1 } }, linkedinPostUrl: 'https://www.linkedin.com/' },
    ];
    return allPapers.find(p => p.id === id) || null;
};

const relatedPapersData = [
    initialTopResearchPapers[1], initialTopResearchPapers[2], initialTopResearchPapers[0]
].filter(Boolean);


const ResearchDetailPage = () => {
    const params = useParams();
    const researchSlug = params.id; // The slug from the URL

    // Fetch main research paper details
    const {
        data: paper, // This will be the research paper object
        isLoading: isLoadingPaper,
        isFetching: isFetchingPaper,
        isError: isPaperError,
        error: paperError,
        refetch: refetchPaper,
    } = useGetPublishedResearchPaperBySlugQuery(researchSlug, {
        skip: !researchSlug, // Skip if slug is not available
    });

    // Fetch related research papers
    const {
        data: relatedPapersData, // This will be an array of related papers
        isLoading: isLoadingRelated,
        // isError: isRelatedError,
        // error: relatedError,
    } = useGetRelatedResearchPapersQuery({ slug: researchSlug, limit: 3 }, {
        skip: !researchSlug || !paper, // Skip if no slug or if main paper hasn't loaded (to use its categories)
    });


    useEffect(() => {
        if (isPaperError && paperError?.status === 404) {
            // Handle 404 - Not Found from Next.js
            // This requires the page to be a client component, or this logic moved
            // to a wrapper or handled differently for server components.
            // For client components, you can redirect or use Next.js's notFound()
            // For now, we show a message, but proper 404 page is better.
            console.error("Research paper not found (404):", researchSlug);
        }
    }, [isPaperError, paperError, researchSlug]);


    if (isLoadingPaper || isFetchingPaper) {
        return (
            <div className="flex justify-center items-center min-h-[calc(100vh-200px)] bg-gray-100">
                <PiSpinnerGap className="w-12 h-12 text-[#00906D] animate-spin" />
                <span className="ml-3 text-gray-700">Loading research paper...</span>
            </div>
        );
    }

    if (isPaperError || !paper) {
        // Attempt to show a more specific message if 404, otherwise generic error
        const message = paperError?.status === 404
            ? "The research paper you're looking for could not be found."
            : `Error loading research paper: ${paperError?.data?.message || paperError?.error || "Please try again."}`;

        return (
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] bg-gray-100 p-6 text-center">
                <PiWarningCircle size={48} className="text-red-500 mb-4" />
                <h2 className="text-2xl font-semibold text-gray-700 mb-3">Oops! Something went wrong.</h2>
                <p className="text-gray-600 mb-6">{message}</p>
                {paperError?.status !== 404 && (
                    <button
                        onClick={() => refetchPaper && refetchPaper()}
                        className="px-5 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 text-sm font-medium mb-4"
                    >
                        Try Reloading
                    </button>
                )}
                <Link href="/research" legacyBehavior>
                    <a className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#007a5c]">
                        <PiArrowLeft /> Back to Research Listing
                    </a>
                </Link>
            </div>
        );
    }

    const mainImageUrl = paper.imageUrl ? convertToDirectGoogleDriveImageUrl(paper.imageUrl) : 'https://placehold.co/1200x675/CCCCCC/FFFFFF?text=RiskInn+Research';

    return (
        <div className="bg-gray-50">
            {/* Header Section */}
            <section className="relative py-12 md:py-20 bg-gradient-to-br from-[#00906D] to-[#004d3d] text-white">
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        {paper.categoryTags && paper.categoryTags.length > 0 && (
                            <div className="flex flex-wrap justify-center gap-2 mb-3">
                                {paper.categoryTags.map(tag => (
                                    <span key={tag} className="text-xs uppercase font-semibold bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
                            {paper.title}
                        </h1>
                        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm text-gray-200">
                            <span className="inline-flex items-center gap-1.5"><PiUser /> {paper.author}</span>
                            <span className="hidden sm:inline">•</span>
                            <span className="inline-flex items-center gap-1.5"><PiCalendarDots /> {new Date(paper.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Left Column: Main Content */}
                    <main className="lg:w-2/3 bg-white p-6 sm:p-8 rounded-xl shadow-xl border border-gray-200/80">
                        {mainImageUrl && (
                            <div className="relative w-full h-56 sm:h-72 md:h-96 mb-6 md:mb-8 rounded-lg overflow-hidden shadow-md">
                                <Image
                                    src={mainImageUrl}
                                    alt={paper.title}
                                    layout="fill"
                                    objectFit="cover"
                                    priority
                                // unoptimized={mainImageUrl.includes('drive.google.com')} // Unoptimize GDrive links
                                />
                            </div>
                        )}

                        <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none text-gray-700 prose-headings:text-gray-800 prose-headings:font-semibold prose-a:text-[#00906D] hover:prose-a:text-[#007a5c] prose-strong:text-gray-800 prose-blockquote:border-[#00906D]/70 prose-blockquote:text-gray-600">
                            {paper.fullContentJson ? (
                                <LexicalDisplay contentJsonString={paper.fullContentJson} />
                            ) : (
                                <p>Full content is not available for this paper.</p>
                            )}
                        </div>

                        {paper.linkedinPostUrl && (
                            <div className="mt-10 pt-6 border-t border-gray-200">
                                <a
                                    href={paper.linkedinPostUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0077B5] text-white text-sm font-medium transition-colors hover:bg-[#005f8f] focus:outline-none focus:ring-2 focus:ring-[#0077B5] focus:ring-offset-2"
                                >
                                    <PiLinkedinLogo weight="fill" size={20} />
                                    View Original Post on LinkedIn
                                </a>
                            </div>
                        )}

                        <div className="mt-10 pt-4 border-t border-gray-200 flex items-center gap-4">
                            <span className="text-sm font-medium text-gray-600">Share:</span>
                            <button onClick={() => alert('Share functionality to be implemented')} aria-label="Share this paper" className="text-gray-500 hover:text-[#00906D]"><PiShareNetwork size={20} /></button>
                            <button onClick={() => window.print()} aria-label="Print this paper" className="text-gray-500 hover:text-[#00906D]"><PiPrinter size={20} /></button>
                        </div>
                    </main>

                    {/* Right Column: Sidebar */}
                    <div className="lg:w-1/3">
                        <ResearchSidebar />
                    </div>
                </div>
            </div>

            <ReadNextSection relatedPapers={relatedPapersData || []} />
            <NewsletterSubscription />
        </div>
    );
};

export default ResearchDetailPage;
