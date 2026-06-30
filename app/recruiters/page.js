import CandidateSpecialtiesSection from '@/components/custom/recruiters/CandidateSpecialtiesSection';
import RecruiterLogosRail from '@/components/custom/recruiters/RecruiterLogosRail';
import RecruitmentHeroSection from '@/components/custom/recruiters/RecruitmentHeroSection';
import RecruitmentProcessSection from '@/components/custom/recruiters/RecruitmentProcessSection';
import TechPoweredRecruitmentSection from '@/components/custom/recruiters/TechPoweredRecruitmentSection';
import WhyChooseUsSection from '@/components/custom/recruiters/WhyChooseUsSection';
import React from 'react';

export const metadata = {
  title: 'Recruit Top Finance & Risk Talent | Risk Inn',
  description: 'Partner with Risk Inn to find exceptional, pre-vetted talent in finance and risk management. Streamline your hiring process with our tech-powered solutions and access specialized professionals.',
  keywords: ['finance recruitment', 'risk management jobs', 'hire finance professionals', 'risk talent acquisition', 'FRM recruitment', 'CFA recruitment', 'quantitative analysts', 'compliance experts', 'fintech talent'],
  openGraph: {
    title: 'Recruit Top Finance & Risk Talent | Risk Inn',
    description: 'Streamline your hiring for specialized finance and risk roles with Risk Inn. Access pre-vetted, certified professionals and leverage our tech-driven recruitment solutions.',
    url: 'https://www.riskinn.com/recruiters',
    images: [
      {
        url: 'https://www.riskinn.com/images/risk-inn-logo.jpeg', 
        width: 1200,
        height: 630,
        alt: 'Risk Inn Recruitment Services for Finance and Risk',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Recruit Top Finance & Risk Talent | Risk Inn',
    description: 'Find specialized finance and risk professionals with Risk Inn. Our tech-powered platform connects you with certified and experienced talent.',
    images: ['https://www.riskinn.com/images/risk-inn-logo.jpeg'],
  },
  alternates: {
    canonical: 'https://www.riskinn.com/recruiters', 
  },
  // You can add more specific metadata like:
  // robots: {
  //   index: true,
  //   follow: true,
  //   nocache: false,
  //   googleBot: {
  //     index: true,
  //     follow: true,
  //     noimageindex: true,
  //     'max-video-preview': -1,
  //     'max-image-preview': 'large',
  //     'max-snippet': -1,
  //   },
  // },
};

export default function NewRecruitersPage() {
    return (
        <>
            <RecruitmentHeroSection />
            <RecruiterLogosRail />
            <WhyChooseUsSection />
            <RecruitmentProcessSection />
            <CandidateSpecialtiesSection />
            <TechPoweredRecruitmentSection />
        </>
    );
}
