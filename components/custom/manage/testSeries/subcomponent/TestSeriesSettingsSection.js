// components/test-series-builder/TestSeriesSettingsSection.jsx
'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import FormField from '@/components/custom/base/fields/formField';

const TestSeriesSettingsSection = ({ isOpen, onToggle, isStartDateOpen, setStartDateOpen, isEndDateOpen, setEndDateOpen }) => {

    const statusOptions = [
        { value: 'draft', label: 'Draft' },
        { value: 'published', label: 'Published' },
        { value: 'private', label: 'Private' },
        { value: 'archived', label: 'Archived' },
    ];
     const durationUnitOptions = [
        { value: 'days', label: 'Days' },
        { value: 'months', label: 'Months' },
        { value: 'years', label: 'Years' },
        { value: 'unlimited', label: 'Unlimited' }, // Handle this value (e.g., set durationValue to 0 or null)
    ];


    return (
        <div className='flex flex-col w-[100%] bg-white border border-gray-200 rounded-md shadow-sm'>
            {/* --- Header --- */}
                        <div
                            className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer border-b border-gray-200 bg-gray-50 rounded-t-md'
                            onClick={onToggle} aria-expanded={isOpen} aria-controls="ts-info-content"
                        >
                            <p className='text-lg font-semibold text-gray-800'>Settings & Publication</p>
                            <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </div>

             {/* --- Content --- */}
             {isOpen && (
                <div className='flex flex-col w-[100%] gap-5 p-5'>
                     <FormField
                        name="seriesStatus"
                        label="Status" type="select"
                        options={statusOptions}
                        rules={{ required: 'Status is required.' }}
                        placeholder="Select status..."
                        labelClassName="font-semibold"
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 font-semibold">
                            Student Access Duration
                        </label>
                        <div className="grid grid-cols-2 gap-4 items-start">
                             <FormField
                                name="accessDurationValue" type="number" placeholder="0"
                                rules={{ min: 0, valueAsNumber: true }}
                                // No separate label needed
                            />
                             <FormField
                                name="accessDurationUnit" type="select"
                                options={durationUnitOptions}
                                // No separate label needed
                                defaultValue={durationUnitOptions.find(o => o.value === 'unlimited')}
                             />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">How long students have access after enrollment/purchase (set 0 or choose Unlimited).</p>
                    </div>


                    {/* Optional Start/End Dates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                         <FormField
                            name="seriesStartDate"
                            label="Enrollment Start Date (Optional)" type="datepicker"
                            open={isStartDateOpen} setOpen={setStartDateOpen}
                            labelClassName="font-semibold"
                            placeholder="Leave blank to start now"
                        />
                         <FormField
                            name="seriesEndDate"
                            label="Enrollment End Date (Optional)" type="datepicker"
                             open={isEndDateOpen} setOpen={setEndDateOpen}
                            labelClassName="font-semibold"
                            placeholder="Leave blank for no end date"
                             // Add validation: endDate > startDate
                        />
                    </div>

                    <FormField
                        name="enrollmentLimit"
                        label="Enrollment Limit (Optional)" type="number"
                        placeholder="0 for unlimited"
                        rules={{ min: 0, valueAsNumber: true }}
                        subLabel="Max students for this test series package."
                        labelClassName="font-semibold"
                    />

                    {/* Add Prerequisites Select/MultiSelect if needed */}

                 </div>
             )}
        </div>
    );
};
TestSeriesSettingsSection.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onToggle: PropTypes.func.isRequired,
    isStartDateOpen: PropTypes.bool.isRequired,
    setStartDateOpen: PropTypes.func.isRequired,
    isEndDateOpen: PropTypes.bool.isRequired,
    setEndDateOpen: PropTypes.func.isRequired,
};
export default TestSeriesSettingsSection;