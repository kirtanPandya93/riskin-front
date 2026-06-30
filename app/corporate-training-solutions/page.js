// app/test-corporate-solutions/random-123/page.js
import CorporateSolutionsClient from './CorporateSolutionsClient';

export const metadata = {
  title: 'Corporate Training & Solutions | Risk Inn - Transform Risk Into Opportunity',
  description: 'Global leader in Risk Modelling, Quantitative Analytics, and Financial Training. 5000+ professionals trained. Award-winning programs in Credit Risk, Market Risk, ALM, and AI.',
  keywords: 'corporate training, risk management, financial training, credit risk modelling, market risk, quantitative finance, IFRS 9, Basel, FRTB, Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB), AI in finance',
  openGraph: {
    title: 'Transform Risk Into Opportunity | Risk Inn Corporate Solutions',
    description: 'Empowering banks and financial institutions with cutting-edge risk management training and solutions. 225+ hours programs, hands-on implementation.',
    type: 'website',
    locale: 'en_US',
    url: 'https://www.riskinn.com/corporate-solutions',
    siteName: 'Risk Inn',
    images: [
      {
        url: 'https://www.riskinn.com/images/corporate-solutions-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Risk Inn Corporate Solutions',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transform Risk Into Opportunity | Risk Inn',
    description: 'Global leader in Risk Modelling & Financial Training. 5000+ professionals trained.',
    site: '@RiskInn',
    creator: '@RiskInn',
  },
};

export default function CorporateSolutionsPage() {
  return <CorporateSolutionsClient />;
}