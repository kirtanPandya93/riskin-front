"use client";
import React from 'react';
// Dynamically import icons for highlights
import * as PiIcons from 'react-icons/pi';

const KeyHighlights = ({ highlights }) => {
    if (!highlights || highlights.length === 0) return null;
    return (
        <section className="mb-8 p-6 rounded-lg bg-white border border-gray-200 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Key Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {highlights.map((highlight, i) => {
                    const IconComponent = PiIcons[highlight.icon] || PiIcons.PiCheckCircleFill; // Fallback icon
                    return (
                        <div key={i} className="flex items-start gap-3 p-3 bg-gray-50/70 rounded-md border border-gray-200/60">
                            <span className="text-[#00906D] text-xl mt-0.5 flex-shrink-0">
                                <IconComponent />
                            </span>
                            <div>
                                <h4 className="text-sm font-medium text-gray-700">{highlight.title}</h4>
                                <p className="text-xs text-gray-500 leading-snug">{highlight.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
export default KeyHighlights;