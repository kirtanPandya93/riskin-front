"use client";

import { useAdminGetAllResearchCategoriesQuery } from '@/app/lib/redux/features/research/adminResearchCategoryApiSlice';
import React, { useState, useEffect, useRef } from 'react';
import { Controller } from 'react-hook-form';
import { PiPlusCircle, PiX, PiSpinnerGap, PiTag } from 'react-icons/pi';

const CategoryChipInput = ({
    name,
    control,
    defaultValue = [], // Always expects an array
    rules,
    label,
    labelClassName,
    subLabel,
    placeholder = "Type or select a category"
}) => {
    const { data: availableCategoriesData, isLoading: isLoadingCategories, isError } = useAdminGetAllResearchCategoriesQuery({ limit: 200 });
    const availableCategories = availableCategoriesData || [];

    const [inputValue, setInputValue] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const inputRef = useRef(null);
    const wrapperRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);

    return (
        <Controller
            name={name}
            control={control}
            defaultValue={defaultValue}
            rules={rules}
            render={({ field: { onChange, value = [] }, fieldState: { error } }) => {
                // Ensure value is always an array
                const selectedChips = Array.isArray(value) ? value : [];
                
                const handleAddChip = (categoryName) => {
                    const trimmedName = categoryName.trim();
                    if (trimmedName && !selectedChips.includes(trimmedName)) {
                        onChange([...selectedChips, trimmedName]);
                    }
                    setInputValue('');
                    setShowSuggestions(false);
                };

                const handleRemoveChip = (chipToRemove) => {
                    onChange(selectedChips.filter(chip => chip !== chipToRemove));
                };

                const handleInputChange = (e) => {
                    setInputValue(e.target.value);
                    if (e.target.value) {
                        setShowSuggestions(true);
                    } else {
                        setShowSuggestions(false);
                    }
                };

                const handleKeyDown = (e) => {
                    if ((e.key === 'Enter' || e.key === ',') && inputValue) {
                        e.preventDefault();
                        handleAddChip(inputValue);
                    }
                };

                const filteredSuggestions = availableCategories
                    .map(cat => cat.name)
                    .filter(catName =>
                        catName.toLowerCase().includes(inputValue.toLowerCase()) &&
                        !selectedChips.includes(catName)
                    );

                return (
                    <div ref={wrapperRef} className="w-full">
                        {label && <label htmlFor={name} className={`block text-sm mb-1 ${labelClassName || 'font-medium text-gray-700'}`}>{label}</label>}
                        <div className={`flex flex-wrap items-center gap-2 p-2 border rounded-lg transition-colors
                                        ${error ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300 focus-within:border-[#00906D] focus-within:ring-1 focus-within:ring-[#00906D]'}`}>
                            {selectedChips.map((chip, index) => (
                                <div key={index} className="flex items-center gap-1 bg-[#00906D]/10 text-[#007a5c] text-xs font-medium px-2.5 py-1 rounded-full">
                                    {chip}
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveChip(chip)}
                                        className="ml-1 text-[#007a5c]/70 hover:text-[#007a5c]"
                                        aria-label={`Remove ${chip}`}
                                    >
                                        <PiX size={12} weight="bold" />
                                    </button>
                                </div>
                            ))}
                            <input
                                ref={inputRef}
                                id={name}
                                type="text"
                                value={inputValue}
                                onChange={handleInputChange}
                                onKeyDown={handleKeyDown}
                                onFocus={() => inputValue && setShowSuggestions(true)}
                                placeholder={selectedChips.length === 0 ? placeholder : "Add more..."}
                                className="flex-grow p-1 text-sm bg-transparent focus:outline-none min-w-[120px]"
                            />
                        </div>
                        {subLabel && <p className="text-xs text-gray-500 mt-1">{subLabel}</p>}
                        {error && <p className="text-red-600 text-xs mt-1">{error.message}</p>}

                        {showSuggestions && (filteredSuggestions.length > 0 || inputValue) && (
                            <div className="relative">
                                <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-y-auto">
                                    {isLoadingCategories ? (
                                        <li className="px-3 py-2 text-xs text-gray-500 flex items-center"><PiSpinnerGap className="animate-spin mr-2" /> Loading categories...</li>
                                    ) : (
                                        <>
                                            {filteredSuggestions.map((suggestion, index) => (
                                                <li
                                                    key={index}
                                                    onClick={() => handleAddChip(suggestion)}
                                                    className="px-3 py-2 text-sm text-gray-700 hover:bg-[#00906D]/10 hover:text-[#007a5c] cursor-pointer"
                                                >
                                                    {suggestion}
                                                </li>
                                            ))}
                                            {inputValue && (
                                                <li
                                                    onClick={() => handleAddChip(inputValue)}
                                                    className="px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 cursor-pointer flex items-center gap-1 border-t"
                                                >
                                                    <PiPlusCircle size={16}/> Add &quot;{inputValue}&quot; as new tag
                                                </li>
                                            )}
                                        </>
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                );
            }}
        />
    );
};

export default CategoryChipInput;