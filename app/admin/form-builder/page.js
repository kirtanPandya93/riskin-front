// app/admin/form-builder/page.jsx (Example path)
"use client";

import React, { useRef } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { PiPlusCircle, PiTrash, PiArrowUp, PiArrowDown, PiFloppyDisk } from 'react-icons/pi';
import { toast, ToastContainer } from 'react-toastify'; // For feedback
import 'react-toastify/dist/ReactToastify.css'; // Base styles for toast

// --- GSAP --- (Optional animation)
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
// ---

// Reusable Input for the builder itself
const BuilderInput = ({ label, name, register, errors, ...rest }) => (
    <div>
        <label htmlFor={name} className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
        <input
            id={name}
            className={`w-full px-3 py-1.5 border rounded-md text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-[#00906D] focus:border-[#00906D] ${errors ? 'border-red-500' : 'border-gray-300'}`}
            {...register(name)}
            {...rest}
        />
        {errors && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
    </div>
);

// Reusable Select for the builder
const BuilderSelect = ({ label, name, register, errors, children, ...rest }) => (
    <div>
        <label htmlFor={name} className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
        <select
            id={name}
            className={`w-full px-3 py-1.5 border rounded-md text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-[#00906D] focus:border-[#00906D] bg-white ${errors ? 'border-red-500' : 'border-gray-300'}`}
            {...register(name)}
            {...rest}
        >
            {children}
        </select>
        {errors && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
    </div>
);

// --- Main Form Builder Component ---
const FormBuilderPage = () => {
    const pageRef = useRef(null);
    const { register, control, handleSubmit, watch, reset, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            formName: '',
            formDescription: '',
            fields: [{ // Start with one empty field example
                label: '',
                name: '', // Needs to be unique within the form
                fieldType: 'input',
                inputType: 'text',
                placeholder: '',
                optionsString: '', // Temporary field for options input
                validation: { required: false }
            }]
        },
        mode: 'onChange' // Validate as user types for builder UX
    });

    // useFieldArray hook to manage the dynamic list of fields
    const { fields, append, remove, move } = useFieldArray({
        control,
        name: "fields" // Name of the array field in the form state
    });

    // Watch field type changes to show/hide relevant config options
    const watchedFields = watch("fields");

    // Handle final submission of the form schema
    const onSubmit = async (data) => {

        // ** IMPORTANT: Add data transformation here **
        // 1. Validate uniqueness of field 'name' values
        const fieldNames = data.fields.map(f => f.name);
        if (new Set(fieldNames).size !== fieldNames.length) {
            toast.error("Field 'Internal Name' must be unique for each field.", { position: "top-center" });
            return;
        }

        // 2. Convert optionsString to options array for select/checkbox/radio
        const processedData = {
            ...data,
            fields: data.fields.map(field => {
                const { optionsString, ...rest } = field; // Destructure to remove temp field
                if (['select', 'checkbox', 'radio'].includes(field.fieldType) && optionsString) {
                    // Simple split by comma, trim whitespace. Assumes "value:label" format.
                    // Error handling for format would be needed in a real app.
                    const options = optionsString.split(',').map(opt => {
                        const [value, label] = opt.split(':').map(s => s.trim());
                        return { value: value || label, label: label || value }; // Use label as value if no colon
                    }).filter(opt => opt.label); // Filter out empty options
                    return { ...rest, options };
                }
                return rest; // Return field without optionsString or options if not applicable
            })
        };

        // try {
        //    await saveFormSchemaMutation(processedData).unwrap();
        //    toast.success("Form Schema Saved Successfully!", { position: "top-center" });
        //    reset(); // Optionally reset after successful save
        // } catch (err) {
        //    toast.error(err?.data?.message || "Failed to save form schema.", { position: "top-center" });
        // }

        alert('Check console for processed schema. API call not implemented.');
    };

    // Add a new blank field configuration block
    const addField = () => {
        append({
            label: '',
            name: '',
            fieldType: 'input', // Default new field to 'input'
            inputType: 'text',
            placeholder: '',
            optionsString: '',
            validation: { required: false }
        });
    };

    // --- GSAP Animation (Optional) ---
    useGSAP(() => {
        gsap.from(pageRef.current.querySelector('.form-builder-header'), { opacity: 0, y: -30, duration: 0.6 });
        gsap.from(pageRef.current.querySelectorAll('.field-config-card'), { opacity: 0, y: 30, duration: 0.5, stagger: 0.1, delay: 0.3 });
        gsap.from(pageRef.current.querySelectorAll('.add-field-button, .save-button'), { opacity: 0, y: 30, duration: 0.5, delay: 0.5 });
    }, { scope: pageRef });
    // --- End GSAP Animation ---

    return (
        <div ref={pageRef} className="container mx-auto px-4 py-12">
            <ToastContainer /> {/* Container for toast notifications */}
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-lg shadow border border-gray-200">
                <div className="form-builder-header mb-8 pb-4 border-b border-gray-200">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                        Dynamic Form Builder
                    </h1>
                    <p className="text-sm text-gray-600">
                        Create or modify form schemas that will be saved and used to generate forms dynamically.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Form Metadata */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-dashed border-gray-300 rounded-md bg-gray-50/50">
                        <BuilderInput
                            label="Form Name / ID *"
                            name="formName"
                            register={register}
                            errors={errors.formName}
                            validation={{ required: 'Form Name is required' }} // Changed validation syntax for RHF v7+
                            placeholder="e.g., userProfileForm, courseFeedback"
                        />
                        <BuilderInput
                            label="Form Description (Optional)"
                            name="formDescription"
                            register={register}
                            errors={errors.formDescription}
                            placeholder="Brief description of the form's purpose"
                        />
                    </div>

                    {/* Dynamic Fields Section */}
                    <h2 className="text-lg font-semibold text-gray-800 pt-4">Form Fields</h2>
                    <div className="space-y-4">
                        {fields.map((field, index) => {
                            // Get the current type for conditional rendering
                            const currentFieldType = watchedFields?.[index]?.fieldType;

                            return (
                                <div key={field.id} className="field-config-card p-4 border border-gray-300 rounded-md bg-white shadow-sm relative">
                                    <p className="text-xs font-semibold text-gray-500 absolute top-1 right-2">Field #{index + 1}</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                        {/* Label */}
                                        <BuilderInput
                                            label="Field Label *"
                                            name={`fields.${index}.label`}
                                            register={register}
                                            errors={errors.fields?.[index]?.label}
                                            validation={{ required: 'Label is required' }}
                                            placeholder="e.g., Your Full Name"
                                        />
                                        {/* Internal Name */}
                                        <BuilderInput
                                            label="Internal Name * (Unique, no spaces)"
                                            name={`fields.${index}.name`}
                                            register={register}
                                            errors={errors.fields?.[index]?.name}
                                            validation={{
                                                required: 'Internal name is required',
                                                pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, underscore' }
                                            }}
                                            placeholder="e.g., fullName, user_email"
                                        />
                                        {/* Field Type Select */}
                                        <BuilderSelect
                                            label="Field Type *"
                                            name={`fields.${index}.fieldType`}
                                            register={register} // Pass register directly
                                            errors={errors.fields?.[index]?.fieldType}
                                            validation={{ required: 'Field type is required' }}
                                        >
                                            <option value="input">Text Input</option>
                                            <option value="textarea">Text Area</option>
                                            <option value="select">Dropdown (Single Select)</option>
                                            <option value="checkbox">Checkboxes (Multi-Select)</option>
                                            <option value="radio">Radio Buttons (Single Select)</option>
                                            {/* Add more types like 'date', 'number', 'password' as inputType variations */}
                                        </BuilderSelect>

                                        {/* --- Conditional Fields based on Type --- */}

                                        {/* Input Type (for fieldType 'input') */}
                                        {currentFieldType === 'input' && (
                                            <BuilderSelect
                                                label="Input Specific Type"
                                                name={`fields.${index}.inputType`}
                                                register={register}
                                                errors={errors.fields?.[index]?.inputType}
                                                defaultValue="text" // Default to text
                                            >
                                                <option value="text">Text</option>
                                                <option value="email">Email</option>
                                                <option value="password">Password</option>
                                                <option value="number">Number</option>
                                                <option value="date">Date</option>
                                                <option value="tel">Telephone</option>
                                            </BuilderSelect>
                                        )}

                                        {/* Options (for select, checkbox, radio) */}
                                        {(currentFieldType === 'select' || currentFieldType === 'checkbox' || currentFieldType === 'radio') && (
                                            <div className="md:col-span-2 lg:col-span-3">
                                                <BuilderInput
                                                    label="Options (comma-separated, format: value:Label)"
                                                    name={`fields.${index}.optionsString`}
                                                    register={register}
                                                    errors={errors.fields?.[index]?.optionsString}
                                                    placeholder="e.g., student:Student, professional:Professional"
                                                    // Add validation if options are required for these types
                                                    validation={{
                                                        required: 'Options are required for this field type'
                                                    }}
                                                />
                                                <p className="text-[10px] text-gray-500 mt-0.5">Example: `frm1:FRM Part I, frm2:FRM Part II`. If no colon is used, label will be used as value.</p>
                                            </div>
                                        )}

                                        {/* Placeholder */}
                                        {(currentFieldType === 'input' || currentFieldType === 'textarea') && (
                                            <BuilderInput
                                                label="Placeholder (Optional)"
                                                name={`fields.${index}.placeholder`}
                                                register={register}
                                                errors={errors.fields?.[index]?.placeholder}
                                            />
                                        )}

                                        {/* Validation: Required Checkbox */}
                                        <div className="flex items-center pt-5 md:pt-6">
                                            <input
                                                id={`required-${index}`}
                                                type="checkbox"
                                                className="h-4 w-4 rounded border-gray-300 text-[#00906D] focus:ring-[#00906D] mr-2"
                                                {...register(`fields.${index}.validation.required`)}
                                            />
                                            <label htmlFor={`required-${index}`} className="text-xs font-medium text-gray-600">Required Field?</label>
                                        </div>
                                        {/* Add more validation inputs later (minLength, pattern etc) */}

                                    </div>

                                    {/* Action Buttons for this Field */}
                                    <div className="mt-3 flex justify-end gap-2 border-t border-gray-200 pt-3">
                                        <button type="button" onClick={() => move(index, index - 1)} disabled={index === 0} className="p-1 text-gray-400 hover:text-blue-600 disabled:opacity-50"><PiArrowUp size={16} /></button>
                                        <button type="button" onClick={() => move(index, index + 1)} disabled={index === fields.length - 1} className="p-1 text-gray-400 hover:text-blue-600 disabled:opacity-50"><PiArrowDown size={16} /></button>
                                        <button type="button" onClick={() => remove(index)} disabled={fields.length <= 1} className="p-1 text-gray-400 hover:text-red-600 disabled:opacity-50"><PiTrash size={16} /></button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Add Field Button */}
                    <div className="add-field-button mt-4">
                        <button
                            type="button"
                            onClick={addField}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-dashed border-[#00906D] text-[#00906D] text-sm font-medium transition-colors hover:bg-[#00906D]/10"
                        >
                            <PiPlusCircle /> Add New Field
                        </button>
                    </div>

                    {/* Save Button */}
                    <div className="save-button mt-8 pt-6 border-t border-gray-200 flex justify-end">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md bg-[#00906D] text-white text-base font-semibold transition-all hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70 transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                            <PiFloppyDisk /> {isSubmitting ? 'Saving...' : 'Save Form Schema'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormBuilderPage;