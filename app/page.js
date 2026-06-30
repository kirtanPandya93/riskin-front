import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger); 

import HeroSection from "@/components/custom/home/homeSection1";
import CoursesSection from "@/components/custom/home/homeSection3";
import SmoothScrollWrapper from '@/components/custom/base/wrappers/SmoothScrollWrapper';
import RiskinnOfferingsSection from '@/components/custom/home/homeSection2';
import TeamSection from '@/components/custom/home/TeamSection';
import PodcastSection from '@/components/custom/home/PodcastSection';
import MentorshipSection from '@/components/custom/home/MentorshipSection';
import JobsSection from '@/components/custom/home/JobsSection';
import UpskillingSection from '@/components/custom/home/UpskillingSection';
import KnowledgePointSection from '@/components/custom/home/KnowledgePointSection';
import ContactFormSection from '@/components/custom/home/ContactFormSection';
import NewsFlashSection from '@/components/custom/home/NewsFlashSection';
import DiwaliOfferCard from '@/components/custom/home/DiwaliOfferCard';
// import { WorldMap } from "@/components/ui/world-map"; // Currently commented out
import NewHireImg from "../public/homepage/newHire.jpeg"
import CreditRiskUpskilling from "../public/homepage/adBanner/credit-risk-upskilling.jpeg"
import AceRAIGarp from "../public/homepage/adBanner/AceRAIGarp.jpeg"
import CorporateSolutions from "../public/homepage/adBanner/corporate-solutions.jpeg"
import IBanner1 from "../public/homepage/adBanner/IBBanner1.jpeg"
import HoliOffer from "../public/homepage/adBanner/holi_offer.jpeg"
import EcosystemSection from '@/components/custom/home/EcosystemSection';
import RiskReadyTalentSection from '@/components/custom/home/RiskReadyTalentSection';
import InspiringJourneysSection from '@/components/custom/home/InspiringJourneysSection';
import { courseData } from '@/components/custom/home/CourseData';
import FRMPrepTipsSection from '@/components/custom/home/FRMPrepTipsSection';
import NewLaunchesSection from '@/components/custom/home/NewLaunchesSection';

const title = "Risk Inn: Finance and Risk Managment Upskilling | Career Connections";
const description = "Empowering Risk professionals worldwide with FRM® exam preparation, specialized upskilling courses (Market Risk, Credit Risk), mentorship, and career placement services.";
const imageUrl = "https://www.riskinn.com/images/risk-inn-logo.jpeg";
const siteUrl = "https://www.riskinn.com/";
const seoDescription = "Risk Inn offers comprehensive FRM® exam prep, mentorship, career services, and specialized training in market and credit risk to help Finance professionals advance.";

// Analytics export utility for development
if (typeof window !== 'undefined') {
    window.__exportAnalytics = async function(options = {}) {
        const format = options.format || 'standard';
        const depth = options.depth || 'standard';

        try {
            const response = await fetch('/api/analytics/metrics', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    operation: 'export',
                    timeRange: options.timeRange || '30d',
                    granularity: options.granularity || 'daily',
                    export: {
                        format: format,
                        depth: depth
                    }
                })
            });
            return await response.json();
        } catch (error) {
            console.error('Analytics export failed:', error);
            return { status: 'error', message: error.message };
        }
    };
}

export const metadata = {
  title: title,
  description: seoDescription,
  openGraph: {
    title: title,
    description: description,
    url: siteUrl,
    siteName: 'Risk Inn',
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: 'Risk Inn Platform Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: title,
    description: description,
    // siteId: 'YourTwitterSiteID', // Optional
    // creator: '@YourTwitterHandle', // Optional
    // creatorId: 'YourTwitterCreatorID', // Optional
    images: [imageUrl], // Must be absolute URL
  },
  // LinkedIn specific meta tags (these will be included in the HTML head)
  other: {
    'linkedin:owner': 'risk inn',
    'linkedin:site': 'https://in.linkedin.com/company/riskinn',
  },
  // Additional meta tags
  authors: [{ name: 'Risk Inn Team' }],
  keywords: 'FRM exam prep, risk management training, finance upskilling, market risk, credit risk, career placement, mentorship',
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Add canonical URL
  alternates: {
    canonical: siteUrl,
  },
  // Add other metadata like icons/favicons here
  // icons: { ... }
}

const generateOrgSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Risk Inn",
  "alternateName": "Risk Inn",
  "url": siteUrl,
  "logo": imageUrl,
  "description": seoDescription,
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-885-970-2673",
    "contactType": "Customer Support",
    "email": "support@riskinn.com",
    "areaServed": "Worldwide",
    "availableLanguage": ["English"]
  },
  // "address": { ... }, // Add address if needed
  "sameAs": [
    "https://in.linkedin.com/company/riskinn",
    // "https://twitter.com/RiskinnHandle",
    // "https://www.facebook.com/RiskinnPage"
  ]
});

const generateWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Risk Inn",
  "url": siteUrl,
});

// LinkedIn Article schema for better LinkedIn sharing
const generateArticleSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": title,
  "description": description,
  "image": imageUrl,
  "author": {
    "@type": "Organization",
    "name": "Risk Inn",
    "url": siteUrl
  },
  "publisher": {
    "@type": "Organization",
    "name": "Risk Inn",
    "logo": {
      "@type": "ImageObject",
      "url": imageUrl
    }
  },
  "datePublished": new Date().toISOString(),
  "dateModified": new Date().toISOString()
});

export default function Home() {
  return (
    <SmoothScrollWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrgSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebsiteSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateArticleSchema()) }}
      />
      <main className="flex flex-col justify-start items-start">
        <HeroSection />
        <RiskinnOfferingsSection />

         {/*<DiwaliOfferCard /> */}
         {/*<NewLaunchesSection
          launchData={[{
              "id": "independence-week-upskill",
              "title": "Lead, Elevate and Outperform with 10% OFF on Mastery Programs till 7th March",
              "subtitle": "Avail 10% OFF on Credit Risk Modeling, Market Risk Modeling, Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB), Deep Quant Finance",
              "description": "Avail 10% OFF this Holi Week on certification programs in Excel & Python with over 200+ hours of Self-Paced + LIVE learning. Hands on projects included. Taught by FRM, CFA, CQF, IIT, IIM Alumni Risk Managment Upskilling Award Winning Faculty",
              "imageUrl": HoliOffer,
              "buttonText": "Explore Courses",
              "buttonLink": "/risk-management-quant-finance-upskill"
            }
          ]}
          imageClassName={'md:w-[25%] max-h-[300px] md:max-h-[100%] '}
          contentClassname={'md:w-[75%] bg-gradient-to-r'}
          imagePosition={'right'}
        /> */}

        <section id="courses-section" className='w-[100%] h-[100%]'>
          <CoursesSection courseData={courseData} isHome={true}/>
        </section>

        <NewLaunchesSection
          launchData={[
            {
              id: "credit-risk-modelling-expertise",
              title: "Enhance Your Credit Risk Modeling Expertise",
              subtitle: "DESIGNED BY AWARD WINNING RISK MANAGEMENT UPSKILLING EXPERTS",
              description: "Enhance your risk management prowess with our comprehensive training program on Scorecards, Basel, IFRS 9, and Stress testing. Gain a holistic understanding of these essential tools that drive effective credit risk assessment and compliance. Unleash the predictive power of Scorecards, equipping yourself with the expertise to evaluate creditworthiness and make data-driven decisions. Master Basel & IFRS 9, the revolutionary regulatory framework, and revolutionize your financial reporting practices while enhancing transparency. Discover the resilience of your institution through stress testing, uncovering vulnerabilities and proactively mitigating risks. By integrating these components seamlessly, you'll forge a robust risk management framework, positioning yourself as a leader in the ever-changing financial landscape. Enroll today and unlock the transformative potential of Scorecards, Basel, IFRS 9, and Stress testing.",
              imageUrl: CreditRiskUpskilling,
              buttonText: 'Join Now!',
              buttonLink: 'courses-contact/credit-risk-modelling-bootcamp'
            },
          ]}
          imageClassName={'md:w-[25%] max-h-[300px] md:max-h-[100%] '}
          contentClassname={'md:w-[75%]'}
          imagePosition={'left'}
        />

        <NewLaunchesSection
          launchData={[
            {
              id: 'rai-launch',
              title: 'Accelerate Your Risk & AI Certification Breakthrough',
              subtitle: "Designed by award winning Risk Management Upskilling experts",
              description: "As AI reshapes Finance, from real time Risk monitoring to predictive analytics, professionals must embrace its transformative power to stay ahead. Benefit from 125+ hours of self-paced learning + live expert sessions, designed to cover all five modules of Risk and AI by GARP, and their Learning Objectives.",
              imageUrl: AceRAIGarp,
              buttonText: 'Join Now!',
              buttonLink: '/courses-contact/garp-risk-and-ai-exam-prep'
            },
          ]}
          imageClassName={'md:w-[25%] max-h-[300px] md:max-h-[100%] '}
          contentClassname={'md:w-[75%]'}
          imagePosition={'right'}
        />


        <section id="upskilling-section" className='w-[100%] h-[100%]'>
          <UpskillingSection />
        </section>

        <NewLaunchesSection
          launchData={[
            {
              id: "corporate-solutions",
              title: "Corporate Risk Training Aligned with Global Banking and Regulatory Standards",
              subtitle: "Structured, outcome-driven programs for working professionals and enterprise risk teams",
              description: "Our corporate training programs builds workplace ready risk capabilities through blended learning with hands on Excel, Python and SAS labs. Coverage includes PD, LGD and EAD modeling, IFRS 9 and latest RBI ECL guideline alignment, Monte Carlo VaR and ES, xVA and counterparty exposure, ALM, ICAAP and ILAAP workflows, plus model validation, explainable AI and audit-ready governance to ensure regulatory and operational readiness.",
              imageUrl: CorporateSolutions,
              buttonText: 'Join Now!',
              buttonLink: 'corporate-training-solutions'
            },
          ]}
          imageClassName={'md:w-[25%] max-h-[300px] md:max-h-[100%] '}
          contentClassname={'md:w-[75%]'}
          imagePosition={'left'}
        />

        <FRMPrepTipsSection />

        <section id="jobs-section" className='w-[100%] h-[100%]'>
          <JobsSection />
        </section>
        <NewLaunchesSection
          launchData={[
            {
              id: 'ib-launch',
              title: 'Certification Program Designed by Leading Industry Experts',
              subtitle: "Taught by VP Investment Bankers, Goldman Sachs, HSBC, IIT, IIM Alumni",
              description: "Learn to build live financial models using Excel with scenario and sensitivity analysis, and master core valuation techniques like DCF and comparables. Gain hands-on skills in M&A, LBO modeling, equity research, and pitchbook creation across sectors including real estate and oil & gas. Prepare for interviews with timed mock drills, personalized feedback, on-demand doubt resolution and real world case studies",
              imageUrl: IBanner1,
              buttonText: 'Join Now!',
              buttonLink: 'https://www.riskinn.com/courses-contact/investment-banking-intensive-certification-summer-bootcamp'
            },
          ]}
          imageClassName={'md:w-[25%] min-h-[200px]'}
          contentClassname={'md:w-[75%]'}
          imagePosition={'left'}
        />
        <EcosystemSection/>
        <NewsFlashSection />
        <PodcastSection />
        <NewLaunchesSection
          launchData={[
            { id: 'hiring-launch', title: 'Hiring? Find Your Next Star Teammate with Us', subtitle: "UNLOCK ACCESS TO TOP-TIER TALENT TAILORED FOR YOUR FIRM'S UNIQUE NEEDS", description: "Whether you're looking for seasoned professionals or fresh talent, our platform connects you with candidates who are ready to drive your business forward. Register today and let us simplify your hiring process.", imageUrl: NewHireImg, buttonText: 'Hire Now!', buttonLink: 'https://form.jotform.com/242465295574466' },
          ]}
          imageClassName={'md:w-[20%] h-[300px] md:h-[100%]'}
          contentClassname={'md:w-[80%]'}
          imagePosition={'right'}
        />
        <section id="kp-section" className='w-[100%] h-[100%]'>
          <KnowledgePointSection />
        </section>
        <InspiringJourneysSection/>
        <RiskReadyTalentSection/>
        <section id="mentorship-section" className='w-[100%] h-[100%]'>
          <MentorshipSection />
        </section>
        <ContactFormSection />
        <TeamSection />
      </main>
    </SmoothScrollWrapper>
  );
}