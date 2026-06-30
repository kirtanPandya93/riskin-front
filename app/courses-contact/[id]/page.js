// app/courses-contact/[id]/page.js
import { Suspense } from 'react';
import CourseContactContent from '@/components/custom/course-contact/CourseContactContent';
import CourseContactSkeleton from '@/components/custom/course-contact/CourseContactSkeleton';
import { redirect } from 'next/navigation';
import { MdSearchOff } from 'react-icons/md';
import Link from 'next/link';

// Generate static paths for all courses at build time
export async function generateStaticParams() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/courses/ids`);
    if (!res.ok) {
      console.error(`Error fetching course IDs: ${res.status} ${res.statusText}`);
      const errorBody = await res.text();
      console.error('Error body for /courses/ids:', errorBody);
      return [];
    }
    const courseData = await res.json();

    // IMPORTANT: Check if courseData is an array and what its structure is
    if (!Array.isArray(courseData)) {
      console.error('/courses/ids did not return an array. Received:', courseData);
      return []; 
    }

    return courseData.map((item) => {
      if (typeof item === 'object' && item !== null && item.id) {
        return { id: item.id.toString() };
      }
      return { id: item.toString() };
    });
  } catch (error) {
    console.error('Error in generateStaticParams:', error);
    return [];
  }
}

// Static generation with ISR (Incremental Static Regeneration)
export const revalidate = 0; 

async function getCourseData(courseId) {
  if (!courseId) { 
    console.error('getCourseData called with undefined courseId');
    return null;
  }
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/course-contact/${courseId}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      // Log more details on failure
      const errorText = await res.text();
      console.error(`Failed to fetch course data for ${courseId}. Status: ${res.status}. Body: ${errorText}`);
      throw new Error(`Failed to fetch course data for ${courseId}`);
    }

    const data = await res.json();

    return {
      ...data.data
    };
  } catch (error) {
    console.error(`Error fetching course data for ID ${courseId}:`, error);
    return null;
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const courseData = await getCourseData(params.id);

  if (!courseData) {
    return {
      title: 'Course Not Found | Risk Inn',
      description: 'The requested course could not be found.',
      robots: 'noindex, nofollow',
    };
  }

  // Prepare metadata values
  const title = courseData.pageTitle || courseData.courseTitle || 'Professional Course';
  const description = courseData.programOverview?.substring(0, 160) ||
    `Join our ${courseData.courseTitle} program. Transform your career with expert-led training at Risk Inn.`;

  // Construct the full URL for this course
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.riskinn.com';
  const courseUrl = `${baseUrl}/courses-contact/${params.id}`;

  // Logo URL - adjust path as needed
  const logoUrl = `${baseUrl}/images/risk-inn-logo.jpeg`; // Make sure this exists in your public folder

  // Course image - use a default if not provided
  const courseImage = logoUrl;
  // || courseData.courseImage || `${baseUrl}/default-course-banner.jpg`;

  // Instructor name for additional metadata
  const instructorName = courseData.instructor?.[0]?.name || 'Risk Inn Faculty';

  return {
    title: `${title} | Risk Inn`,
    description: description,

    // Open Graph tags (used by LinkedIn and other social platforms)
    openGraph: {
      title: `${title} | Risk Inn`,
      description: description,
      url: courseUrl,
      siteName: 'Risk Inn',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: courseImage,
          width: 1200,
          height: 630,
          alt: `${title} - Course Banner`,
        },
        {
          url: logoUrl,
          width: 500,
          height: 500,
          alt: 'Risk Inn Logo',
        }
      ],
    },

    // Twitter Card tags
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Risk Inn`,
      description: description,
      site: '@RiskInn', // Replace with your Twitter handle
      creator: '@RiskInn',
      images: [courseImage],
    },

    // Additional meta tags
    alternates: {
      canonical: courseUrl,
    },

    // Robots
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    // Additional metadata
    authors: [{ name: instructorName }, { name: 'Risk Inn' }],
    keywords: [
      courseData.courseTitle,
      'professional certification',
      'career development',
      'RiskInn courses',
      'online training',
      ...(courseData.bannerTags || [])
    ].join(', '),


    // Additional Open Graph properties specifically for LinkedIn
    other: {
      'og:logo': logoUrl,
      'og:email': 'support@riskinn.com',
      'og:phone_number': '+91-885-970-2673',
      'article:author': instructorName,
      'article:published_time': new Date().toISOString(),
      'business:contact_data:street_address': 'Your Address',
      'business:contact_data:locality': 'Delhi',
      'business:contact_data:region': 'Delhi',
      'business:contact_data:country_name': 'India',
      'business:contact_data:email': 'ripul.dutt@riskinn.com',
      'business:contact_data:phone_number': '+91-885-970-2673',
      'business:contact_data:website': baseUrl,
    },
  };
}

export default async function CourseContactPage({ params: paramsPromise }) { // Destructure and rename
  const params = await paramsPromise; // Await the promise
  const courseData = await getCourseData(params.id);

  if ((!courseData || !courseData?.isLive) && process.env.NEXT_PUBLIC_APP_DEV_MODE_NODE_ENV === "PRODUCTION") {
    return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white text-center px-4">
      <div className="max-w-md w-full">
        <div className="mb-6">
          {/* Icon uses the custom green color */}
          <MdSearchOff className="mx-auto h-24 w-24 text-[#00906d]" />
        </div>
        <h1 className="text-4xl font-bold text-black">
          Course Not Found
        </h1>
        <p className="mt-4 text-lg text-black">
          We&apos;re sorry, but we couldn&apos;t find the course you were looking for. The course with ID <span className="font-semibold">{params.id}</span> may have been moved or no longer exists.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-block rounded-lg bg-[#00906d] px-6 py-3 text-lg font-medium text-white shadow-md transition-colors hover:bg-[#007a5c] focus:outline-none focus:ring-2 focus:ring-[#00906d] focus:ring-offset-2"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
    );
  }
  return (
    <Suspense fallback={<CourseContactSkeleton />}>
      <CourseContactContent
        courseId={params.id}
        initialData={courseData}
      />
    </Suspense>
  );
}