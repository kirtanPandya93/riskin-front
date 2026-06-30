// components/SidebarAccordionItem.jsx (adjust path as needed)
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { PiCaretDown, PiCaretRight } from 'react-icons/pi'; // Or Up/Down

const SidebarAccordionItem = ({ item, onLinkClick }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasSubItems = item.detail && item.detail.length > 0;

    const handleToggle = () => {
        if (hasSubItems) {
            setIsOpen(!isOpen);
        } else if (item.href) {
             // If it's a direct link without sub-items, treat click as navigation
             onLinkClick(); // Close sidebar
        }
    };

    // Determine if the item itself is a link or just a header for sub-items
     const ItemWrapper = hasSubItems ? 'button' : (item.href ? Link : 'div');
     const wrapperProps = hasSubItems
        ? { onClick: handleToggle, 'aria-expanded': isOpen }
        : (item.href ? { href: item.href, onClick: onLinkClick } : {});


    return (
        <div className="border-b border-gray-200 last:border-b-0">
            {/* Main Item Button/Link */}
             <ItemWrapper
                {...wrapperProps} // Spread props for button or Link
                className="flex justify-between items-center w-full py-3 px-4 text-left text-md font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
                <span>{item.title}</span>
                {/* Show caret only if there are sub-items */}
                {hasSubItems && (
                    isOpen ? <PiCaretDown className="w-4 h-4 text-gray-500" /> : <PiCaretRight className="w-4 h-4 text-gray-500" />
                )}
            </ItemWrapper>

            {/* Collapsible Sub-Items */}
            {hasSubItems && (
                // Animate using max-height for smooth transition
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
                    <ul className="pl-6 border-l-2 border-[#00906D]/50 ml-4 my-2"> {/* Indent and add left border */}
                        {item.detail.map((subItem) => (
                            <li key={subItem.id || subItem.title}>
                                <Link
                                    href={subItem.href || '#'} // Use href from subItem
                                    onClick={onLinkClick} // Close sidebar on sub-item click
                                    className="block py-2 px-2 text-sm text-gray-600 hover:text-[#00906D] hover:bg-[#00906D]/5 rounded-md transition-colors"
                                >
                                    {subItem.title}
                                     {/* Optional: Add tags like "NEW" here if needed */}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default SidebarAccordionItem;