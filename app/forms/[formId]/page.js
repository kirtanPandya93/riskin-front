// app/forms/[formId]/page.jsx
"use client";

import React, { useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation'; // Use hooks from navigation
import { FormProvider, useForm } from 'react-hook-form';
// import { useGetFormSchemaByIdQuery, useSubmitFormDataMutation } from '@/lib/redux/formsApiSlice'; // Adjust import path
import { PiPaperPlaneRight } from 'react-icons/pi';
import { toast, ToastContainer } from 'react-toastify'; // For feedback
import 'react-toastify/dist/ReactToastify.css';


// --- GSAP ---
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import FormField from '@/components/custom/base/fields/formField';

const dummyFormSchema = {
    formId: 'sample-contact-form', // Can be derived from params.formId if needed for logic later
    formName: 'Sample Dynamic Contact Form',
    formDescription: 'This is a demonstration of a dynamically generated form using a schema.',
    fields: [
        // --- Input Examples ---
        {
            name: 'fullName',
            label: 'Full Name',
            fieldType: 'input', // Specifies which element FormField should render
            inputType: 'text',  // Specific type for <input>
            placeholder: 'Enter your full name',
            validation: { required: 'Full name is required' }
        },
        {
            name: 'contactEmail',
            label: 'Email Address',
            fieldType: 'input',
            inputType: 'email',
            placeholder: 'you@example.com',
            validation: {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' }
            }
        },
        {
            name: 'contactPhone',
            label: 'Phone Number',
            fieldType: 'input',
            inputType: 'tel', // Use 'tel' type for phone numbers
            placeholder: 'Your Phone (Optional)',
            validation: {} // No validation = optional
        },
        // --- Select Example ---
        {
            name: 'inquiryType',
            label: 'Reason for Contact',
            fieldType: 'select',
            placeholder: 'Please select a reason...', // Placeholder for the dropdown
            options: [ // Array of options for the select
                { value: 'course_inquiry', label: 'Course Inquiry' },
                { value: 'mentorship_inquiry', label: 'Mentorship Inquiry' },
                { value: 'job_seeker', label: 'Job Seeker Question' },
                { value: 'employer_partnership', label: 'Employer/Partnership' },
                { value: 'support', label: 'Support Request' },
                { value: 'other', label: 'Other' }
            ],
            validation: { required: 'Please select a reason' }
        },
        // --- Checkbox Group Example ---
        {
            name: 'interests',
            label: 'Areas of Interest',
            fieldType: 'checkbox', // Renders a group of checkboxes
            options: [ // Array of options for checkboxes
                { value: 'frm_prep', label: 'FRM Prep' },
                { value: 'career_services', label: 'Career Services' },
                { value: 'quant_finance', label: 'Quant Finance Training' },
                { value: 'talent_placement', label: 'Talent Placement' }
            ],
            validation: {
                // Example: Custom validation function for minimum selection
                // validate: value => value?.length > 0 || 'Select at least one interest'
                // Or just basic required if any checkbox must be checked (less common for groups)
            }
        },
        // --- Textarea Example ---
        {
            name: 'message',
            label: 'Your Message',
            fieldType: 'textarea', // Renders a <textarea>
            placeholder: 'Enter your detailed message here...',
            validation: {
                required: 'Message is required',
                minLength: { value: 10, message: 'Message must be at least 10 characters' },
                maxLength: { value: 500, message: 'Message cannot exceed 500 characters' }
            }
        },
    ]
};
const RenderedFormPage = () => {
    const params = useParams();
    const router = useRouter();
    const { formId } = params;
    const pageRef = useRef(null);

    // Use Dummy Data
    const isLoadingSchema = false;
    const formSchema = dummyFormSchema;
    const isSubmittingForm = false; // Placeholder submission state

    // --- React Hook Form Setup ---
    // Get ALL methods from useForm
    const methods = useForm({
        mode: 'onBlur'
        // You could set defaultValues from schema here if needed
    });
    // Destructure only what's needed directly in THIS component (handleSubmit, reset)
    const { handleSubmit, reset, formState: { errors } } = methods; // Get errors directly too

    // --- onSubmit Handler (remains the same) ---
    const onSubmit = async (data) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success("Form submitted successfully (dummy)!", { position: "top-center" });
        reset();
    };

     // --- GSAP Animation (remains the same) ---
    useGSAP(() => { /* ... GSAP code ... */ }, { scope: pageRef, dependencies: [formSchema] });

    return (
         <div ref={pageRef} className="container mx-auto px-4 py-12">
             <ToastContainer />
             <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-lg shadow border border-gray-200">
                {/* Form Header */}
                <div className="form-header mb-6 pb-4 border-b border-gray-200">
                    {/* ... Title and Description ... */}
                     <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
                        {formSchema.formName || 'Dynamic Form'}
                    </h1>
                     {formSchema.formDescription && ( <p className="mt-2 text-sm text-gray-600 text-center">{formSchema.formDescription}</p> )}
                </div>

                {/* --- Wrap form content with FormProvider --- */}
                <FormProvider {...methods} > {/* Pass ALL methods from useForm down via context */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Map over the fields from the schema */}
                        {formSchema.fields?.map((fieldConfig) => (
                            <>{fieldConfig.name}</>
                        ))}

                        {/* Submit Button */}
                        <div className="pt-4 submit-button">
                            <button
                                type="submit"
                                disabled={methods.formState.isSubmitting} // Get isSubmitting from methods
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md bg-[#00906D] text-white text-base font-semibold transition-all hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70 transform hover:scale-[1.02] active:scale-[0.98]"
                            >
                                {methods.formState.isSubmitting ? 'Submitting...' : 'Submit'} <PiPaperPlaneRight className="w-5 h-5" />
                            </button>
                        </div>
                    </form>
                </FormProvider>
                 {/* --- End FormProvider --- */}
             </div>
        </div>
    );
};

export default RenderedFormPage;