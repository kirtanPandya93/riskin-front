"use client";

import { selectIsLoading } from '@/app/lib/redux/features/ui/uiSlice';
import React from 'react';
import { useSelector } from 'react-redux';

const GlobalLoader = () => {
    const isLoading = useSelector(selectIsLoading);

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-sm">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-[#00906D]"></div>
        </div>
    );
};

export default GlobalLoader;
