import React from 'react';
import TimePicker from 'react-time-picker';
import { useFormContext, Controller, useController } from 'react-hook-form';
import 'react-time-picker/dist/TimePicker.css';
import './CustomTimePicker.css';
import { MdOutlineAccessTime } from 'react-icons/md';


const TimeField = ({
    name,
    label,
    isDisabled = false, // Default value
    icon,
    rules,
    // placeholder and className were not used in the original TSX, but could be added if needed
}) => {
    const { control } = useFormContext();
    // Get fieldState directly using useController to access errors
    const { fieldState } = useController({ name, control, rules });

    // Removed internal 'error' state as fieldState.error is sufficient

    return (
        <div className="relative">
            {label && (
                <label className="block text-sm font-medium text-[#FFFFFFA8] mb-1"> {/* Added margin-bottom */}
                    {label}
                </label>
            )}
            <Controller
                name={name}
                control={control}
                rules={rules} // Pass rules to Controller
                render={({ field: { onChange, onBlur, value } }) => ( // Get RHF field props
                    <>
                        {/* Container div for styling the input+icon */}
                        <div
                            className={`flex flex-row bg-[#2F2F2B] h-[38px] items-center rounded-md px-2 gap-2 peer border-[1px] ${
                                fieldState.error // Check error directly from fieldState
                                    ? 'border-red-500' // Error border
                                    : 'border-transparent focus-within:border-green-500' // Default and focus border
                            } w-full`}
                        >
                            <TimePicker
                                onChange={onChange} // Use RHF's onChange
                                onBlur={onBlur} // Use RHF's onBlur
                                value={value} // Use RHF's value
                                className={`custom-time-picker`} // Apply custom styling class
                                clearIcon={null} // Hide the clear icon
                                clockIcon={null} // Hide the default clock icon
                                format="hh:mm a" // Use 12-hour format with AM/PM
                                disableClock={false} // Keep the clock popup enabled
                                disabled={isDisabled} // Control disabled state
                                name={name} // Pass name attribute
                                openClockOnFocus={true} // Open clock on focus for better UX
                                // Add other react-time-picker props as needed
                            />
                            {/* Conditional rendering for the icon */}
                            <div className="flex-shrink-0"> {/* Prevent icon from shrinking */}
                                {icon ? icon : <MdOutlineAccessTime className="text-[20px] text-white" />}
                            </div>
                        </div>
                        {/* Display RHF validation error message */}
                        {fieldState.error && (
                            <p className="text-[#CC1E1E] text-[12px] font-400 pt-[2px]">
                                {fieldState.error.message}
                            </p>
                        )}
                    </>
                )}
            />
        </div>
    );
};

export default TimeField;