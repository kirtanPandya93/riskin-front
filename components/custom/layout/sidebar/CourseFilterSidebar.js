// components/CourseFilterSidebar.jsx
"use client"; // For handling user interaction

import React, { useState } from 'react';
import { PiMagnifyingGlass, PiFunnel, PiX, PiCaretUp, PiCaretDown } from "react-icons/pi"; // Icons

// Simple Accordion Item Component
const AccordionItem = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(true); // Default open
    return (
        <div className="border-b border-gray-200 py-4">
            <button
                className="flex justify-between items-center w-full text-left"
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="text-md font-semibold text-gray-800">{title}</h3>
                {isOpen ? <PiCaretUp className="text-gray-500"/> : <PiCaretDown className="text-gray-500"/>}
            </button>
            <div className={`mt-3 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
                {children}
            </div>
        </div>
    );
};


const CourseFilterSidebar = ({ options, filters, onFilterChange, onApply, onReset }) => {
    // Example: Handle checkbox change - calls parent handler
    const handleCheckboxChange = (type, value) => {
        const currentValues = filters[type] || [];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(item => item !== value)
            : [...currentValues, value];
        onFilterChange(type, newValues);
    };

     // Example: Handle price change (assuming radio-like behavior for simplicity here)
     const handlePriceChange = (value) => {
         onFilterChange('priceType', value);
     }

     // Handle search input change
     const handleSearchChange = (e) => {
         onFilterChange('searchTerm', e.target.value);
     }

    return (
        <aside className="w-full lg:w-full border border-gray-200 rounded-lg p-5 bg-white shadow-sm filter-sidebar"> {/* Class for GSAP */}
            {/* Search */}
            <div className="mb-4 relative">
                <label htmlFor="courseSearch" className="sr-only">Search Course</label>
                <input
                    type="text"
                    id="courseSearch"
                    placeholder="Search Course"
                    value={filters.searchTerm || ''}
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-[#00906D] focus:border-[#00906D]"
                />
                 <PiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>

            {/* Filters */}
            <AccordionItem title="Price">
                <div className="space-y-2 text-sm">
                    {options.prices.map(price => (
                        <label key={price} className="flex items-center justify-between cursor-pointer">
                           <span className="flex items-center">
                                <input
                                    type="checkbox" // Using checkbox for multi-select possibility, adjust if needed
                                    checked={(filters.priceType || []).includes(price)}
                                    onChange={() => handleCheckboxChange('priceType', price)}
                                    className="h-4 w-4 rounded border-gray-300 text-[#00906D] focus:ring-[#00906D]"
                                />
                                <span className="ml-2 text-gray-700">{price}</span>
                           </span>
                            {/* Optional: Count */}
                            {/* <span className="text-gray-400">({price === 'Free' ? 4 : 10})</span> */}
                        </label>
                    ))}
                </div>
            </AccordionItem>

            <AccordionItem title="Categories">
                 <div className="space-y-2 text-sm max-h-40 overflow-y-auto pr-1"> {/* Scrollable */}
                    {options.categories.map(category => (
                        <label key={category} className="flex items-center justify-between cursor-pointer">
                            <span className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={(filters.categories || []).includes(category)}
                                    onChange={() => handleCheckboxChange('categories', category)}
                                    className="h-4 w-4 rounded border-gray-300 text-[#00906D] focus:ring-[#00906D]"
                                />
                                <span className="ml-2 text-gray-700">{category}</span>
                            </span>
                             {/* <span className="text-gray-400">(?)</span> */}
                        </label>
                    ))}
                </div>
            </AccordionItem>

             <AccordionItem title="Levels">
                 <div className="space-y-2 text-sm">
                    {options.levels.map(level => (
                        <label key={level} className="flex items-center justify-between cursor-pointer">
                            <span className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={(filters.levels || []).includes(level)}
                                    onChange={() => handleCheckboxChange('levels', level)}
                                    className="h-4 w-4 rounded border-gray-300 text-[#00906D] focus:ring-[#00906D]"
                                />
                                <span className="ml-2 text-gray-700">{level}</span>
                            </span>
                            {/* <span className="text-gray-400">(?)</span> */}
                        </label>
                    ))}
                </div>
            </AccordionItem>

             {/* Add AccordionItem sections for Tags and Author similarly */}


            {/* Buttons */}
            <div className="mt-6 flex gap-3">
                <button
                    onClick={onApply}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2"
                >
                   <PiFunnel/> Apply
                </button>
                 <button
                    onClick={onReset}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-gray-300 bg-gray-100 text-gray-700 text-sm font-medium transition-colors hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                >
                   <PiX/> Reset
                </button>
            </div>
        </aside>
    );
};

export default CourseFilterSidebar;