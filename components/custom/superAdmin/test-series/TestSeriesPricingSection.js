// components/superadmin/test-series/TestSeriesPricingSection.js
import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import Select from 'react-select';

const TestSeriesPricingSection = () => {
    const { control, register, formState: { errors }, watch, setValue } = useFormContext();

    const isFree = watch('isFree');
    const price = watch('price');
    const currency = watch('currency');
    const discountedPrice = watch('discountedPrice');

    // Currency options
    const currencyOptions = [
        { value: 'INR', label: '₹ INR (Indian Rupee)' },
        { value: 'USD', label: '$ USD (US Dollar)' },
        { value: 'EUR', label: '€ EUR (Euro)' },
        { value: 'GBP', label: '£ GBP (British Pound)' },
    ];

    // Get currency symbol - memoized
    const getCurrencySymbol = () => {
        const currencyValue = currency?.value || 'INR';
        switch (currencyValue) {
            case 'INR': return '₹';
            case 'USD': return '$';
            case 'EUR': return '€';
            case 'GBP': return '£';
            default: return '₹';
        }
    };

    const currencySymbol = getCurrencySymbol();

    // Calculate discount percentage - convert to numbers first
    const priceNum = parseFloat(price) || 0;
    const discountedPriceNum = parseFloat(discountedPrice) || 0;
    const discountPercentage = priceNum > 0 && discountedPriceNum > 0 && priceNum > discountedPriceNum
        ? Math.round(((priceNum - discountedPriceNum) / priceNum) * 100)
        : 0;
    
    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-4">Pricing Configuration</h2>
                
                <div className="space-y-4">
                    {/* Free/Paid Toggle */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Pricing Model
                        </label>
                        <Controller
                            name="isFree"
                            control={control}
                            render={({ field }) => (
                                <div className="flex gap-4">
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="radio"
                                            checked={field.value === true}
                                            className="mr-2 h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300"
                                            onChange={() => {
                                                field.onChange(true);
                                                setValue('price', 0);
                                                setValue('discountedPrice', 0);
                                            }}
                                        />
                                        <span className={`${field.value === true ? 'text-[#00906D] font-medium' : 'text-gray-700'}`}>Free</span>
                                    </label>
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="radio"
                                            checked={field.value === false}
                                            className="mr-2 h-4 w-4 text-[#00906D] focus:ring-[#00906D] border-gray-300"
                                            onChange={() => field.onChange(false)}
                                        />
                                        <span className={`${field.value === false ? 'text-[#00906D] font-medium' : 'text-gray-700'}`}>Paid</span>
                                    </label>
                                </div>
                            )}
                        />
                    </div>
                    
                    {/* Currency Selection */}
                    {!isFree && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Currency
                            </label>
                            <Controller
                                name="currency"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={currencyOptions}
                                        className="react-select-container"
                                        classNamePrefix="react-select"
                                        placeholder="Select currency..."
                                        isSearchable={false}
                                    />
                                )}
                            />
                        </div>
                    )}
                    
                    {/* Price Fields */}
                    {!isFree && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Regular Price */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Regular Price <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                                            {currencySymbol}
                                        </span>
                                        <input
                                            type="number"
                                            {...register('price', {
                                                required: !isFree ? 'Price is required' : false,
                                                min: { value: 0, message: 'Price must be positive' }
                                            })}
                                            className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                            placeholder="0.00"
                                            step="0.01"
                                        />
                                    </div>
                                    {errors.price && (
                                        <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
                                    )}
                                </div>
                                
                                {/* Discounted Price */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Discounted Price
                                        {discountPercentage > 0 && (
                                            <span className="ml-2 text-green-600 text-sm">
                                                ({discountPercentage}% off)
                                            </span>
                                        )}
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                                            {currencySymbol}
                                        </span>
                                        <input
                                            type="number"
                                            {...register('discountedPrice', {
                                                min: { value: 0, message: 'Price must be positive' },
                                                validate: value => {
                                                    if (!value) return true;
                                                    const discVal = parseFloat(value);
                                                    const priceVal = parseFloat(price);
                                                    return discVal < priceVal || 'Discounted price must be less than regular price';
                                                }
                                            })}
                                            className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                            placeholder="0.00"
                                            step="0.01"
                                        />
                                    </div>
                                    {errors.discountedPrice && (
                                        <p className="mt-1 text-sm text-red-600">{errors.discountedPrice.message}</p>
                                    )}
                                </div>
                            </div>
                            
                            {/* Price Preview */}
                            {priceNum > 0 && (
                                <div className="bg-gray-50 p-4 rounded-md">
                                    <h4 className="text-sm font-medium text-gray-700 mb-2">Price Preview</h4>
                                    <div className="flex items-center gap-3">
                                        {discountedPriceNum > 0 && discountedPriceNum < priceNum ? (
                                            <>
                                                <span className="text-2xl font-bold text-green-600">
                                                    {currencySymbol}{discountedPriceNum.toFixed(2)}
                                                </span>
                                                <span className="text-lg text-gray-500 line-through">
                                                    {currencySymbol}{priceNum.toFixed(2)}
                                                </span>
                                                <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded">
                                                    {discountPercentage}% OFF
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-2xl font-bold">
                                                {currencySymbol}{priceNum.toFixed(2)}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
            
            {/* Additional Pricing Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-900 mb-2">Pricing Guidelines</h3>
                <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Free test series can help attract new students</li>
                    <li>• Consider offering early-bird discounts for new series</li>
                    <li>• Bundle pricing can be configured separately</li>
                    <li>• Prices can be updated anytime before first enrollment</li>
                </ul>
            </div>
        </div>
    );
};

export default TestSeriesPricingSection;