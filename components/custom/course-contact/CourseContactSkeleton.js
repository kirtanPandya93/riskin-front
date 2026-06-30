// components/custom/course-contact/CourseContactSkeleton.js
"use client";

import React from 'react';

const CourseContactSkeleton = () => {
  return (
    <div className="flex flex-col min-h-screen w-full bg-gray-50 animate-pulse">
      {/* Header Skeleton */}
      <div className="page-banner bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 h-[30vh] md:h-[25vh] w-full flex flex-col justify-center items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-row items-center justify-center gap-2 mb-2">
            <div className="h-4 w-12 bg-gray-300 rounded"></div>
            <div className="h-4 w-2 bg-gray-300 rounded"></div>
            <div className="h-4 w-16 bg-gray-300 rounded"></div>
            <div className="h-4 w-2 bg-gray-300 rounded"></div>
            <div className="h-4 w-24 bg-gray-300 rounded"></div>
          </div>
          <div className="h-10 w-96 max-w-full bg-gray-300 rounded mx-auto"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:gap-8 xl:gap-12">
          {/* Left Content Column Skeleton */}
          <div className="w-full lg:w-[60%] xl:w-2/3 space-y-6 mb-10 lg:mb-0">
            {/* Course Header Skeleton */}
            <div className="p-6 rounded-lg bg-white border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gray-300 rounded"></div>
                <div className="h-4 w-32 bg-gray-300 rounded"></div>
              </div>
              <div className="h-8 w-3/4 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 w-1/2 bg-gray-300 rounded mb-3"></div>
              <div className="flex gap-2">
                <div className="h-6 w-20 bg-gray-300 rounded-full"></div>
                <div className="h-6 w-24 bg-gray-300 rounded-full"></div>
                <div className="h-6 w-16 bg-gray-300 rounded-full"></div>
              </div>
            </div>

            {/* Program Overview Skeleton */}
            <div className="p-6 rounded-lg bg-white border border-gray-200">
              <div className="h-6 w-40 bg-gray-300 rounded mb-4"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-300 rounded"></div>
                <div className="h-4 w-full bg-gray-300 rounded"></div>
                <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
              </div>
            </div>

            {/* Key Highlights Skeleton */}
            <div className="p-6 rounded-lg bg-white border border-gray-200">
              <div className="h-6 w-32 bg-gray-300 rounded mb-4"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-md">
                    <div className="w-6 h-6 bg-gray-300 rounded"></div>
                    <div className="flex-1">
                      <div className="h-4 w-24 bg-gray-300 rounded mb-1"></div>
                      <div className="h-3 w-full bg-gray-300 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Skeleton */}
            <div className="p-6 rounded-lg bg-white border border-gray-200">
              <div className="h-6 w-40 bg-gray-300 rounded mb-4"></div>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border border-gray-200 rounded-md p-3 bg-gray-100">
                    <div className="h-5 w-48 bg-gray-300 rounded"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor Skeleton */}
            <div className="p-6 rounded-lg bg-white border border-gray-200">
              <div className="h-6 w-40 bg-gray-300 rounded mb-4"></div>
              <div className="flex gap-4 p-4 border border-gray-200 rounded-lg">
                <div className="w-32 h-32 bg-gray-300 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-6 w-40 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 w-32 bg-gray-300 rounded mb-3"></div>
                  <div className="space-y-1">
                    <div className="h-3 w-full bg-gray-300 rounded"></div>
                    <div className="h-3 w-full bg-gray-300 rounded"></div>
                    <div className="h-3 w-3/4 bg-gray-300 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Form) Skeleton */}
          <div className="w-full lg:w-[40%] xl:w-1/3 lg:sticky lg:top-24 self-start">
            <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
              <div className="h-6 w-48 bg-gray-300 rounded mx-auto mb-2"></div>
              <div className="h-4 w-40 bg-gray-300 rounded mx-auto mb-5"></div>
              
              {/* Form Fields Skeleton */}
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i}>
                    <div className="h-4 w-20 bg-gray-300 rounded mb-2"></div>
                    <div className="h-10 w-full bg-gray-300 rounded"></div>
                  </div>
                ))}
                <div className="pt-2">
                  <div className="h-11 w-full bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseContactSkeleton;