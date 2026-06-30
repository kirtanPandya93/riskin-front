"use client"
import React, { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import Select from "react-select";
import { RxCross1 } from "react-icons/rx";
import DateField from "./dateField"; // Ensure path is correct
import TimeField from "./timeField";
import LexicalEditor from "./lexicalEditor";
import SwitchInput from "./switchInput";
import ImageUploader from "./ImageUploader";
import AttachmentUploader from "./attachmentUploader";
import PhoneInputField from "./phoneInputField";

const getInputClasses = (isInactive, componentErrors, icon, prefixSymbol) => {
    let base = `w-full text-sm rounded-md border focus:outline-none transition duration-150 ease-in-out py-2 `;
    // Adjust padding based on icons/symbols
    let paddingLeft = 'pl-3'; // Default
    if (icon) paddingLeft = 'pl-10'; // If icon is present
    if (prefixSymbol) paddingLeft = 'pl-7'; // If prefix symbol is present (adjust as needed)
    if (icon && prefixSymbol) paddingLeft = 'pl-12'; // If both are present (adjust)

    base += `${paddingLeft} pr-3 `; // Add left and right padding

    if (isInactive) { 
        base += 'bg-gray-100 text-gray-500 cursor-not-allowed border-gray-300'; 
    } else { 
        base += 'bg-white text-gray-900 placeholder-gray-400 '; 
        if (componentErrors) { 
            base += 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'; 
        } else { 
            base += 'border-gray-300 focus:border-[#00906D] focus:ring-1 focus:ring-[#00906D]'; 
        } 
    }
    return base;
};

const emptyLexicalJsonString = '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';

const FormField = ({
    type,
    label,
    labelClassName,
    subLabel,
    subLabelClassName,
    fieldWidth = 100,
    placeholder,
    className,
    options,
    isMulti,
    id,
    icon,
    startIcon,
    name,
    rules,
    defaultValue,
    isInactive,
    labelIcon: LabelIcon,
    isRange = false,
    frontIconClassName = "text-gray-400",
    minDate,
    maxDate,
    open,
    setOpen,
    prefixSymbol,
    accept,
    apiEndpoint,
    isForQuestions = false, // Add this prop
    ...rest
}) => {

    const [showPassword, setShowPassword] = useState(false);
    const {
        control,
        formState: { errors: formErrors },
        setValue: setFormValue,
        getValues,
    } = useFormContext();

    const handleChipKeyDown = (event, fieldOnChange) => {
        if (event.key === 'Enter' && event.currentTarget.value) {
            event.preventDefault();
            const newChip = event.currentTarget.value.trim();
            const currentChips = getValues(name) || [];
            if (newChip && !currentChips.includes(newChip) && currentChips.length < 5) {
                const updatedChips = [...currentChips, newChip];
                fieldOnChange(updatedChips);
            }
            event.currentTarget.value = '';
        }
    };
    
    const removeChip = (chipToRemove, fieldOnChange) => {
        const currentChips = getValues(name) || [];
        const updatedChips = currentChips.filter((chip) => chip !== chipToRemove);
        fieldOnChange(updatedChips);
    };

    // Use fieldState error directly instead of calling handleFieldError
    const displayError = formErrors[name]?.message;

    // --- Base Label Styling ---
    const baseLabelClass = `block text-sm font-medium text-gray-700 ${labelClassName || ''}`;
    const baseInlineLabelClass = `ml-2 text-sm font-medium text-gray-700 ${labelClassName || ''}`; // For checkbox/radio
    const baseSubLabelClass = `text-xs text-gray-500 mt-1 ${subLabelClassName || ''}`;

    return (
        <>
            <div className={`relative`} style={{ width: `${fieldWidth}%` }}>
                <div>
                    {label && type !== 'switch' && type !== 'lexicalEditor' && (
                        <label htmlFor={id || name} className={baseLabelClass}>
                            {LabelIcon && <LabelIcon className="h-4 w-4" />}
                            <span>{label}</span>
                        </label>
                    )}
                    {subLabel && type !== 'switch' && type !== 'imageUploader' && type !== 'attachmentUploader' && type !== 'lexicalEditor' && (
                        <label htmlFor={id || name} className={baseSubLabelClass}>
                            {subLabel}
                        </label>
                    )}

                    {type === "datepicker" ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue}
                            render={({ field, fieldState }) => {
                                return (
                                    <DateField
                                        name={name}
                                        placeholder={placeholder}
                                        isRange={isRange}
                                        minDate={minDate}
                                        maxDate={maxDate}
                                        open={open}
                                        setOpen={setOpen}
                                    />
                                );
                            }}
                        />
                    ) : type === 'time' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue}
                            render={({ field, fieldState }) => {
                                return (
                                    <TimeField
                                        name={name}
                                        placeholder={placeholder}
                                        isDisabled={isInactive}
                                        rules={rules}
                                    />
                                );
                            }}
                        />
                    ) : type === "select" ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue}
                            render={({ field, fieldState }) => {
                                const selectErrorClass = fieldState.error ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:border-[#00906D] focus:ring-[#00906D]';

                                return (
                                    <>
                                        <Select
                                            isMulti={isMulti}
                                            menuPortalTarget={document.body}
                                            placeholder={placeholder || 'Select...'}
                                            menuPosition={'fixed'}
                                            options={options}
                                            name={name}
                                            {...field}
                                            {...rest}
                                            className={`react-select-container ${className || ''}`}
                                            classNamePrefix="react-select"
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    backgroundColor: isInactive ? '#f3f4f6' : '#ffffff',
                                                    borderColor: state.isFocused ? '#00906D'
                                                        : fieldState.error ? '#ef4444'
                                                            : '#d1d5db',
                                                    borderRadius: '0.375rem',
                                                    minHeight: '42px',
                                                    boxShadow: state.isFocused ? '0 0 0 1px #00906D' : 'none',
                                                    '&:hover': {
                                                        borderColor: fieldState.error ? '#ef4444' : '#a5b4fc',
                                                    },
                                                    fontSize: '0.875rem',
                                                    cursor: isInactive ? 'not-allowed' : 'default',
                                                }),
                                                valueContainer: (base) => ({
                                                    ...base,
                                                    padding: '0.5rem 0.75rem',
                                                }),
                                                placeholder: (base) => ({
                                                    ...base,
                                                    color: '#9ca3af',
                                                }),
                                                input: (base) => ({
                                                    ...base,
                                                    color: '#111827',
                                                }),
                                                singleValue: (base) => ({
                                                    ...base,
                                                    color: isInactive ? '#6b7280' : '#111827',
                                                }),
                                                multiValue: (base) => ({
                                                    ...base,
                                                    backgroundColor: '#e0e7ff',
                                                    borderRadius: '0.25rem',
                                                }),
                                                multiValueLabel: (base) => ({
                                                    ...base,
                                                    color: '#3730a3',
                                                    fontWeight: '500',
                                                    fontSize: '0.875rem',
                                                }),
                                                multiValueRemove: (base) => ({
                                                    ...base,
                                                    color: '#4338ca',
                                                    ':hover': {
                                                        backgroundColor: '#c7d2fe',
                                                        color: '#3730a3',
                                                        cursor: 'pointer',
                                                    },
                                                }),
                                                menu: (base) => ({
                                                    ...base,
                                                    backgroundColor: '#ffffff',
                                                    borderRadius: '0.375rem',
                                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                                                    marginTop: '4px',
                                                }),
                                                menuList: (base) => ({
                                                    ...base,
                                                    padding: '4px 0',
                                                }),
                                                option: (base, { isFocused, isSelected }) => ({
                                                    ...base,
                                                    backgroundColor: isSelected
                                                        ? '#00906D'
                                                        : isFocused
                                                            ? '#f3f4f6'
                                                            : '#ffffff',
                                                    color: isSelected ? '#ffffff' : '#111827',
                                                    padding: '0.5rem 0.75rem',
                                                    fontSize: '0.875rem',
                                                    cursor: 'pointer',
                                                    '&:hover': {
                                                        backgroundColor: isSelected ? '#60a5fa' : '#f3f4f6',
                                                    },
                                                }),
                                                dropdownIndicator: (base) => ({
                                                    ...base,
                                                    color: '#9ca3af',
                                                    padding: '0 8px',
                                                    '&:hover': {
                                                        color: '#6b7280',
                                                    },
                                                }),
                                                clearIndicator: (base) => ({
                                                    ...base,
                                                    color: '#9ca3af',
                                                    padding: '0 8px',
                                                    '&:hover': {
                                                        color: '#6b7280',
                                                    },
                                                }),
                                                noOptionsMessage: (base) => ({
                                                    ...base,
                                                    color: '#6b7280',
                                                    padding: '0.5rem 0.75rem',
                                                }),
                                                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                            }}
                                            id={id || name}
                                            isDisabled={isInactive}
                                        />
                                        {fieldState.error && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {fieldState.error.message}
                                            </p>
                                        )}
                                    </>
                                );
                            }}
                        />
                    ) : type === "chips" ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || []}
                            render={({ field: { onChange: fieldOnChange, value: fieldValue, ...fieldRest }, fieldState }) => {
                                const chips = fieldValue || [];
                                const chipErrorBorderClass = fieldState.error ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300 focus-within:border-[#00906D] focus-within:ring-1 focus-within:ring-[#00906D]';

                                return (
                                    <>
                                        <div
                                            className={`flex flex-wrap gap-2 p-2 mb-1 min-h-[42px] bg-white rounded-md border ${chipErrorBorderClass}`}
                                        >
                                            {chips.map((chip) => (
                                                <div
                                                    key={chip}
                                                    className="bg-[#00d29d] text-[#00906D] text-xs font-medium gap-1 px-2.5 py-1 rounded-full flex items-center"
                                                >
                                                    {chip}
                                                    <button
                                                        type="button"
                                                        className="ml-1 text-[#00906D] hover:text-[#18453a]"
                                                        onClick={() => removeChip(chip, fieldOnChange)}
                                                    >
                                                        <RxCross1 size={12} />
                                                    </button>
                                                </div>
                                            ))}
                                            <input
                                                {...fieldRest}
                                                className={`flex-grow bg-transparent text-sm text-gray-900 py-1 px-1 focus:outline-none ${className || ''} ${chips.length >= 5 ? 'cursor-not-allowed' : ''}`}
                                                type="text"
                                                placeholder={chips.length < 5 ? placeholder : "Max 5 skills"}
                                                onKeyDown={(e) => handleChipKeyDown(e, fieldOnChange)}
                                                id={id || name}
                                                disabled={isInactive || chips.length >= 5}
                                            />
                                        </div>
                                        {chips.length >= 5 && !fieldState.error && (
                                            <p className='text-yellow-600 text-xs'>Maximum 5 skills allowed.</p>
                                        )}
                                        {fieldState.error && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {fieldState.error.message}
                                            </p>
                                        )}
                                    </>
                                );
                            }}
                        />
                    ) : type === "textarea" ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || ''}
                            render={({ field, fieldState }) => {
                                return (
                                    <>
                                        <textarea
                                            {...field}
                                            {...rest}
                                            id={id || name}
                                            rows={rest.rows || 4}
                                            className={`${getInputClasses(isInactive, fieldState.error, false)} ${className || ''}`}
                                            placeholder={placeholder}
                                            disabled={isInactive}
                                        />
                                        {fieldState.error && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {fieldState.error.message}
                                            </p>
                                        )}
                                    </>
                                );
                            }}
                        />
                    ) : type === 'lexicalEditor' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || emptyLexicalJsonString}
                            render={({ field, fieldState }) => {
                                return (
                                    <>
                                        <LexicalEditor
                                            value={field.value}
                                            onChange={field.onChange}
                                            placeholder={placeholder}
                                            fieldStateError={fieldState.error}
                                            isForQuestions={isForQuestions}
                                        />
                                        {fieldState.error && (
                                            <p className="text-red-600 text-xs mt-1">
                                                {fieldState.error.message}
                                            </p>
                                        )}
                                    </>
                                );
                            }}
                        />
                    ) : type === 'number' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue === undefined ? '' : defaultValue}
                            render={({ field, fieldState }) => {
                                const hasIcon = !!icon;
                                return (
                                    <>
                                        <div className="relative flex items-center">
                                            {prefixSymbol && (
                                                <span className="absolute left-3 z-10 text-sm text-gray-500 pointer-events-none">
                                                    {prefixSymbol}
                                                </span>
                                            )}
                                            {icon && (<span className={`absolute z-10 ${prefixSymbol ? 'left-8' : 'left-3'} text-gray-400`}>{/* Icon logic */}</span>)}
                                            <input
                                                {...field}
                                                {...rest}
                                                id={id || name}
                                                className={`${getInputClasses(isInactive, fieldState.error, hasIcon, !!prefixSymbol)} h-[42px] ${className || ''}`}
                                                type="number"
                                                placeholder={placeholder}
                                                disabled={isInactive}
                                                min={rules?.min?.value !== undefined ? rules.min.value : rest.min}
                                                max={rules?.max?.value !== undefined ? rules.max.value : rest.max}
                                                step={rest.step || 'any'}
                                                onChange={(e) => {
                                                    const val = rules?.valueAsNumber ? parseFloat(e.target.value) : e.target.value;
                                                    field.onChange(isNaN(val) ? '' : val);
                                                }}
                                            />
                                        </div>
                                        {fieldState.error && (<p className="text-red-600 text-xs mt-1">{fieldState.error.message}</p>)}
                                    </>
                                );
                            }}
                        />
                    ) : type === 'switch' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || false}
                            render={({ field, fieldState }) => {
                                return (
                                    <div className="flex items-center justify-between">
                                        <div>
                                            {label && (
                                                <label htmlFor={id || name} className={baseLabelClass} onClick={() => !isInactive && field.onChange(!field.value)}>
                                                    {LabelIcon && <LabelIcon className="h-4 w-4 text-gray-600" />}
                                                    <span>{label}</span>
                                                </label>
                                            )}
                                            {subLabel && (<p id={`${id || name}-description`} className={baseSubLabelClass}>{subLabel}</p>)}
                                        </div>
                                        <SwitchInput field={field} isDisabled={isInactive} />
                                        {fieldState.error && (<p className="text-red-600 text-xs mt-1 w-full text-right">{fieldState.error.message}</p>)}
                                    </div>
                                );
                            }}
                        />
                    ) : type === 'checkbox' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || false}
                            render={({ field, fieldState }) => {
                                return (
                                    <div className="flex flex-col">
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                {...field}
                                                id={id || name}
                                                checked={field.value === true}
                                                onChange={(e) => field.onChange(e.target.checked)}
                                                disabled={isInactive}
                                                className={`h-4 w-4 rounded border-gray-300 text-[#00906D] focus:ring-[#00906D] ${isInactive ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${className || ''}`}
                                                aria-describedby={subLabel ? `${id || name}-description` : undefined}
                                            />
                                            {label && (
                                                <label htmlFor={id || name} className={baseInlineLabelClass}>
                                                    {label}
                                                </label>
                                            )}
                                        </div>
                                        {fieldState.error && (<p className="text-red-600 text-xs mt-1">{fieldState.error.message}</p>)}
                                    </div>
                                );
                            }}
                        />
                    ) : type === 'radioGroup' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue}
                            render={({ field, fieldState }) => {
                                return (
                                    <fieldset className="mt-1">
                                        <div className="space-y-3">
                                            {(options || []).map((option) => (
                                                <div key={option.value} className="flex items-center">
                                                    <input
                                                        {...field}
                                                        id={`${name}-${option.value}`}
                                                        type="radio"
                                                        value={option.value}
                                                        checked={field.value === option.value}
                                                        onChange={(e) => field.onChange(e.target.value)}
                                                        disabled={isInactive}
                                                        className={`h-4 w-4 border-gray-300 text-[#00906D] focus:ring-[#00906D] ${isInactive ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${className || ''}`}
                                                    />
                                                    <label htmlFor={`${name}-${option.value}`} className={baseInlineLabelClass}>
                                                        {option.label}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                        {fieldState.error && (<p className="text-red-600 text-xs mt-1">{fieldState.error.message}</p>)}
                                    </fieldset>
                                );
                            }}
                        />
                    ) : type === 'imageUploader' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || ''}
                            render={({ field, fieldState }) => {
                                return (
                                    <ImageUploader
                                        name={name}
                                        label={label}
                                        subLabel={subLabel}
                                        field={field}
                                        rules={rules}
                                        fieldStateError={fieldState.error}
                                    />
                                );
                            }}
                        />
                    ) : type === 'attachmentUploader' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || []}
                            render={({ field, fieldState }) => {
                                return (
                                    <AttachmentUploader
                                        name={name}
                                        label={label}
                                        subLabel={subLabel}
                                        field={field}
                                        rules={rules}
                                        fieldStateError={fieldState.error}
                                        accept={accept}
                                        apiEndpoint={apiEndpoint}
                                    />
                                );
                            }}
                        />
                    ) : type === 'phone' ? (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || ''}
                            render={({ field, fieldState }) => {
                                return (
                                    <>
                                        <PhoneInputField
                                            name={name}
                                            value={field.value}
                                            onChange={field.onChange}
                                            placeholder={placeholder}
                                            isDisabled={isInactive}
                                            fieldStateError={fieldState.error}
                                            defaultCountry={rest.defaultCountry}
                                            preferredCountries={rest.preferredCountries}
                                            onlyCountries={rest.onlyCountries}
                                        />
                                        {fieldState.error && (<p className="text-red-600 text-xs mt-1">{fieldState.error.message}</p>)}
                                    </>
                                );
                            }}
                        />
                    ) : (
                        <Controller
                            name={name}
                            control={control}
                            rules={rules}
                            defaultValue={defaultValue || ''}
                            render={({ field, fieldState }) => {
                                const hasIcon = !!icon;
                                return (
                                    <>
                                        <div className="relative flex items-center">
                                            {prefixSymbol && (
                                                <span className="absolute left-3 z-10 text-sm text-gray-500 pointer-events-none">
                                                    {prefixSymbol}
                                                </span>
                                            )}
                                            {icon && (<span className={`absolute z-10 ${prefixSymbol ? 'left-8' : 'left-3'} text-gray-400`}>{/* Icon logic */}</span>)}
                                            <input
                                                {...field}
                                                {...rest}
                                                id={id || name}
                                                className={`${getInputClasses(isInactive, fieldState.error, hasIcon, !!prefixSymbol)} h-[42px] ${className || ''}`}
                                                type={type === 'password' ? (showPassword ? 'text' : 'password') : type || 'text'}
                                                placeholder={placeholder}
                                                disabled={isInactive}
                                            />
                                            {type === 'password' && (
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword((prev) => !prev)}
                                                    className="absolute top-1/2 right-3 transform -translate-y-1/2 z-10 cursor-pointer text-gray-400 hover:text-gray-600"
                                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                                >
                                                    {showPassword
                                                        ? <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L6.228 6.228" /></svg>
                                                        : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                                                    }
                                                </button>
                                            )}
                                        </div>
                                        {fieldState.error && (<p className="text-red-600 text-xs mt-1">{fieldState.error.message}</p>)}
                                    </>
                                );
                            }}
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default FormField;