// components/custom/base/fields/phoneInputField.js
"use client";
import React, { useEffect, useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const PhoneInputField = ({ 
  name, 
  value, 
  onChange, 
  placeholder = "Enter phone number",
  isDisabled = false,
  fieldStateError,
  defaultCountry = 'in', // Default to India
  preferredCountries = ['in', 'us', 'gb', 'ae', 'sg'],
  onlyCountries = [], // Empty array means all countries are allowed
  ...rest 
}) => {
  const [phoneValue, setPhoneValue] = useState('');

  useEffect(() => {
    // If value exists, set it
    if (value) {
      setPhoneValue(value);
    }
  }, [value]);

  const handleChange = (phone, data, event, formattedValue) => {
    // The phone value includes country code
    setPhoneValue(phone);
    
    // Call the onChange from react-hook-form with formatted value
    onChange(formattedValue || phone);
  };

  return (
    <div className="phone-input-wrapper w-full">
      <PhoneInput
        country={defaultCountry}
        value={phoneValue}
        onChange={handleChange}
        preferredCountries={preferredCountries}
        onlyCountries={onlyCountries.length > 0 ? onlyCountries : undefined}
        placeholder={placeholder}
        disabled={isDisabled}
        inputProps={{
          name: name,
          id: name,
          className: `phone-number-input ${fieldStateError ? 'error' : ''}`,
        }}
        containerClass="react-tel-input-container"
        inputClass="react-tel-input"
        buttonClass="flag-dropdown-button"
        dropdownClass="country-dropdown"
        searchClass="search-box"
        enableSearch={true}
        searchPlaceholder="Search countries..."
        disableSearchIcon={false}
        containerStyle={{ width: '100%' }}
        inputStyle={{ width: '100%' }}
        {...rest}
      />
      
      <style jsx global>{`
        /* Container styling */
        .phone-input-wrapper {
          width: 100% !important;
        }
        
        .phone-input-wrapper .react-tel-input-container {
          width: 100% !important;
          position: relative !important;
          display: block !important;
        }
        
        /* Input field styling - matching other form fields */
        .phone-input-wrapper .react-tel-input {
          width: 100% !important;
          display: block !important;
          box-sizing: border-box !important;
          height: 42px !important;
          font-size: 0.875rem !important; /* text-sm */
          line-height: 1.25rem !important;
          border: 1px solid ${fieldStateError ? '#ef4444' : '#d1d5db'} !important; /* border-red-500 or border-gray-300 */
          border-radius: 0.375rem !important; /* rounded-md */
          background-color: ${isDisabled ? '#f3f4f6' : '#ffffff'} !important; /* bg-gray-100 or bg-white */
          color: ${isDisabled ? '#6b7280' : '#111827'} !important; /* text-gray-500 or text-gray-900 */
          padding: 0.5rem 0.75rem !important; /* py-2 px-3 */
          padding-left: 52px !important; /* Space for flag */
          transition-property: all !important;
          transition-duration: 150ms !important;
          transition-timing-function: ease-in-out !important;
        }
        
        /* Placeholder styling */
        .phone-input-wrapper .react-tel-input::placeholder {
          color: #9ca3af !important; /* placeholder-gray-400 */
          opacity: 1 !important;
        }
        
        /* Focus state - remove inner focus and add to container */
        .phone-input-wrapper .react-tel-input:focus {
          outline: none !important;
          outline-offset: 0 !important;
          border-color: ${fieldStateError ? '#ef4444' : '#00906D'} !important;
          box-shadow: 0 0 0 1px ${fieldStateError ? '#ef4444' : '#00906D'} !important;
        }
        
        /* Remove any default browser focus styles */
        .phone-input-wrapper .react-tel-input:focus-visible {
          outline: none !important;
        }
        
        .phone-input-wrapper .react-tel-input:-moz-focusring {
          outline: none !important;
        }
        
        /* Flag dropdown button styling */
        .phone-input-wrapper .flag-dropdown-button {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          bottom: 0 !important;
          background-color: transparent !important;
          border: none !important;
          border-radius: 0.375rem 0 0 0.375rem !important;
          padding: 0 !important;
          width: 52px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          z-index: 1 !important;
        }
        
        /* Remove focus from flag button */
        .phone-input-wrapper .flag-dropdown-button:focus,
        .phone-input-wrapper .flag-dropdown-button:focus-visible {
          outline: none !important;
          box-shadow: none !important;
        }
        
        /* Flag dropdown arrow */
        .phone-input-wrapper .flag-dropdown-button .arrow {
          border-color: #6b7280 transparent transparent !important; /* text-gray-500 */
          border-width: 4px 4px 0 4px !important;
          margin-left: 4px !important;
        }
        
        /* Selected flag styling */
        .phone-input-wrapper .selected-flag {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 0 !important;
          position: relative !important;
        }
        
        .phone-input-wrapper .selected-flag:hover {
          background-color: rgba(0, 0, 0, 0.05) !important;
        }
        
        /* Flag image */
        .phone-input-wrapper .selected-flag .flag {
          margin-right: 0 !important;
        }
        
        /* Country dropdown styling */
        .phone-input-wrapper .country-dropdown {
          background-color: #ffffff !important;
          border: 1px solid #d1d5db !important; /* border-gray-300 */
          border-radius: 0.375rem !important; /* rounded-md */
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) !important; /* shadow-lg */
          margin-top: 4px !important;
          max-height: 200px !important;
          overflow-y: auto !important;
          position: absolute !important;
          z-index: 9999 !important;
          min-width: 280px !important;
        }
        
        /* Country list items */
        .phone-input-wrapper .country-dropdown .country {
          padding: 0.5rem 0.75rem !important; /* py-2 px-3 */
          font-size: 0.875rem !important; /* text-sm */
          color: #111827 !important; /* text-gray-900 */
          display: flex !important;
          align-items: center !important;
          transition-property: background-color !important;
          transition-duration: 150ms !important;
          cursor: pointer !important;
        }
        
        .phone-input-wrapper .country-dropdown .country:hover {
          background-color: #f3f4f6 !important; /* bg-gray-100 */
        }
        
        .phone-input-wrapper .country-dropdown .country.highlight {
          background-color: #00906D !important;
          color: #ffffff !important;
        }
        
        /* Country name and dial code */
        .phone-input-wrapper .country-dropdown .country .country-name {
          margin-right: 0.5rem !important;
          flex: 1 !important;
        }
        
        .phone-input-wrapper .country-dropdown .country .dial-code {
          color: #6b7280 !important; /* text-gray-500 */
          font-size: 0.875rem !important;
        }
        
        .phone-input-wrapper .country-dropdown .country.highlight .dial-code {
          color: #e5e7eb !important; /* text-gray-200 */
        }
        
        /* Search box styling */
        .phone-input-wrapper .search-box {
          width: calc(100% - 16px) !important;
          margin: 8px !important;
          padding: 0.5rem 0.75rem !important; /* py-2 px-3 */
          font-size: 0.875rem !important; /* text-sm */
          border: 1px solid #d1d5db !important; /* border-gray-300 */
          border-radius: 0.375rem !important; /* rounded-md */
          background-color: #ffffff !important;
          color: #111827 !important; /* text-gray-900 */
          transition-property: all !important;
          transition-duration: 150ms !important;
        }
        
        .phone-input-wrapper .search-box:focus {
          outline: none !important;
          border-color: #00906D !important;
          box-shadow: 0 0 0 1px #00906D !important;
        }
        
        /* Disabled state */
        .phone-input-wrapper .react-tel-input:disabled {
          cursor: not-allowed !important;
          background-color: #f3f4f6 !important; /* bg-gray-100 */
          color: #6b7280 !important; /* text-gray-500 */
        }
        
        .phone-input-wrapper .react-tel-input:disabled + .flag-dropdown-button {
          cursor: not-allowed !important;
          opacity: 0.5 !important;
        }
        
        /* Error state */
        .phone-input-wrapper .phone-number-input.error {
          border-color: #ef4444 !important; /* border-red-500 */
        }
        
        .phone-input-wrapper .phone-number-input.error:focus {
          border-color: #ef4444 !important;
          box-shadow: 0 0 0 1px #ef4444 !important; /* focus:ring-1 focus:ring-red-500 */
        }
        
        /* Remove all focus outlines from internal elements */
        .phone-input-wrapper input:focus,
        .phone-input-wrapper input:focus-visible,
        .phone-input-wrapper button:focus,
        .phone-input-wrapper button:focus-visible,
        .phone-input-wrapper .react-tel-input:focus,
        .phone-input-wrapper .react-tel-input:focus-visible {
          outline: none !important;
          outline-width: 0 !important;
          outline-offset: 0 !important;
          -webkit-tap-highlight-color: transparent !important;
        }
        
        /* Override any library default focus styles */
        .phone-input-wrapper .form-control:focus,
        .phone-input-wrapper .react-tel-input.form-control:focus {
          outline: none !important;
          box-shadow: none !important;
        }
        
        /* Scrollbar styling for dropdown */
        .phone-input-wrapper .country-dropdown::-webkit-scrollbar {
          width: 6px !important;
        }
        
        .phone-input-wrapper .country-dropdown::-webkit-scrollbar-track {
          background: #f3f4f6 !important; /* bg-gray-100 */
        }
        
        .phone-input-wrapper .country-dropdown::-webkit-scrollbar-thumb {
          background: #d1d5db !important; /* bg-gray-300 */
          border-radius: 3px !important;
        }
        
        .phone-input-wrapper .country-dropdown::-webkit-scrollbar-thumb:hover {
          background: #9ca3af !important; /* bg-gray-400 */
        }
        
        /* Responsive adjustments */
        @media (max-width: 640px) {
          .phone-input-wrapper .country-dropdown {
            max-height: 150px !important;
            min-width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PhoneInputField;