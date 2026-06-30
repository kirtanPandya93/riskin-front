// components/test-series-builder/TestSeriesPriceSection.jsx
'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { BsChevronDown } from 'react-icons/bs';
import { useFormContext, useWatch, Controller } from 'react-hook-form';
import FormField from '@/components/custom/base/fields/formField';

const TestSeriesPriceSection = ({ isOpen, onToggle }) => {
    const { control, setValue } = useFormContext();
    const isPaid = useWatch({ control, name: 'isPaidTestSeries' });

    const handlePriceTypeChange = (isNowPaid) => {
        if (!isNowPaid) {
            setValue('seriesRegularPrice', null, { shouldValidate: true, shouldDirty: true });
            setValue('seriesDiscountedPrice', null, { shouldValidate: true, shouldDirty: true });
        }
    };

    return (
        <div className='flex flex-col w-[100%] bg-white border border-gray-200 rounded-md shadow-sm'>
            {/* --- Header --- */}
                        <div
                            className='flex flex-row items-center justify-between w-[100%] h-[50px] px-4 py-3 cursor-pointer border-b border-gray-200 bg-gray-50 rounded-t-md'
                            onClick={onToggle} aria-expanded={isOpen} aria-controls="ts-info-content"
                        >
                            <p className='text-lg font-semibold text-gray-800'>Pricing</p>
                            <BsChevronDown className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </div>

            {/* --- Content --- */}
            {isOpen && (
                <div className='flex flex-col w-[100%] gap-6 p-5'>
                    <Controller
                        name="isPaidTestSeries" control={control} defaultValue={false}
                        render={({ field }) => (
                             <FormField
                                name="isPaidTestSeries" // Pass name again
                                label="Set Price Type" type="switch"
                                field={{ ...field, onChange: (checked) => { field.onChange(checked); handlePriceTypeChange(checked); } }}
                                subLabel={field.value ? 'Series requires payment.' : 'Series is free.'}
                                labelClassName="font-semibold"
                             />
                        )}
                    />

                    {/* --- Conditional Price Fields --- */}
                    {isPaid && (
                        <div className="flex flex-col gap-5 mt-4 pt-4 border-t border-gray-200">
                             <FormField
                                name="seriesRegularPrice"
                                label="Regular Price (₹)" type="number" prefixSymbol="₹" placeholder="0.00"
                                rules={{ required: 'Price required.', min: 0, valueAsNumber: true }}
                                subLabel="The price includes your author fee."
                                labelClassName="font-semibold" step="0.01"
                             />
                            <FormField
                                name="seriesDiscountedPrice"
                                label="Discounted Price (₹) (Optional)" type="number" prefixSymbol="₹" placeholder="0.00"
                                rules={{ min: 0, valueAsNumber: true /* Add validation < regular */ }}
                                subLabel="Set if the series is on sale."
                                labelClassName="font-semibold" step="0.01"
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
TestSeriesPriceSection.propTypes = { isOpen: PropTypes.bool.isRequired, onToggle: PropTypes.func.isRequired };
export default TestSeriesPriceSection;