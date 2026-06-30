"use client";

import React from 'react';
import { PiFileText, PiEye, PiEnvelope, PiClock, PiArrowRight } from 'react-icons/pi';
import { HiArchiveBox, HiOutlineSparkles } from "react-icons/hi2";
import { BiMessageSquareDetail } from "react-icons/bi";
import { RiVipCrownFill } from "react-icons/ri";

const AdminFormSubmissionCard = ({ submission, onViewDetails, onArchive }) => {
  if (!submission) return null;

  const statusConfig = {
    'New': { 
      bg: 'from-blue-500 to-indigo-600', 
      text: 'text-white',
      icon: '✨',
      glow: 'shadow-blue-500/30'
    },
    'Viewed': { 
      bg: 'from-emerald-500 to-green-600', 
      text: 'text-white',
      icon: '✓',
      glow: 'shadow-emerald-500/30'
    },
    'Archived': { 
      bg: 'from-gray-400 to-gray-600', 
      text: 'text-white',
      icon: '📦',
      glow: 'shadow-gray-400/20'
    },
    'Follow Up': { 
      bg: 'from-amber-500 to-orange-600', 
      text: 'text-white',
      icon: '🔔',
      glow: 'shadow-amber-500/30'
    },
  };

  const statusInfo = statusConfig[submission.status] || statusConfig['New'];
  const statusBg = statusInfo.bg;
  const statusText = statusInfo.text;
  const statusGlow = statusInfo.glow;
  
  // Format submission time
  const submissionDate = new Date(submission.submittedAt);
  const formattedDate = submissionDate.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
  const formattedTime = submissionDate.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  // Get priority indicator (new submissions within 24h are priority)
  const isNewPriority = submission.status === 'New' && 
    (Date.now() - submissionDate.getTime()) < 24 * 60 * 60 * 1000;

  // Display first 2 key fields from submittedData as highlights
  const highlightFields = submission.submittedData?.slice(0, 3);

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out overflow-hidden border border-gray-100 hover:border-gray-200 flex flex-col h-full"
      onClick={() => onViewDetails(submission.id)}
    >
      {/* Premium gradient border effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#00906D] via-emerald-400 to-[#00906D] opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />
      
      {/* Priority Badge */}
      {isNewPriority && (
        <div className="absolute top-4 right-4 z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full blur-lg opacity-75 animate-pulse" />
            <div className="relative bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
              <RiVipCrownFill size={14} />
              PRIORITY
            </div>
          </div>
        </div>
      )}

      {/* Header Section with Status */}
      <div className="relative p-6 pb-0">
        {/* <div className="flex items-start justify-between mb-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${statusBg} ${statusText} text-xs font-bold shadow-lg ${statusGlow}`}>
            <span>{statusInfo.icon}</span>
            <span className="uppercase tracking-wider">{submission.status || 'Unknown'}</span>
          </div>
        </div> */}

        {/* Form and Course Info */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-gradient-to-br from-[#00906D]/10 to-emerald-100 rounded-lg">
              <PiFileText size={20} className="text-[#00906D]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 text-sm line-clamp-1" title={submission.formName || submission.formId}>
                {submission.courseName || submission.formId}
              </h3>
              {submission.courseName && (
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-1" title={submission.courseName}>
                  {submission.courseName}
                </p>
              )}
            </div>
          </div>

          {/* User Information Card */}
          {submission.userName && (
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00906D] to-emerald-600 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-lg">
                      {submission.userName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  {submission.status === 'New' && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-sm truncate">
                    {submission.userName}
                  </h4>
                  {submission.userEmail && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <PiEnvelope size={12} className="text-gray-400 flex-shrink-0" />
                      <p className="text-xs text-gray-600 truncate" title={submission.userEmail}>
                        {submission.userEmail}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Submission Time with Enhanced Display */}
          <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg px-3 py-2 border border-blue-100">
            <PiClock size={16} className="text-blue-600" />
            <div className="flex-1">
              <p className="text-xs font-semibold text-blue-900">{formattedDate}</p>
              <p className="text-xs text-blue-700">{formattedTime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Preview Section */}
      {highlightFields && highlightFields.length > 0 && (
        <div className="px-6 py-4 flex-grow">
          <div className="bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 rounded-xl p-4 border border-amber-200 relative overflow-hidden">
            <div className="absolute top-2 right-2">
              <HiOutlineSparkles className="text-amber-400" size={20} />
            </div>
            <div className="flex items-center gap-2 mb-3">
              <BiMessageSquareDetail size={16} className="text-amber-600" />
              <h5 className="text-xs font-bold text-amber-900 uppercase tracking-wider">Key Information</h5>
            </div>
            <div className="space-y-2">
              {highlightFields.map((field) => (
                <div key={field.fieldName} className="relative">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 mt-1.5 flex-shrink-0" />
                    <div className="flex-1">
                      <span className="text-xs font-semibold text-gray-700">{field.fieldLabel}:</span>
                      <p className="text-xs text-gray-600 mt-0.5 line-clamp-2 leading-relaxed">
                        {String(field.fieldValue)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons Section */}
      {/* <div className="p-6 pt-0 mt-auto">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onViewDetails(submission.id)}
            className="flex-1 group/btn bg-gradient-to-r from-[#00906D] to-emerald-600 text-white px-4 py-3 rounded-xl font-semibold text-sm hover:from-[#00a57e] hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300" />
            <PiEye size={18} className="relative z-10" />
            <span className="relative z-10">View Details</span>
            <PiArrowRight size={16} className="relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </button>
          
          {submission.status !== 'Archived' && (
            <button
              onClick={() => onArchive(submission.id)}
              title="Archive Submission"
              className="group/archive p-3 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl hover:from-orange-100 hover:to-orange-200 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <HiArchiveBox size={20} className="text-gray-600 group-hover/archive:text-orange-600 transition-colors duration-300" />
            </button>
          )}
        </div>
      </div> */}

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#00906D] via-emerald-400 to-[#00906D] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
  );
};

export default AdminFormSubmissionCard;