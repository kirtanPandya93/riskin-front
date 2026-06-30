// app/test-corporate-solutions/random-123/CorporateSolutionsClient.js
"use client";

import dynamic from 'next/dynamic';
import CorporateSolutionsSkeleton from '@/components/custom/corporate-solutions/CorporateSolutionsSkeleton';

// Force dynamic import with no SSR for the content component
const CorporateSolutionsContent = dynamic(
  () => import('@/components/custom/corporate-solutions/CorporateSolutionsContent'),
  { 
    ssr: false,
    loading: () => <CorporateSolutionsSkeleton />
  }
);

export default function CorporateSolutionsClient() {
  return <CorporateSolutionsContent />;
}