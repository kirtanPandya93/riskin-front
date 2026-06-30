// components/custom/corporate-solutions/CorporateSolutionsContent.js
"use client";

import React, { useRef, lazy, Suspense, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import dynamic from 'next/dynamic';

// Lazy load heavy components
const HeroSection = lazy(() => import('./HeroSection'));
const AboutSection = lazy(() => import('./AboutSection'));
const ServicesOverview = lazy(() => import('./ServicesOverview'));
const ProgramsShowcase = lazy(() => import('./ProgramsShowcase'));
const SolutionProducts = lazy(() => import('./SolutionProducts'));
const ClientLogosSection = lazy(() => import('./ClientLogosSection'));
const TestimonialsSection = lazy(() => import('./TestimonialsSection'));
const TeamSection = lazy(() => import('./TeamSection'));
const ContactFormSection = lazy(() => import('./ContactFormSection'));
const FloatingCTA = lazy(() => import('./FloatingCTA'));
const StatsSection = lazy(() => import('./StatsSection'));
const AwardsSection = lazy(() => import('./AwardsSection'));
const MobileMenuBar = lazy(() => import('./MobileMenuBar'));

// Dynamic import ToastContainer with no SSR
const ToastContainer = dynamic(
  () => import('react-toastify').then(mod => mod.ToastContainer),
  { 
    ssr: false,
    loading: () => null
  }
);

const CorporateSolutionsContent = () => {
  const [isClient, setIsClient] = useState(false);
  const mobileFormRef = useRef(null);
  const programsRef = useRef(null);
  const solutionsRef = useRef(null);
  const aboutRef = useRef(null);
  
  const formMethods = useForm({
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      designation: '',
      message: '',
      interestedIn: ''
    }
  });

  // Load toast CSS only on client side
  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      import('react-toastify/dist/ReactToastify.css');
    }
  }, []);

  const scrollToSection = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  const scrollToForm = () => scrollToSection(mobileFormRef);

  const navigationItems = [
    { label: 'About', ref: aboutRef },
    { label: 'Programs', ref: programsRef },
    { label: 'Solutions', ref: solutionsRef },
    { label: 'Contact', ref: mobileFormRef }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white overflow-x-hidden">
      {isClient && <ToastContainer position="top-center" />}
      
      {/* Hero Section with Eye-catching Animation */}
      <Suspense fallback={<div className="h-screen bg-gray-100 animate-pulse" />}>
        <HeroSection onScrollToForm={scrollToForm} />
      </Suspense>

      {/* Stats Bar - Build Trust Immediately */}
      <Suspense fallback={<div className="h-32 bg-white animate-pulse" />}>
        <StatsSection />
      </Suspense>

      {/* About Section */}
      <div ref={aboutRef}>
        <Suspense fallback={<div className="h-96 bg-gray-50 animate-pulse" />}>
          <AboutSection />
        </Suspense>
      </div>

      {/* Services Overview - What We Offer */}
      <Suspense fallback={<div className="h-96 bg-white animate-pulse" />}>
        <ServicesOverview onScrollToForm={scrollToForm} />
      </Suspense>

      {/* Awards & Recognition - Social Proof */}
      <Suspense fallback={<div className="h-64 bg-gray-50 animate-pulse" />}>
        <AwardsSection />
      </Suspense>

      {/* Programs Showcase - Interactive Carousel */}
      <div ref={programsRef}>
        <Suspense fallback={<div className="h-96 bg-white animate-pulse" />}>
          <ProgramsShowcase onScrollToForm={scrollToForm} />
        </Suspense>
      </div>

      {/* Solution Products */}
      <div ref={solutionsRef}>
        <Suspense fallback={<div className="h-96 bg-gray-50 animate-pulse" />}>
          <SolutionProducts />
        </Suspense>
      </div>

      {/* Client Logos - Trust Indicators */}
      <Suspense fallback={<div className="h-64 bg-white animate-pulse" />}>
        <ClientLogosSection />
      </Suspense>

      {/* Testimonials */}
      <Suspense fallback={<div className="h-96 bg-gray-50 animate-pulse" />}>
        <TestimonialsSection />
      </Suspense>

      {/* Team Section */}
      {/*<Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
        <TeamSection />
      </Suspense>*/}

      {/* Contact Form Section */}
      <div ref={mobileFormRef}>
        <FormProvider {...formMethods}>
          <Suspense fallback={<div className="h-96 bg-white animate-pulse" />}>
            <ContactFormSection />
          </Suspense>
        </FormProvider>
      </div>

      {/* Floating CTA - Mobile Only */}
      <Suspense fallback={null}>
        <FloatingCTA onScrollToForm={scrollToForm} />
      </Suspense>

      {/* Mobile Navigation Bar */}
      <Suspense fallback={null}>
        <MobileMenuBar 
          navigationItems={navigationItems}
          onScrollToSection={scrollToSection}
        />
      </Suspense>
    </div>
  );
};

export default CorporateSolutionsContent;