// DateField.jsx
import React, { useEffect, useMemo, useRef } from 'react';
import { Calendar } from 'react-date-range';
import { useFormContext, Controller, useController } from 'react-hook-form';
import 'react-date-range/dist/styles.css';          // Base styles for react-date-range
import 'react-date-range/dist/theme/default.css';   // Default theme for react-date-range
import { format, isDate } from 'date-fns';
import { FaCalendarAlt } from 'react-icons/fa'; // Keep using the calendar icon

const DateField = ({
    name,
    placeholder,
    className, // Allows passing extra classes specifically to the input element if needed
    isRange = false,
    icon, // Allow custom icon override
    minDate,
    maxDate,
    open,
    setOpen,
    // Removed label prop as FormField handles label rendering above
    fieldStateError // Accept error state from FormField's Controller
}) => {
    const { control } = useFormContext();
    // No need for useController here if fieldStateError is passed down
    // const { fieldState } = useController({ name, control });
    const dropdownRef = useRef(null);

    const formatDate = (date) => {
        if (date && isDate(new Date(date))) {
            return format(new Date(date), 'yyyy-MM-dd'); // Standard format
        }
        return '';
    };

    const minDateObj = useMemo(() => {
        try { return minDate ? new Date(minDate) : undefined; } catch (e) { return undefined; }
    }, [minDate]);

    const maxDateObj = useMemo(() => {
        try { return maxDate ? new Date(maxDate) : undefined; } catch (e) { return undefined; }
    }, [maxDate]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        if (open) { document.addEventListener('mousedown', handleClickOutside); }
        return () => { document.removeEventListener('mousedown', handleClickOutside); };
    }, [open, setOpen]);

    // --- Determine Border/Focus Style based on props ---
    const getBorderClasses = () => {
        if (fieldStateError) {
            return 'border-red-500 ring-1 ring-red-500'; // Error state
        }
        if (open) {
             // Match focus style when open
             return 'border-[#00906D] ring-1 ring-[#00906D]';
        }
        // Default state + standard hover/focus-within for the wrapper
        return 'border-gray-300 focus-within:border-[#00906D] focus-within:ring-1 focus-within:ring-[#00906D]';
    };

    return (
        <div className="relative w-full"> {/* Ensure it takes full width */}
            <Controller
                name={name}
                control={control}
                render={({ field: { onChange, value } }) => {
                    const handleSelect = (date) => {
                        onChange(date);
                        setOpen(false);
                    };

                    return (
                        <>
                            {/* --- Input Display Area --- */}
                            <div
                                className={`flex flex-row bg-white h-[42px] items-center rounded-md px-3 gap-2 border ${getBorderClasses()} w-full cursor-pointer transition duration-150 ease-in-out`} // Updated styles
                                onClick={() => setOpen(!open)}
                            >
                                <input
                                    value={formatDate(value) || ''}
                                    // Inherit most styles from parent div, ensure transparency and focus removal
                                    className={`flex-grow bg-transparent text-sm h-full rounded-md focus:outline-none cursor-pointer ${value ? 'text-gray-900' : 'text-gray-400 placeholder-gray-400'} ${className || ''}`}
                                    placeholder={placeholder}
                                    readOnly
                                    aria-haspopup="true" // Accessibility
                                    aria-expanded={open} // Accessibility
                                />
                                {/* --- Icon --- */}
                                <div className="flex-shrink-0 text-gray-500"> {/* Icon color */}
                                     {icon ? icon : <FaCalendarAlt size={16} />} {/* Standard size */}
                                </div>
                            </div>

                            {/* --- Calendar Dropdown --- */}
                            {open && (
                                <div className="absolute z-20 top-full mt-1 right-0" ref={dropdownRef}> {/* Increased z-index */}
                                    {!isRange ? (
                                        <Calendar
                                            date={value ? new Date(value) : new Date()}
                                            onChange={handleSelect}
                                            color={'#00906D'} // Tailwind blue-500 for accent
                                            minDate={minDateObj}
                                            maxDate={maxDateObj}
                                            className="rounded-md shadow-lg border border-gray-200" // Style calendar popup
                                            // Customize range colors if needed via rangeColors prop
                                        />
                                    ) : null /* Add DateRangePicker here if isRange is true */}
                                </div>
                            )}

                            {/* Error message rendering is handled by FormField */}
                        </>
                    );
                }}
            />
        </div>
    );
};


export default DateField;