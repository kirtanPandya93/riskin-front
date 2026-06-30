// components/custom/course-contact/CourseRegisterFRMPrep.js
"use client";

import React from 'react';
import { PiCalendarCheckDuotone, PiClockDuotone, PiRocketLaunchDuotone } from 'react-icons/pi';

const CourseRegisterFRMPrep = ({ nextBatchSchema }) => {
  return (
    <section className="my-8 md:my-12 p-6 md:p-8 rounded-xl bg-gradient-to-br from-[#00906D]/5 via-white to-[#F0F9F7] border border-[#00906D]/20 shadow-lg">
      <div className="max-w-3xl mx-auto text-center">
        <PiRocketLaunchDuotone className="w-14 h-14 text-[#00906D] mx-auto mb-5" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 leading-tight">
          {nextBatchSchema?.headline}
        </h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto text-sm md:text-base">
          {nextBatchSchema?.subheading}
        </p>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-8 text-left">
          <h3 className="text-lg md:text-xl font-semibold text-[#007A5B] mb-5 text-center">
            {nextBatchSchema?.batchesHeading ? nextBatchSchema?.batchesHeading : "Next Batch Starting Soon!"}
          </h3>
          <div className='flex flex-col'>
            {
              nextBatchSchema?.batches && nextBatchSchema?.batches.map((data, index) => {
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-gray-700" key={index}>
                    <div className="flex items-center gap-3 p-3 bg-green-50/70 rounded-lg border border-green-200/80">
                      <PiCalendarCheckDuotone className="w-7 h-7 text-[#00906D] flex-shrink-0" />
                      <div>
                        <p className="font-medium text-sm">{data?.classesType}</p>
                        <p className="text-xs text-gray-500">{data?.sessionDuration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50/70 rounded-lg border border-green-200/80">
                      <PiClockDuotone className="w-7 h-7 text-[#00906D] flex-shrink-0" />
                      <div>
                        <p className="font-medium text-sm">{data?.sessionTime}</p>
                        <p className="text-xs text-gray-500">{data?.recordingStatus}</p>
                      </div>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>

        {/* <a
          href="https://forms.gle/exampleFRMPrepForm" // Replace with your actual registration link
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3.5 rounded-lg bg-[#00906D] text-white text-base font-semibold shadow-md
                     transform transition-all duration-300 ease-in-out
                     hover:bg-[#007A5B] hover:shadow-lg hover:scale-105
                     focus:outline-none focus:ring-2 focus:ring-[#00906D]/70 focus:ring-offset-2"
        >
          Register Now
        </a>
        <p className="text-xs text-gray-500 mt-3">
          Limited seats. Secure your spot today!
        </p> */}
      </div>
    </section>
  );
};

export default CourseRegisterFRMPrep;