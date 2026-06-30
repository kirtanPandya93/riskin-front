"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    PiUserCircle, PiEnvelopeSimple, PiShieldCheck, PiCalendarBlank,
    PiEye, PiPencilSimple, PiStopCircle, PiPlayCircle, PiUserList
} from 'react-icons/pi';
import InitialsAvatar from '@/components/custom/base/avatar/InitialsAvatar'; // Adjust path if needed

const AdminUserCard = ({ user, onEditRole, onToggleActive, onViewProfile }) => {
  if (!user) return null;

  const cardBg = user.isActive ? 'bg-white' : 'bg-gray-100 opacity-80';
  const statusColor = user.isActive ? 'text-green-600' : 'text-red-600';
  const statusText = user.isActive ? 'Active' : 'Suspended';
  const roleColor = user.role === 'superadmin' ? 'bg-purple-100 text-purple-700'
                  : user.role === 'instructor' ? 'bg-blue-100 text-blue-700'
                  : 'bg-green-100 text-green-700'; // Default for 'student'

  return (
    <div className={`rounded-lg shadow-lg overflow-hidden border border-gray-200/80 hover:shadow-xl transition-all duration-300 ease-in-out flex flex-col h-full ${cardBg}`}>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center mb-4">
          {user.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={user.name || 'User Avatar'}
              width={48}
              height={48}
              className="rounded-full object-cover mr-4 border-2 border-gray-300"
            />
          ) : (
            <div className="mr-4">
                <InitialsAvatar name={user.name || 'User'} size="lg" />
            </div>
          )}
          <div className="flex-grow">
            <h3
              className="text-base font-bold text-gray-800 hover:text-[#00906D] transition-colors duration-200 line-clamp-1 cursor-pointer"
              onClick={() => onViewProfile(user.id)} // Assuming user.id exists
              title={user.name}
            >
              {user.name || 'Unnamed User'}
            </h3>
            <p className="text-xs text-gray-500 line-clamp-1" title={user.email}>
              {user.email || 'No email'}
            </p>
          </div>
        </div>

        <div className="space-y-1.5 text-xs mb-4">
          <div className="flex items-center text-gray-600">
            <PiShieldCheck size={14} className="mr-1.5 text-gray-400" />
            Role: <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${roleColor}`}>{user.role || 'N/A'}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <PiCalendarBlank size={14} className="mr-1.5 text-gray-400" />
            Last Login: <span className="ml-1 font-medium text-gray-700">{user.lastLogin || 'N/A'}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <span className={`mr-1.5 w-2.5 h-2.5 rounded-full ${user.isActive ? 'bg-green-500' : 'bg-red-500'}`}></span>
            Status: <span className={`ml-1 font-semibold ${statusColor}`}>{statusText}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto pt-3 border-t border-gray-200/70 flex flex-wrap items-center justify-end gap-2">
          <button
            onClick={() => onViewProfile(user.id)}
            title="View User Profile"
            className="p-2 rounded-md text-xs font-medium flex items-center gap-1 text-gray-500 hover:bg-gray-100 hover:text-blue-600 transition-colors"
          >
            <PiUserList size={16} /> View
          </button>
          {/* <button
            onClick={() => onEditRole(user.id)}
            title="Edit User Role"
            className="p-2 rounded-md text-xs font-medium flex items-center gap-1 text-gray-500 hover:bg-gray-100 hover:text-orange-600 transition-colors"
          >
            <PiPencilSimple size={16} /> Edit Role
          </button> */}
          <button
            onClick={() => onToggleActive(user.id, !user.isActive)}
            title={user.isActive ? "Suspend User" : "Activate User"}
            className={`p-2 rounded-md text-xs font-medium flex items-center gap-1.5
                        ${user.isActive ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'}`}
          >
            {user.isActive ? <PiStopCircle size={16} /> : <PiPlayCircle size={16} />}
            {user.isActive ? 'Suspend' : 'Activate'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminUserCard;
