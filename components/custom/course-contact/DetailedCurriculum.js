"use client";
import React, { useState } from 'react';
import { PiCaretDown, PiCaretRight, PiFileText, PiVideo, PiExam, PiNotePencil } from 'react-icons/pi';

const CurriculumModuleItem = ({ item }) => {
    const getIcon = (itemType) => {
        switch (itemType?.toLowerCase()) {
            case 'lecture': return <PiVideo />;
            case 'quiz': return <PiExam />;
            case 'assignment': return <PiNotePencil />;
            default: return <PiFileText />;
        }
    };
    return (
        <li className="flex items-center gap-2 py-1.5 px-2 text-sm text-gray-600">
            <span className="text-gray-400">{getIcon(item.type)}</span>
            <span>{item.title}</span>
            {/* Optional: item.duration */}
        </li>
    );
};

const CurriculumSectionItem = ({ section, initialOpen = false, index, totalSections }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    // Parse exam weight to get min and max values
    const parseExamWeight = (weight) => {
        if (!weight) return { min: 0, max: 0 };

        // Check for range format (e.g., "8-12%")
        const rangeMatch = weight.match(/(\d+)-(\d+)%/);
        if (rangeMatch) {
            return { min: parseInt(rangeMatch[1]), max: parseInt(rangeMatch[2]) };
        }

        // Check for single value format (e.g., "12%")
        const singleMatch = weight.match(/(\d+)%/);
        if (singleMatch) {
            const value = parseInt(singleMatch[1]);
            return { min: value, max: value };
        }

        return { min: 0, max: 0 };
    };

    const { min, max } = parseExamWeight(section.examWeight);
    const avgWeight = (min + max) / 2;

    // Color scheme based on weight
    const getWeightColor = (avg) => {
        if (avg >= 30) return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', bar: 'bg-red-500', icon: '🔥' };
        if (avg >= 20) return { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-700', bar: 'bg-orange-500', icon: '⚡' };
        if (avg >= 15) return { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-700', bar: 'bg-yellow-500', icon: '⭐' };
        return { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-700', bar: 'bg-green-500', icon: '✓' };
    };

    const colors = getWeightColor(avgWeight);

    return (
        <div className="border border-gray-200 rounded-lg  group hover:shadow-lg transition-all duration-300 ">
            {/* Exam Weight Badge - Positioned at top right */}

            <button
                className="flex justify-between items-center w-full text-left p-4 bg-gray-50 hover:bg-gray-100 transition-colors relative"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex-1 pr-10 md:pr-32">
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                            <div className="w-8 h-8 rounded-full bg-[#00906D] text-white flex items-center justify-center text-sm font-semibold">
                                {index + 1}
                            </div>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-lg font-semibold text-gray-800 leading-tight">{section.sectionTitle}</h4>
                            {/* Visual Weight Indicator Bar */}
                            {section.examWeight && (
                                <div className="mt-3">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs text-gray-500">Exam Weightage</span>
                                        <div className="flex-1 h-[1px] bg-gray-300"></div>
                                    </div>
                                    <div className="bg-gray-200 rounded-full h-3 relative overflow-hidden">
                                        <div
                                            className={`absolute h-full ${colors.bar} transition-all duration-700 ease-out rounded-full`}
                                            style={{ width: `${avgWeight}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-[10px] font-semibold text-white drop-shadow-md">
                                                {avgWeight >= 10 ? `${Math.round(avgWeight)}% of exam` : ''}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {section.examWeight ? (
                    <div className={` z-10 ${colors.bg} ${colors.border} border rounded-lg px-3 py-1.5 shadow-sm md:w-fit w-[20%] `}>
                        <div className="flex md:flex-row flex-col items-center gap-2 ">
                            <span className="md:text-lg text-xl">{colors.icon}</span>
                            <div className='flex flex-col text-center md:text-left'>
                                <p className="text-[10px] font-medium text-gray-600 uppercase tracking-wider">Exam Weight</p>
                                <p className={`text-sm font-bold ${colors.text}`}>{section.examWeight}</p>
                            </div>
                        </div>
                    </div>
                ) :
                    (
                        <div className="flex items-center">
                            {isOpen ? (
                                <PiCaretDown className="text-gray-500 text-xl" />
                            ) : (
                                <PiCaretRight className="text-gray-500 text-xl" />
                            )}
                        </div>
                    )}
            </button>

            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[3000px]  ' : 'max-h-0'}`}>
                <div className="px-4 pb-4 bg-white border-t border-gray-200 ">
                    <div className="pt-4 pl-11">
                        {section.modules?.map((module, modIndex) => (
                            <div key={modIndex} className="mb-4 last:mb-0">
                                <p className="text-sm font-semibold text-[#00906D] mb-2">{module.title}</p>
                                {
                                    module?.description &&
                                    <p className="text-xs font-[400] text-gray-800 mb-2 whitespace-pre-line">{module.description}</p>
                                }
                                <ul className="space-y-1">
                                    {module.points?.map((point, ptIndex) => (
                                        <li key={ptIndex} className="text-xs text-gray-600 pl-4 relative">
                                            <span className="absolute left-0 top-1.5 w-1 h-1 bg-gray-400 rounded-full"></span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const OGCurriculumSectionItem = ({ section, initialOpen = false, index }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    // Parse exam weight to get min and max values
    const parseExamWeight = (weight) => {
        if (!weight) return { min: 0, max: 0 };

        // Check for range format (e.g., "8-12%")
        const rangeMatch = weight.match(/(\d+)-(\d+)%/);
        if (rangeMatch) {
            return { min: parseInt(rangeMatch[1]), max: parseInt(rangeMatch[2]) };
        }

        // Check for single value format (e.g., "12%")
        const singleMatch = weight.match(/(\d+)%/);
        if (singleMatch) {
            const value = parseInt(singleMatch[1]);
            return { min: value, max: value };
        }

        return { min: 0, max: 0 };
    };

    // Calculate total weight for this section
    const calculateSectionWeight = () => {
        let totalMin = 0;
        let totalMax = 0;

        const { min, max } = parseExamWeight(section.examWeight);
        totalMin += min;
        totalMax += max;

        return { totalMin, totalMax };
    };

    const { totalMin, totalMax } = calculateSectionWeight();
    const sectionWeightText = totalMin === totalMax ? `${totalMin}%` : `${totalMin}-${totalMax}%`;

    // Color scheme for section based on total weight
    const getSectionColor = (avg) => {
        if (avg >= 80) return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', icon: '🔥' };
        if (avg >= 60) return { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-700', icon: '⚡' };
        if (avg >= 40) return { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-700', icon: '⭐' };
        return { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-700', icon: '✓' };
    };

    const avgSectionWeight = (totalMin + totalMax) / 2;
    const sectionColors = getSectionColor(avgSectionWeight);

    const avgWeight = (totalMin + totalMax) / 2;

    // Color scheme based on weight
    const getWeightColor = (avg) => {
        if (avg >= 30) return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', bar: 'bg-red-500', icon: '🔥' };
        if (avg >= 20) return { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-700', bar: 'bg-orange-500', icon: '⚡' };
        if (avg >= 15) return { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-700', bar: 'bg-yellow-500', icon: '⭐' };
        return { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-700', bar: 'bg-green-500', icon: '✓' };
    };

    const colors = getWeightColor(avgWeight);

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden relative group hover:shadow-lg transition-all duration-300">

            <button
                className="flex justify-between items-center w-full text-left p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex-1 pr-5 md:pr-32">
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                            <div className="w-8 h-8 rounded-full bg-[#00906D] text-white flex items-center justify-center text-sm font-semibold">
                                {index + 1}
                            </div>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-800 leading-tight">{section.sectionTitle || section.title}</h4>
                    </div>

                    <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-800 leading-tight">{section.sectionTitle}</h4>
                        {/* Visual Weight Indicator Bar */}
                        {section.examWeight && (
                            <div className="mt-3">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs text-gray-500">Exam Weightage</span>
                                    <div className="flex-1 h-[1px] bg-gray-300"></div>
                                </div>
                                <div className="bg-gray-200 rounded-full h-3 relative overflow-hidden">
                                    <div
                                        className={`absolute h-full ${colors.bar} transition-all duration-700 ease-out rounded-full`}
                                        style={{ width: `${avgWeight}%` }}
                                    >
                                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-[10px] font-semibold text-white drop-shadow-md">
                                            {avgWeight >= 10 ? `${Math.round(avgWeight)}% of exam` : ''}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Section Weight Badge - Positioned at top right */}
                {totalMin > 0 ? (
                    <div className={`z-10 ${sectionColors.bg} ${sectionColors.border} border rounded-lg px-3 py-1.5 shadow-sm  md:w-fit w-[20%]`}>
                        <div className="flex md:flex-row flex-col  items-center gap-2">
                            <span className="md:text-lg text-xl">{sectionColors.icon}</span>
                            <div className='flex flex-col text-center md:text-left'>
                                <p className="text-[10px] font-medium text-gray-600 uppercase tracking-wider">Section Weight</p>
                                <p className={`text-sm font-bold ${sectionColors.text}`}>{sectionWeightText}</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center">
                        {isOpen ? (
                            <PiCaretDown className="text-gray-500 text-xl" />
                        ) : (
                            <PiCaretRight className="text-gray-500 text-xl" />
                        )}
                    </div>

                )}
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[3000px]' : 'max-h-0'}`}>
                <div className="px-4 pb-4 bg-white border-t border-gray-200">
                    <div className="pt-4">
                        {/* Module list with exam weights */}
                        {section.modules ? (
                            <div className="space-y-4">
                                {section.modules.map((module, modIndex) => {
                                    const { min, max } = parseExamWeight(module.examWeight);
                                    const avgWeight = (min + max) / 2;

                                    // Color scheme based on module weight
                                    const getModuleColor = (avg) => {
                                        if (avg >= 30) return { bg: 'bg-red-100', text: 'text-red-700', bar: 'bg-red-500' };
                                        if (avg >= 25) return { bg: 'bg-orange-100', text: 'text-orange-700', bar: 'bg-orange-500' };
                                        if (avg >= 20) return { bg: 'bg-yellow-100', text: 'text-yellow-700', bar: 'bg-yellow-500' };
                                        return { bg: 'bg-green-100', text: 'text-green-700', bar: 'bg-green-500' };
                                    };

                                    const moduleColors = getModuleColor(avgWeight);

                                    return (
                                        <div key={modIndex} className="border border-gray-200 rounded-lg p-4 bg-gray-50/50">
                                            <div className="flex items-start justify-between mb-3">
                                                <h5 className="text-sm font-semibold text-[#00906D] flex-1 pr-4">{module.title}</h5>
                                                {module.examWeight && (
                                                    <div className={`${moduleColors.bg} ${moduleColors.text} px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold`}>
                                                        <span className="text-[10px] font-medium opacity-75">EXAM:</span>
                                                        {module.examWeight}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Module exam weight progress bar */}
                                            {module.examWeight && (
                                                <div className="mb-3">
                                                    <div className="bg-gray-200 rounded-full h-2 relative overflow-hidden">
                                                        <div
                                                            className={`absolute h-full ${moduleColors.bar} transition-all duration-700 ease-out rounded-full`}
                                                            style={{ width: `${avgWeight}%` }}
                                                        >
                                                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                                        </div>
                                                        {/* Range indicator for range values */}
                                                        {min !== max && (
                                                            <div
                                                                className="absolute h-full bg-black/10 rounded-full"
                                                                style={{
                                                                    left: `${min}%`,
                                                                    width: `${max - min}%`
                                                                }}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            <ul className="space-y-1.5">
                                                {module.points?.map((point, ptIndex) => (
                                                    <li key={ptIndex} className="text-xs text-gray-600 pl-4 relative">
                                                        <span className="absolute left-0 top-1.5 w-1 h-1 bg-gray-400 rounded-full"></span>
                                                        {point}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            // Fallback for simple points structure
                            <ul className="space-y-1.5 pl-11">
                                {section.points?.map((point, ptIndex) => (
                                    <li key={ptIndex} className="text-sm text-gray-600 list-disc list-inside">{point}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const DetailedCurriculum = ({ curriculum, productionType }) => {
    if (!curriculum || curriculum.length === 0) return null;
    return (
        <section className="mb-8 p-6 rounded-lg bg-white border border-gray-200 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Detailed Curriculum</h2>
            <div className="space-y-3">

                {productionType === "og"
                    ? curriculum[0].modules.map((section, index) => (
                        <OGCurriculumSectionItem key={index} index={index} section={section} initialOpen={index === 0} />
                    ))
                    :
                    curriculum.map((section, index) => (
                        <CurriculumSectionItem key={index} index={index} section={section} initialOpen={index === 0} />
                    ))
                }
            </div>
        </section>
    );
};
export default DetailedCurriculum;