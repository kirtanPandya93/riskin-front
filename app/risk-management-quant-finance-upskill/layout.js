
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.riskinn.com';

export const metadata = {
    title: 'Risk Management & Quant Finance Upskilling Programs | Professional Certification | Risk Inn',
    description: 'Transform your finance career with expert-led upskilling programs. Market Risk, Credit Risk, Quant Finance & Banking Regulations. Live workshops, industry-recognized certifications.',
    keywords: 'risk management certification, quant finance course, market risk modeling, credit risk analysis, ICAAP ILAAP training, banking regulations, finance upskilling, professional certification, Excel Python finance, Basel compliance, IFRS 9, stress testing, financial modeling',
    
    // Open Graph for Facebook, LinkedIn, WhatsApp
    openGraph: {
        title: 'Risk Modeling Upskilling & Prep Programs | Risk Inn',
        description: 'Make 2026 a Year of Confidence and Growth. Advance your career in Market Risk, Credit Risk, Quantitative Risk Modeling, and Regulatory Frameworks with 160+ hours of structured learning, live workshops, and hands-on projects.',
        url: 'https://riskinn.com/risk-management-quant-finance-upskill',
        siteName: 'Risk Inn',
        images: [
            {
                url: `${baseUrl}/images/risk-inn-logo.jpeg`,
                width: 1200,
                height: 630,
                alt: 'Professional Finance & Risk Management Upskilling Programs',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    
    // Twitter Card
    twitter: {
        card: 'summary_large_image',
        title: 'Risk Modeling Upskilling & Prep Programs | Last Chance for Lifetime Enrollment | Risk Inn',
        description: 'Step into New Year 2026 with confidence. Advance your career in Market Risk, Credit Risk, Quantitative Risk Modeling, and Regulatory Frameworks with 160+ hours of structured learning, live workshops, and hands-on projects.',
        images: [`${baseUrl}/images/risk-inn-logo.jpeg`],
    },
    
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

// Structured Data for Rich Snippets
export const generateStructuredData = () => ({
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Risk Inn - Risk Management & Quant Finance Training',
    description: 'Risk Modeling Upskilling & Prep Programs | Risk Inn',
    url: 'https://riskinn.com/risk-management-quant-finance-upskill',
    logo: '`${baseUrl}/images/risk-inn-logo.jpeg`',
    sameAs: [
        'https://www.linkedin.com/company/riskinn',
        'https://twitter.com/riskinn',
        'https://www.facebook.com/riskinn',
        'https://www.instagram.com/riskinn',
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Professional Finance Certification Programs',
        itemListElement: [
            {
                '@type': 'Course',
                name: 'Market Risk Modeling Certificate',
                description: 'Excel and Python based market risk management certification',
                provider: { '@type': 'Organization', name: 'Risk Inn' }
            },
            {
                '@type': 'Course',
                name: 'Credit Risk Modeling Certificate',
                description: 'Award-winning credit risk management bootcamp',
                provider: { '@type': 'Organization', name: 'Risk Inn' }
            },
            {
                '@type': 'Course',
                name: 'Deep Quant Finance Program',
                description: 'Comprehensive quantitative finance upskilling',
                provider: { '@type': 'Organization', name: 'Risk Inn' }
            },
            {
                '@type': 'Course',
                name: 'Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB): Excel',
                description: 'Banking regulations and capital planning certification',
                provider: { '@type': 'Organization', name: 'Risk Inn' }
            }
        ]
    }
});

export default function RiskManagementUpskillLayout({ children }) {
    const structuredData = generateStructuredData();
    
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            {children}
        </>
    );
}