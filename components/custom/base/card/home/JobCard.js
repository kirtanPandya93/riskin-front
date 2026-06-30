// components/JobCard.jsx
import React from 'react';
import Image from 'next/image';
import { PiMapPin } from 'react-icons/pi'; // Example icons
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const JobCard = ({ job }) => {
  const typeColors = {
    'Full-time': 'bg-blue-100 text-blue-800',
    'Part-time': 'bg-yellow-100 text-yellow-800',
    'Remote': 'bg-green-100 text-green-800',
    'Contract': 'bg-purple-100 text-purple-800',
  };
  const typeColor = typeColors[job.employmentType] || 'bg-gray-100 text-gray-800';

  return (
    // <Link href={job.href || '#'} legacyBehavior>
    <a href={job.href} target="_blank"
      className="group flex flex-col justify-between h-full p-5 rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
    >
      <div>
        {/* Top: Logo, Company, Location */}
        <div className="flex items-start gap-3 mb-4">
          <div>
            <h4 className="text-sm font-semibold text-gray-800 group-hover:text-[#00906D]">{job.companyName}</h4>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <PiMapPin /> {job.location}
            </p>
          </div>
        </div>

        {/* Middle: Title, Type, Skills */}
        <h3 className="text-md font-bold text-gray-900 mb-1 line-clamp-2">{job.jobTitle}</h3>
        {job.employmentType && (
          <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded mb-2 ${typeColor}`}>
            {job.employmentType}
          </span>
        )}
        {job.skills && (
          <p className="text-xs text-gray-500 line-clamp-2 mb-4">
            Skills: {job.skills.join(', ')}
          </p>
        )}
      </div>
      <div className="flex flex-col">
        <p className=''>Hiring for one of these companies</p>
        <div className='flex flex-row items-center gap-3'>
          {
            job.companyLogoUrl && job.companyLogoUrl?.map((data, id) => {
              return (
                <Image
                  key={id}
                  src={getImageWithCacheBuster(data || '/logos/placeholder-logo.png')}
                  alt={`${job.companyName} logo`}
                  width={40}
                  height={40}
                  priority={true}
                  unoptimized={true}
                  className="rounded object-contain border border-gray-100"
                />
              )
            })

          }
        </div>
      </div>

      {/* Bottom: Salary, Apply Button */}
      <div className="mt-auto flex items-end justify-between border-t border-gray-100 pt-3">
        <span className="text-sm font-semibold text-gray-700">{job.salary || 'Not Specified'}</span>
        <span // Changed from button to span for styling consistency within link
          className="inline-block px-4 py-1.5 rounded bg-[#00906D]/10 text-[#00906D] text-xs font-bold transition-colors group-hover:bg-[#00906D] group-hover:text-white"
        >
          Apply Now
        </span>
      </div>
    </a>
    // </Link>
  );
};

export default JobCard;