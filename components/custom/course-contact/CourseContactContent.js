// components/custom/course-contact/CourseContactContent.js
"use client";

import React, { useEffect, useState, lazy, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { PiPaperPlaneRight } from 'react-icons/pi';
import { toast } from 'react-toastify';
import dynamic from 'next/dynamic';
import { baseUrl } from '@/app/lib/redux/features/api/apiSlice';
import { useSelector } from 'react-redux';
import { selectUserCountryCode } from '@/app/lib/redux/features/ui/uiSlice';
import CoursesSection from '../home/homeSection3';
import FRMPrepTipsSection from '../home/FRMPrepTipsSection';
import WhatsAppTestimonialsSection from './WhatsAppTestimonialsSection';

// Lazy load heavy components
const CourseContactHeader = lazy(() => import('./CourseContactHeader'));
const KeyHighlights = lazy(() => import('./KeyHighlights'));
const DetailedCurriculum = lazy(() => import('./DetailedCurriculum'));
const InstructorProfile = lazy(() => import('./InstructorProfile'));
const FormField = lazy(() => import('../base/fields/formField'));

// Import new dynamic components
const CourseCountdownHeader = lazy(() => import('./CourseCountdownHeader'));
const StickyContactBar = lazy(() => import('./StickyContactBar'));
const BookYourSlotPopup = lazy(() => import('./BookYourSlotPopup'));
const CourseRegisterFRMPrep = lazy(() => import('./courseRegisterFRMPrepTab'));
const ProgramScheduleSection = lazy(() => import('./ProgramScheduleSection'));
const FRMHolderJourneySection = lazy(() => import('./FRMHolderJourneySection'));
const CourseCertificationSection = lazy(() => import('./CourseCertificationSection'));
const UpcomingCohortsSection = lazy(() => import('./UpcomingCohorts'));
const MobileCtaBanner = lazy(() => import('./MobileCtaBanner'));
const MobileStickyCtaButton = lazy(() => import('./MobileStickyCtaButton'));
const TestimonialSection = lazy(() => import('./TestimonialSection'));
const PackagePlansSection = lazy(() => import('./PackagePlansSection'));
const WhyChooseThisCourse = lazy(() => import('./WhyChooseThisCourse'));
const AssessmentDetailsSection = lazy(() => import('./AssessmentDetailsSection'));
const TraineesWorkInSection = lazy(() => import('./TraineesWorkInSection'));
const WorkshopDetailsSection = lazy(() => import('./WorkshopDetailsSection'));

// Dynamic import for ToastContainer (only load when needed)
const ToastContainer = dynamic(
  () => import('react-toastify').then(mod => mod.ToastContainer),
  { ssr: false }
);

// Import toast CSS only on client side
if (typeof window !== 'undefined') {
  import('react-toastify/dist/ReactToastify.css');
}

const CourseContactContent = ({ courseId, initialData }) => {
  const router = useRouter();
  const userCountryCode = useSelector(selectUserCountryCode);
  const [courseData, setCourseData] = useState(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHeaderVisible, setIsHeaderisible] = useState(true);
  const mobileFormRef = React.useRef(null);

  const formMethods = useForm({
    mode: 'onBlur',
  });
  const { handleSubmit, reset } = formMethods;

  const scrollToMobileForm = () => {
    if (mobileFormRef.current) {
      mobileFormRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  useEffect(() => {
    if (courseData?.contactFormSchema) {
      const defaultValues = {};
      courseData.contactFormSchema.forEach(field => {
        defaultValues[field.name] = field.defaultValue ||
          (field.fieldType === 'checkbox' ||
            (field.options && field.options.length > 0 && field.fieldType !== 'select')
            ? [] : '');
      });
      reset(defaultValues);
    }
  }, [courseData, reset]);

  const onContactSubmit = async (formData) => {
    if (!courseData?.courseId) {
      toast.error("Course information is missing");
      return;
    }

    setIsSubmitting(true);

    try {
      const processedSubmittedData = courseData.contactFormSchema.map(schemaField => ({
        fieldName: schemaField.name,
        fieldLabel: schemaField.label,
        fieldValue: formData[schemaField.name] ?? null,
      }));

      const response = await fetch(`${baseUrl}/course-contact/inquiry/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseContactPageId: courseData.courseId,
          formId: courseData.courseId,
          submittedData: processedSubmittedData,
          countryCode: userCountryCode,
        }),
      });

      if (!response.ok) throw new Error('Submission failed');

      toast.success("Inquiry sent successfully!");
      reset();
    } catch (err) {
      toast.error("Failed to send inquiry. Please try again.");
      console.error("Submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!courseData) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen text-center p-4">
        <p className="text-lg font-medium text-gray-700">Course not found.</p>
        <Link href="/courses/listings" className="mt-2 text-[#00906D] hover:underline">
          Back to courses
        </Link>
      </div>
    );
  }

  // Prepare data for dynamic components - using API data structure
  const countdownData = {
    showCountdown: courseData.countdownHeader?.showCountdown || false,
    courseTitle: courseData.courseTitle,
    batchType: courseData.countdownHeader?.batchType || 'Live Online Batch',
    batchStartDate: courseData.countdownHeader?.batchStartDate || '1st June',
    nextBatchDate: courseData.countdownHeader?.nextBatchDate || '2025-06-01T10:00:00',
    interviewBookingLink: courseData.countdownHeader?.interviewBookingLink || '#'
  };

  const contactBarData = {
    showContactBar: courseData.stickyContactBar?.showContactBar || false,
    phoneIndia: courseData.stickyContactBar?.phoneIndia || courseData.contactInfo?.phoneWhatsapp?.[0] || '+91-885-970-2673',
    phoneUS: courseData.stickyContactBar?.phoneUS || courseData.contactInfo?.phoneWhatsapp?.[1] || '+1-415-960-7534',
    whatsappIndia: courseData.stickyContactBar?.whatsappIndia || courseData.contactInfo?.phoneWhatsapp?.[0]?.replace(/\D/g, '') || '918859702673',
    whatsappUS: courseData.stickyContactBar?.whatsappUS || courseData.contactInfo?.phoneWhatsapp?.[1]?.replace(/\D/g, '') || '14159607534',
    email: courseData.contactInfo?.email || 'support@riskinn.com',
    callbackFormLink: courseData.stickyContactBar?.callbackFormLink || 'https://form.jotform.com/callbackform'
  };

  const popupData = {
    showPopup: courseData.bookSlotPopup?.showPopup || false,
    popupDelay: courseData.bookSlotPopup?.popupDelay || 5000,
    slotMessage: courseData.bookSlotPopup?.slotMessage || 'Limited seats available! Book your slot now for personalized career guidance.',
    nextBatchInfo: courseData.bookSlotPopup?.nextBatchInfo || 'Next batch starts June 9th',
    modeInfo: courseData.bookSlotPopup?.modeInfo || 'Online + Offline Options',
    duration: courseData.durationText,
    slotsRemaining: courseData.bookSlotPopup?.slotsRemaining || 12,
    bookingUrl: courseData.bookSlotPopup?.bookingUrl || 'https://form.jotform.com/bookslot'
  };
  const handleEnrollClick = () => {
    // Scroll to form for now
    scrollToMobileForm();
    // Later you can add: 
    // - Open enrollment modal
    // - Redirect to payment page
    // - Track analytics event
  };

  const handleDownloadBrochure = async () => {
    // For now, scroll to form
    scrollToMobileForm();
    // Later you can add:
    // - Show email capture modal if not already captured
    // - Direct download if user data exists
    // - Track download event
    // if (courseData.brochureUrl) {
    //   window.open(courseData.brochureUrl, '_blank');
    // }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-gray-50">
      <ToastContainer position="top-center" />

      {/* Course Countdown Header - Fixed position below navbar */}
      {/* <Suspense fallback={null}>
        <CourseCountdownHeader courseData={countdownData} isVisible={isHeaderVisible} setIsVisible={setIsHeaderisible} />
      </Suspense> */}

      {/* Spacer to prevent content from going under fixed countdown header */}
      {/* {countdownData.showCountdown && (
        <div className="h-20 md:h-16"></div>
      )} */}

      {/* Page Banner */}
      <div className={`page-banner bg-gradient-to-r from-[#00906D]/10 via-white to-[#00906D]/10  w-full flex flex-col justify-center items-center text-center shadow-sm ${courseData?.countdownHeader?.showCountdown && isHeaderVisible ? 'mt-[20vh] md:mt-[13vh]' : 'mt-[10vh]'}`}>
        <div className='container relative z-10 mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-row items-center justify-center gap-2 text-sm mb-2 text-gray-600'>
            <Link href="/" className='font-medium hover:text-[#00906D]' prefetch={false}>Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/courses" className='font-medium hover:text-[#00906D]' prefetch={false}>Courses</Link>
            <span className="text-gray-400">/</span>
            <span className='font-semibold text-gray-800 line-clamp-1'>{courseData.pageTitle || 'Course Inquiry'}</span>
          </div>
          {/* <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mt-1'>
            {courseData.pageTitle || 'Course Inquiry'}
          </h1> */}

          <Suspense fallback={<div className="h-40 bg-gray-200 animate-pulse rounded-lg"></div>}>
            <CourseContactHeader
              title={courseData.courseTitle}
              mentorInfo={courseData.mentorInfo}
              bannerTags={courseData.bannerTags}
              completionAwards={courseData.completionAwards}
              onEnrollClick={handleEnrollClick}
              onDownloadClick={handleDownloadBrochure}
            />
          </Suspense>
        </div>
      </div>

      <div className={`container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16`}>
        <div className="flex flex-col lg:flex-row lg:gap-8 xl:gap-12">

          {/* Left Content Column */}
          <div className="w-full lg:w-[60%] xl:w-2/3 space-y-6 mb-10 lg:mb-0">

            <div className="prose prose-sm sm:prose-base max-w-none p-6 rounded-lg bg-white border border-gray-200 shadow-sm text-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Program Overview</h2>
              <p className="whitespace-pre-line">{courseData.programOverview}</p>
            </div>

            <Suspense fallback={<div className="h-60 bg-gray-200 animate-pulse rounded-lg"></div>}>
              <KeyHighlights highlights={courseData.keyHighlights} />
            </Suspense>

            <div className="prose prose-sm sm:prose-base max-w-none p-6 rounded-lg bg-white border border-gray-200 shadow-sm text-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Who Should Explore This Program?</h2>
              <ul className="list-disc pl-5 space-y-1">
                {courseData.whoShouldExplore?.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
            
            {
              courseData.isPodcastRail
              &&
              <FRMPrepTipsSection isCourseContact={true} whichCourse={courseData?.courseId} />
            }

            <Suspense fallback={null}>
              <MobileCtaBanner onScrollToForm={scrollToMobileForm} />
            </Suspense>

            <Suspense fallback={<div className="h-80 bg-gray-200 animate-pulse rounded-lg"></div>}>
              <DetailedCurriculum curriculum={courseData.detailedCurriculum} productionType={courseData?.productionType} />
            </Suspense>

            {
              courseData?.programScheduleSchema && courseData?.programScheduleSchema?.[0] && courseData?.programScheduleSchema?.[0]?.isActive
              &&
              <Suspense fallback={<div className="h-72 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <ProgramScheduleSection programScheduleHeader={courseData?.programScheduleHeader} programScheduleSchema={courseData?.programScheduleSchema} />
              </Suspense>
            }

            {
              courseData?.upcomingCohorts?.isActive
              &&
              <Suspense fallback={<div className="h-72 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <UpcomingCohortsSection programScheduleSchema={courseData?.programScheduleSchema} countdownData={countdownData}/>
              </Suspense>
            }

            {
              courseData?.nextBatchSchema?.isActive
              &&
              <Suspense fallback={<div className="h-60 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <CourseRegisterFRMPrep nextBatchSchema={courseData?.nextBatchSchema} />
              </Suspense>
            }

            {
              courseData?.packagePlans
              &&
              <Suspense fallback={<div className="h-80 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <PackagePlansSection
                  packagePlans={courseData?.packagePlans}
                  onScrollToForm={scrollToMobileForm}
                />
              </Suspense>
            }

            {/* Mobile Contact Form */}
            <div className="lg:hidden flex w-full" ref={mobileFormRef}>
              <div className="bg-white p-6 w-full rounded-lg shadow-lg border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-1 text-center">
                  Interested? Let&apos;s Talk!
                </h2>
                <p className="text-sm text-gray-500 mb-5 text-center">
                  Fill this form to receive the brochure.
                </p>

                <FormProvider {...formMethods}>
                  <form onSubmit={handleSubmit(onContactSubmit)} className="space-y-4">
                    <Suspense fallback={
                      <div className="space-y-4">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="h-16 bg-gray-200 animate-pulse rounded"></div>
                        ))}
                      </div>
                    }>
                      {courseData.contactFormSchema?.map((fieldConfig, id) => {
                        // Map the schema to FormField props
                        const fieldProps = {
                          name: fieldConfig.name,
                          label: fieldConfig.label,
                          type: fieldConfig.fieldType === 'input' ? (fieldConfig.inputType || 'text') : fieldConfig.fieldType,
                          placeholder: fieldConfig.placeholder,
                          rules: fieldConfig.rules,
                          defaultValue: fieldConfig.defaultValue,
                          isInactive: fieldConfig.isInactive,
                          options: fieldConfig.options,
                          rows: fieldConfig.rows,
                          // Add phone-specific props
                          ...(fieldConfig.fieldType === 'phone' && {
                            defaultCountry: fieldConfig.defaultCountry || 'in',
                            preferredCountries: fieldConfig.preferredCountries || ['in', 'us', 'gb', 'ae', 'sg'],
                            onlyCountries: fieldConfig.onlyCountries || []
                          })
                        };

                        return <FormField key={fieldConfig.name} {...fieldProps} />;
                      })}
                    </Suspense>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-base font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
                      >
                        {isSubmitting ? 'Sending...' : 'Connect with a Counsellor'}
                        <PiPaperPlaneRight />
                      </button>
                    </div>
                  </form>
                </FormProvider>
              </div>
            </div>

            {
              courseData?.programTimeline?.isActive
              &&
              <Suspense fallback={<div className="h-80 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <FRMHolderJourneySection
                  programTimeline={courseData?.programTimeline}
                />
              </Suspense>
            }

            {courseData?.assessmentDetails?.isActive && (
              <Suspense fallback={<div className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <AssessmentDetailsSection assessmentDetails={courseData.assessmentDetails} />
              </Suspense>
            )}

            {/* {courseData?.workshopDetails?.isActive && (
              <Suspense fallback={<div className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>}>
                
                <WorkshopDetailsSection workshopDetails={courseData.workshopDetails} />
              </Suspense>
            )} */}


            {
              courseData?.certificate?.providingCertificate
              &&

              <Suspense fallback={<div className="h-96 bg-gray-700 animate-pulse rounded-lg"></div>}>
                <CourseCertificationSection
                  courseTitle={courseData?.courseTitle}
                  courseId={courseData?.courseId}
                  certificate={courseData?.certificate}
                  cheifFaculty={courseData?.cheifFaculty || "Mr. Ripul Dutt"}
                />
              </Suspense>
            }

            {
              courseData?.whyChooseThisCourse?.isActive && (
                <Suspense fallback={<div className="h-80 bg-gray-200 animate-pulse rounded-lg"></div>}>
                  <WhyChooseThisCourse
                    heading={courseData.whyChooseThisCourse.heading}
                    subheading={courseData.whyChooseThisCourse.subheading}
                    points={courseData.whyChooseThisCourse.points}
                    backgroundColor={courseData.whyChooseThisCourse.backgroundColor || "gradient"}
                    layout={courseData.whyChooseThisCourse.layout || "grid"}
                  />
                </Suspense>
              )
            }

            <Suspense fallback={<div className="h-60 bg-gray-200 animate-pulse rounded-lg"></div>}>
              <InstructorProfile instructors={courseData.instructor} courseData={courseData} sectionTitle={courseData?.courseId === "ace-frm-2025-live" || courseData?.courseId === "ace-frm-2025-guided" ? "Faculty for Our FRM Prep" : "Meet Your Mentors"} />
            </Suspense>

            {/* {courseData?.ourTraineesWorkIn && courseData.ourTraineesWorkIn.length > 0 && (
              <Suspense fallback={<div className="h-60 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <TraineesWorkInSection
                  logos={courseData.ourTraineesWorkIn}
                  headline="Our Alumni Work At Leading Organizations"
                  subheading="Join thousands of professionals who have transformed their careers"
                />
              </Suspense>
            )} */}
            {courseData?.testimonials && courseData.testimonials.length > 0 && (
              <Suspense fallback={<div className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <TestimonialSection testimonials={courseData.testimonials} />
              </Suspense>
            )}


            {/* {courseData?.whatsappTestimonials && (
              <Suspense fallback={<div className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <WhatsAppTestimonialsSection testimonialData={courseData.whatsappTestimonials} />
              </Suspense>
            )} */}

            {
              courseData?.relatedCourses && courseData?.relatedCourses?.length > 0 &&
              < Suspense fallback={<div className="h-60 bg-gray-200 animate-pulse rounded-lg"></div>}>
                <CoursesSection courseData={courseData?.relatedCourses} />
              </Suspense>
            }

          </div>

          {/* Right Column (Contact Form) - Desktop */}
          <div className="hidden lg:block w-full lg:w-[40%] xl:w-1/3 lg:sticky lg:top-24 self-start">
            <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-1 text-center">
                Interested? Let&apos;s Talk!
              </h2>
              <p className="text-sm text-gray-500 mb-5 text-center">
                Fill this form to receive brochure.
              </p>

              <FormProvider {...formMethods}>
                <form onSubmit={handleSubmit(onContactSubmit)} className="space-y-4">

                  <Suspense fallback={
                    <div className="space-y-4">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-16 bg-gray-200 animate-pulse rounded"></div>
                      ))}
                    </div>
                  }>
                    {courseData.contactFormSchema?.map((fieldConfig, id) => {
                      // Map the schema to FormField props
                      const fieldProps = {
                        name: fieldConfig.name,
                        label: fieldConfig.label,
                        type: fieldConfig.fieldType === 'input' ? (fieldConfig.inputType || 'text') : fieldConfig.fieldType,
                        placeholder: fieldConfig.placeholder,
                        rules: fieldConfig.rules,
                        defaultValue: fieldConfig.defaultValue,
                        isInactive: fieldConfig.isInactive,
                        options: fieldConfig.options,
                        rows: 1,
                        // Add phone-specific props
                        ...(fieldConfig.fieldType === 'phone' && {
                          defaultCountry: fieldConfig.defaultCountry || 'in',
                          preferredCountries: fieldConfig.preferredCountries || ['in', 'us', 'gb', 'ae', 'sg'],
                          onlyCountries: fieldConfig.onlyCountries || []
                        })
                      };

                      return <FormField key={fieldConfig.name} {...fieldProps} />;
                    })}
                  </Suspense>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#00906D] text-white text-base font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
                    >
                      {isSubmitting ? 'Sending...' : 'Connect with a Counsellor'}
                      <PiPaperPlaneRight />
                    </button>
                  </div>
                </form>
              </FormProvider>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Contact Bar - Bottom */}
      {/* {contactBarData?.showContactBar && ( */}
      <Suspense fallback={null}>
        {/* <StickyContactBar
            contactInfo={contactBarData}
            upcomingBatches={courseData.upcomingBatches || []}
          /> */}

        <StickyContactBar
          contactInfo={{
            "showContactBar": false,
            "phoneIndia": "+91-885-970-2673",
            "phoneUS": "+1-415-960-7534",
            "whatsappIndia": "918859702673",
            "whatsappUS": "14159607534",
            "callbackFormLink": "https://form.jotform.com/callback-request"
          }}
        />
      </Suspense>
      {/* )} */}

      {/* Book Your Slot Popup */}
      {
        popupData?.showPopup && (
          <Suspense fallback={null}>
            {/* <BookYourSlotPopup
            courseData={popupData}
            delay={popupData.popupDelay}
          /> */}
          </Suspense>
        )
      }

      {/* Mobile Sticky CTA Button */}
      {/* <Suspense fallback={null}>
        <MobileStickyCtaButton onScrollToForm={scrollToMobileForm} />
      </Suspense> */}
    </div >
  );
};

export default CourseContactContent;