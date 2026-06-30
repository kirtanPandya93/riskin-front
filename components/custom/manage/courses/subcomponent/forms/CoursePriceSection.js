'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import { useFormContext, useWatch, Controller } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';

const CoursePriceSection = ({ isOpen, onToggle }) => {
    const { control, setValue } = useFormContext();

    const isPaidCourse = useWatch({
        control,
        name: 'isPaidCourse',
    });

    const handlePriceTypeChange = (isPaid) => {
        if (!isPaid) {
            setValue('regularPrice', 0, { shouldValidate: true, shouldDirty: true });
            setValue('discountedPrice', null, { shouldValidate: true, shouldDirty: true }); // Set discount to null or 0
        }
        // Optionally set a default price if switching to paid and regularPrice is 0 or null
        // else if (isPaid && !getValues('regularPrice')) {
        //    setValue('regularPrice', 1000, { shouldValidate: true, shouldDirty: true }); // Example default price
        // }
    };

    return (
        <div className='flex flex-col w-[100%] bg-white  rounded-md shadow-md'>
            <div
                className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer  bg-gray-50 rounded-t-md'
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls="course-price-content"
            >
                <p className='text-lg font-semibold text-gray-800'>Course Pricing</p>
                <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {isOpen && (
                <div id="course-price-content" className='flex flex-col w-[100%] gap-6 p-5'>

                    <Controller
                        name="isPaidCourse"
                        control={control}
                        defaultValue={false}
                        render={({ field }) => (
                            <FormField
                                name="isPaidCourse"
                                label="Set Course Price Type"
                                type="switch"
                                field={{
                                    ...field,
                                    onChange: (checked) => {
                                        field.onChange(checked);
                                        handlePriceTypeChange(checked);
                                    }
                                }}
                                subLabel={field.value ? 'Course requires payment.' : 'Course is free.'}
                                labelClassName="font-semibold"
                            />
                        )}
                    />


                    {isPaidCourse && (
                        <div className="flex flex-col gap-5 mt-4 pt-4 border-t border-gray-200">
                            <FormField
                                name="regularPrice"
                                label="Regular Price (₹)"
                                type="number"
                                prefixSymbol="₹"
                                placeholder="0.00"
                                rules={{
                                    required: 'Regular price is required for paid courses.',
                                    min: { value: 0, message: 'Price cannot be negative.' },
                                    valueAsNumber: true,
                                }}
                                subLabel="The Course Price Includes Your Author Fee."
                                className="w-full"
                                labelClassName="font-semibold"
                                step="0.01"
                            />

                            <FormField
                                name="discountedPrice"
                                label="Discounted Price (₹) (Optional)"
                                type="number"
                                prefixSymbol="₹"
                                placeholder="0.00"
                                rules={{
                                    min: { value: 0, message: 'Price cannot be negative.' },
                                    valueAsNumber: true,
                                    validate: (value, formValues) => value === null || value === '' || parseFloat(value) < parseFloat(formValues.regularPrice) || 'Discount must be less than regular price.'
                                }}
                                subLabel="Set if the course is on sale. Leave blank if not."
                                className="w-full"
                                labelClassName="font-semibold"
                                step="0.01" 
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CoursePriceSection;