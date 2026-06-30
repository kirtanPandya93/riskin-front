"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiPencilSimple, PiEye, PiToggleLeft, PiToggleRight, PiTrash } from 'react-icons/pi'; // Example icons
import { convertToDirectGoogleDriveImageUrl } from '@/utils/imageUtils';

const AdminResearchPaperCard = ({ paper, onEdit, onToggleActive, onDelete, onView }) => {
  if (!paper) return null;

  const cardBg = paper.isActive ? 'bg-white' : 'bg-gray-100 opacity-70';
  const statusColor = paper.isActive ? 'text-green-500' : 'text-red-500';
  const statusText = paper.isActive ? 'Active' : 'Inactive';

  return (
    <div className={`rounded-lg shadow-lg overflow-hidden border border-gray-200/80 hover:shadow-xl transition-all duration-300 ease-in-out flex flex-col h-full ${cardBg}`}>
      {paper.imageUrl && (
        <div className="relative w-full h-40 sm:h-44 group cursor-pointer" onClick={() => onView(paper.href)}>
          <Image
            src={convertToDirectGoogleDriveImageUrl(paper?.imageUrl)}
            alt={paper.title || 'Research Paper Image'}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-300 group-hover:scale-105"
          />
          {paper.categoryTags && paper.categoryTags.length > 0 && (
            <div className="absolute top-2 left-2 flex flex-wrap gap-1 z-10">
              {paper.categoryTags.slice(0, 2).map(tag => (
                <span key={tag} className="text-[9px] uppercase font-semibold bg-[#00906D]/70 text-white px-1.5 py-0.5 rounded-sm backdrop-blur-sm">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="p-4 flex flex-col flex-grow">
        <div>
          <h3
            className="text-base font-bold text-gray-800 hover:text-[#00906D] transition-colors duration-200 line-clamp-2 mb-1 cursor-pointer"
            onClick={() => onView(paper.href)}
            title={paper.title}
          >
            {paper.title || 'Untitled Research Paper'}
          </h3>
          <p className="text-xs text-gray-500 mb-1">
            By: <span className="font-medium text-gray-600">{paper.author || 'N/A'}</span>
          </p>
          <p className="text-xs text-gray-500 mb-2">
            Date: <span className="font-medium text-gray-600">{paper.date || 'N/A'}</span> | Status: <span className={`font-semibold ${statusColor}`}>{paper.status || statusText}</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto pt-3 border-t border-gray-200/70 flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => onToggleActive(paper.id, !paper.isActive)}
            title={paper.isActive ? "Deactivate Paper" : "Activate Paper"}
            className={`p-2 rounded-md transition-colors text-xs font-medium flex items-center gap-1.5
                        ${paper.isActive ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
          >
            {paper.isActive ? <PiToggleRight size={16} className="text-red-600" /> : <PiToggleLeft size={16} className="text-green-600" />}
            {paper.isActive ? 'Deactivate' : 'Activate'}
          </button>
          <div className="flex items-center gap-2">
            <button
                onClick={() => onView(paper.href)}
                title="View Live Paper"
                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-[#00906D] transition-colors"
            >
                <PiEye size={18} />
            </button>
            <button
                onClick={() => onEdit(paper.id)}
                title="Edit Paper"
                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-blue-600 transition-colors"
            >
                <PiPencilSimple size={18} />
            </button>
            <button
                onClick={() => onDelete(paper.id)}
                title="Delete Paper"
                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-red-600 transition-colors"
            >
                <PiTrash size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminResearchPaperCard;
