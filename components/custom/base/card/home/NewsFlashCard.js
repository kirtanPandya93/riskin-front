import React from 'react';
import Link from 'next/link';
import {
    PiMegaphoneSimple, PiBriefcase, PiExam, PiUsers,
    PiInfo, PiArrowRight, PiCalendarBlank // Added Calendar Icon
} from 'react-icons/pi';

const typeIconMap = {
    'Course': <PiExam />,
    'Job': <PiBriefcase />,
    'Event': <PiCalendarBlank />,
    'Mentorship': <PiUsers />,
    'General': <PiInfo />,
    'Announcement': <PiMegaphoneSimple />,
};

const NewsFlashCard = ({ item }) => {
    const IconComponent = typeIconMap[item.type] || <PiMegaphoneSimple />; // Default icon

    const formatDate = (dateString) => {
        if (!dateString) return null;
        try {
            // Format as "MMM DD" (e.g., Apr 18)
            return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        } catch (e) {
            console.error("Error parsing date:", dateString, e);
            return dateString; // Return original string if parsing fails
        }
    };
    const formattedDate = formatDate(item.date);

    return (
        // Use list item semantics
        // Added h-full and flex-col to help with layout consistency
        <li className="flex flex-col h-full flex-shrink-0 rounded-lg border border-gray-200/80 bg-white shadow-sm p-4 w-full max-w-[300px] sm:max-w-xs">
            {/* Top Row: Icon & Date */}
            <div className="flex justify-between items-center mb-2">
                <span className="text-[#00906D] text-xl opacity-80 flex-shrink-0">
                    {React.cloneElement(IconComponent, { size: 22 })}
                </span>
                {/* {formattedDate && (
                     <span className="text-[10px] text-gray-400 flex items-center gap-1 whitespace-nowrap ml-2">
                         <PiCalendarBlank/> {formattedDate}
                    </span>
                 )} */}
            </div>

            {/* Content Area */}
            <div className="flex flex-col flex-grow"> {/* flex-grow allows link to be pushed down */}
                {/* Heading */}
                {item.heading && (
                    <h4 className="text-sm font-semibold text-gray-800 leading-snug mb-0.5 line-clamp-2">
                        {item.heading}
                    </h4>
                )}
                {/* Subheading */}
                {item.subheading && (
                    <p className="text-xs text-gray-500 leading-snug mb-1.5 line-clamp-2">
                        {item.subheading}
                    </p>
                )}
                {/* Main Text */}
                <p className="text-xs text-gray-600 leading-normal line-clamp-3 mb-2 flex-grow"> {/* flex-grow takes up space */}
                    {item.text}
                </p>
            </div>

            {/* Optional Link (Pushed to bottom) */}
            {item.link && item.link.href && (
                <div className="mt-auto pt-2 border-t border-gray-100"> {/* mt-auto pushes this down */}
                    <Link href={item.link.href} legacyBehavior>
                        <a className="inline-flex items-center gap-1 text-xs font-semibold text-[#00906D] hover:underline group">
                            {item.link.text || 'Learn More'}
                            <PiArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </a>
                    </Link>
                </div>
            )}
        </li>
    );
};

export default NewsFlashCard;