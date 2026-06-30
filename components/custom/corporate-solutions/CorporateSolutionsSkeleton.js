// components/custom/corporate-solutions/CorporateSolutionsSkeleton.js
"use client";

import React from 'react';

const CorporateSolutionsSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50 animate-pulse">
      {/* Hero Skeleton */}
      <div className="h-screen bg-gradient-to-br from-gray-200 to-gray-300">
        <div className="container mx-auto px-4 py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="h-8 w-48 bg-gray-300 rounded-full mx-auto mb-8"></div>
            <div className="h-16 w-3/4 bg-gray-300 rounded mx-auto mb-4"></div>
            <div className="h-12 w-1/2 bg-gray-300 rounded mx-auto mb-8"></div>
            <div className="flex justify-center gap-4">
              <div className="h-12 w-32 bg-gray-300 rounded-lg"></div>
              <div className="h-12 w-32 bg-gray-300 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Skeleton */}
      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center">
                <div className="h-12 w-12 bg-gray-300 rounded-full mx-auto mb-2"></div>
                <div className="h-8 w-20 bg-gray-300 rounded mx-auto mb-1"></div>
                <div className="h-4 w-24 bg-gray-200 rounded mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section Skeleton */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="h-8 w-32 bg-gray-300 rounded"></div>
              <div className="h-6 w-full bg-gray-200 rounded"></div>
              <div className="h-6 w-full bg-gray-200 rounded"></div>
              <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
              <div className="space-y-2 mt-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-12 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-48 bg-gray-300 rounded-xl"></div>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Skeleton */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-8 w-48 bg-gray-300 rounded mx-auto mb-4"></div>
            <div className="h-6 w-64 bg-gray-200 rounded mx-auto"></div>
          </div>
          <div className="flex gap-4 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-1 h-32 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-100 rounded-2xl"></div>
        </div>
      </div>

      {/* Programs Skeleton */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-8 w-48 bg-gray-300 rounded mx-auto mb-4"></div>
            <div className="h-6 w-64 bg-gray-200 rounded mx-auto"></div>
          </div>
          <div className="flex gap-6 overflow-hidden">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-96 h-[500px] bg-gray-200 rounded-2xl"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Section Skeleton */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="h-64 bg-gray-300 rounded-2xl"></div>
              <div className="h-32 bg-gray-200 rounded-xl"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-24 bg-gray-200 rounded-xl"></div>
                <div className="h-24 bg-gray-200 rounded-xl"></div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-2xl p-8">
              <div className="h-8 w-48 bg-gray-300 rounded mb-6"></div>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i}>
                    <div className="h-4 w-24 bg-gray-300 rounded mb-2"></div>
                    <div className="h-10 w-full bg-gray-200 rounded"></div>
                  </div>
                ))}
                <div className="h-12 w-full bg-gray-300 rounded-lg mt-6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorporateSolutionsSkeleton;