// components/TeamMemberCard.jsx
"use client"; // Needed for onClick handler

import React from 'react';
import Image from 'next/image';
import { IoAdd } from "react-icons/io5"; // Example add icon
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

// Added 'use client' because it uses an event handler (onOpenModal)
const TeamMemberCard = ({ member, onOpenModal }) => {
  return (
    // Card container - used within InfiniteMovingCards
    <div className="relative h-[100%] w-[280px] max-w-xs overflow-hidden rounded-lg shadow-md sm:w-[320px]">
       {/* Background Image */}
        <Image
            src={getImageWithCacheBuster(member.imageUrl)}
            alt={member.name}
            layout="fill" // Fill the container
            objectFit="cover" // Cover the area, might crop
            priority={true}
            unoptimized={true}
            className=" transition-transform duration-300 ease-in-out " // Grayscale effect on hover
        />

       {/* Dark Gradient Overlay at bottom for text */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

       {/* Text Content & Button Container */}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
             <h3 className="text-lg font-semibold">{member.name}</h3>
             <p className="text-sm opacity-80">{member.title}</p>
        </div>

         {/* Plus Button to Open Modal */}
         <button
            // onClick={() => onOpenModal(member)}
            data-member-id={member.id} 
            className="open-modal-button absolute bottom-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-black backdrop-blur-sm transition-all duration-300 ease-in-out hover:bg-white hover:scale-110 group-hover:opacity-100 md:opacity-0" // Show on hover on desktop
            aria-label={`View details for ${member.name}`}
        >
            <IoAdd size={20} />
        </button>

        {/* Add group class to parent if using hover effects */}
        {/* This should be added by InfiniteMovingCards or the direct parent */}
    </div>
  );
};

export default TeamMemberCard;