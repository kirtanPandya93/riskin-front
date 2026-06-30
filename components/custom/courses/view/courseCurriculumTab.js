// components/CourseCurriculumTab.jsx
"use client"; // Needed for accordion state

import React, { useState } from 'react';
import {
    PiCaretUp, PiCaretDown, PiFileText, PiVideo,
    PiExam, PiLockSimple, PiClock, PiNotePencil
} from "react-icons/pi"; // Import relevant icons

// Reusable Accordion Item for Curriculum
const CurriculumAccordionItem = ({ section, initialOpen = false }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    const getIcon = (itemType) => {
        switch (itemType?.toLowerCase()) {
            case 'lecture': return <PiVideo />;
            case 'quiz': return <PiExam />;
            case 'assignment': return <PiNotePencil />;
            default: return <PiFileText />;
        }
    };

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden mb-3">
            {/* Accordion Header Button */}
            <button
                className="flex justify-between items-center w-full text-left p-4 bg-[#00906D]/10 hover:bg-[#00906D]/20 transition-colors" // Use primary accent for header
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="text-md font-semibold text-[#00906D]">{section.title}</h3>
                {isOpen ? <PiCaretUp className="text-[#00906D]" /> : <PiCaretDown className="text-[#00906D]" />}
            </button>

            {/* Accordion Content */}
            {/* Animate open/close using max-height */}
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px]' : 'max-h-0'}`}>
                 {/* List of Items */}
                 <ul className="divide-y divide-gray-100">
                     {section.items?.map((item, index) => (
                        <li key={item.id || index} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 sm:p-4 gap-2 text-sm bg-white hover:bg-gray-50/50">
                            {/* Left: Icon, Type, Title */}
                            <div className="flex items-center gap-3 flex-grow w-full sm:w-auto">
                                <span className="text-gray-400">{getIcon(item.type)}</span>
                                <span className="font-medium text-gray-800 line-clamp-1">{item.title}</span>
                            </div>
                             {/* Right: Duration, Lock */}
                            <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto justify-end pl-5 sm:pl-0">
                                {item.isLocked && (
                                     <PiLockSimple className="w-4 h-4 text-gray-400" title="Locked Content"/>
                                )}
                                {item.duration && (
                                    <span className="inline-flex items-center gap-1 text-gray-500 text-xs">
                                        <PiClock /> {item.duration}
                                    </span>
                                )}
                            </div>
                        </li>
                     ))}
                 </ul>
            </div>
        </div>
    );
};


// Main Tab Component
const CourseCurriculumTab = ({ curriculum = [], description = "Explore the structured learning path designed to take you from fundamentals to advanced topics." }) => {

    // Calculate total counts (optional)
    const totalSections = curriculum.length;
    const totalItems = curriculum.reduce((sum, section) => sum + (section.items?.length || 0), 0);

    return (
        // Add prose styles if desired, or style manually
        <div className="text-gray-700">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">Course Curriculum</h2>
            <p className="text-sm text-gray-600 mb-6">{description}</p>
             {/* Optional: Summary line */}
             {/* <p className="text-sm text-gray-500 mb-6 border-t border-b border-gray-200 py-2">
                 {totalSections} Sections • {totalItems} Lectures/Quizzes • [Total Duration]
             </p> */}

            {/* Accordion Sections */}
            <div className="space-y-3">
                {curriculum.map((section, index) => (
                    <CurriculumAccordionItem
                        key={section.id || index}
                        section={section}
                        initialOpen={index === 0} // Open the first section by default
                    />
                ))}
                 {curriculum.length === 0 && (
                    <p className="text-gray-500">Curriculum details are not yet available.</p>
                 )}
            </div>
        </div>
    );
};

export default CourseCurriculumTab;