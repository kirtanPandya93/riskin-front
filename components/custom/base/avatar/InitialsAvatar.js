"use client"; 

import { generateInitials, getDeterministicColor } from '@/utils/avatarUtils';
import React from 'react';

const InitialsAvatar = ({ name, size = 'md' }) => {
    const initials = generateInitials(name);
    const bgColorClass = getDeterministicColor(name);

    const sizeClasses = {
        sm: 'h-8 w-8 text-xs',
        md: 'h-9 w-9 text-sm', 
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-lg',
        '3xl': 'h-32 w-32 text-3xl font-bold',
    };

    const currentSizeClass = sizeClasses[size] || sizeClasses.md; 

    return (
        <div
            className={`flex items-center justify-center rounded-full font-semibold text-white focus:outline-none ${currentSizeClass} ${bgColorClass}`}
            title={name || 'User Avatar'} 
            aria-label={`Avatar for ${name || 'User'}`}
        >
           {initials}
        </div>
    );
};

export default InitialsAvatar;