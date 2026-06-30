'use client';

import React, { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import {
    PiCurrencyDollar,
    PiTag,
    PiPercent,
    PiInfo,
    PiWarning
} from 'react-icons/pi';
import FormField from '@/components/custom/base/fields/formField';
import { CURRENCIES, PRICE_TYPES } from '@/app/lib/constants/courseConstants';
import { calculateDiscountPercentage, formatPrice } from '@/app/lib/utils/courseUtils';

const CoursePricing = () => {
    const { watch, setValue, formState: { errors } } = useFormContext();
    
    const isFree = watch('pricing.isFree');
    const price = watch('pricing.price');
    const discountedPrice = watch('pricing.discountedPrice');
    const currency = watch('pricing.currency');
    
    // Calculate discount percentage
    const discountPercentage = calculateDiscountPercentage(price, discountedPrice);
    
    // Reset prices when switching to free
    useEffect(() => {
        if (isFree) {
            setValue('pricing.price', 0);
            setValue('pricing.discountedPrice', 0);
        }
    }, [isFree, setValue]);
    
    // Currency symbol helper
    const getCurrencySymbol = (currencyCode) => {
        return CURRENCIES[currencyCode]?.symbol || currencyCode;
    };
    
    return (
        <div className="space-y-6">
            {/* Pricing Model Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-6">Pricing Model</h2>
                
                {/* Free/Paid Toggle */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                        Course Access Type
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                        <label className={`
                            relative flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all
                            ${isFree 
                                ? 'border-[#00906D] bg-green-50' 
                                : 'border-gray-300 hover:border-gray-400'
                            }
                        `}>
                            <input
                                type="radio"
                                value="true"
                                checked={isFree === true}
                                onChange={() => setValue('pricing.isFree', true)}
                                className="sr-only"
                            />
                            <div className="text-center">
                                <PiTag className={`mx-auto mb-2 ${isFree ? 'text-[#00906D]' : 'text-gray-400'}`} size={32} />
                                <p className={`font-medium ${isFree ? 'text-[#00906D]' : 'text-gray-700'}`}>
                                    Free Course
                                </p>
                                <p className="text-sm text-gray-500 mt-1">
                                    No payment required
                                </p>
                            </div>
                        </label>
                        
                        <label className={`
                            relative flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all
                            ${!isFree 
                                ? 'border-[#00906D] bg-green-50' 
                                : 'border-gray-300 hover:border-gray-400'
                            }
                        `}>
                            <input
                                type="radio"
                                value="false"
                                checked={isFree === false}
                                onChange={() => setValue('pricing.isFree', false)}
                                className="sr-only"
                            />
                            <div className="text-center">
                                <PiCurrencyDollar className={`mx-auto mb-2 ${!isFree ? 'text-[#00906D]' : 'text-gray-400'}`} size={32} />
                                <p className={`font-medium ${!isFree ? 'text-[#00906D]' : 'text-gray-700'}`}>
                                    Paid Course
                                </p>
                                <p className="text-sm text-gray-500 mt-1">
                                    Set custom pricing
                                </p>
                            </div>
                        </label>
                    </div>
                </div>
                
                {/* Paid Course Options */}
                {!isFree && (
                    <div className="space-y-6">
                        {/* Currency Selection */}
                        <FormField
                            name="pricing.currency"
                            label="Currency"
                            type="select"
                            options={Object.entries(CURRENCIES).map(([code, info]) => ({
                                value: code,
                                label: `${info.symbol} ${code} - ${info.name}`
                            }))}
                        />
                        
                        {/* Pricing Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Regular Price */}
                            <FormField
                                name="pricing.price"
                                label="Regular Price"
                                type="number"
                                placeholder="0.00"
                                prefixSymbol={getCurrencySymbol(currency)}
                                rules={{ 
                                    required: !isFree ? 'Price is required for paid courses' : false,
                                    min: { 
                                        value: !isFree ? 1 : 0, 
                                        message: 'Price must be greater than 0' 
                                    }
                                }}
                                step="0.01"
                            />
                            
                            {/* Discounted Price */}
                            <div>
                                <FormField
                                    name="pricing.discountedPrice"
                                    label={
                                        <span>
                                            Discounted Price
                                            {discountPercentage > 0 && (
                                                <span className="ml-2 text-green-600 text-sm font-normal">
                                                    ({discountPercentage}% off)
                                                </span>
                                            )}
                                        </span>
                                    }
                                    type="number"
                                    placeholder="0.00"
                                    prefixSymbol={getCurrencySymbol(currency)}
                                    rules={{ 
                                        min: { value: 0, message: 'Price must be positive' },
                                        validate: value => {
                                            if (value && parseFloat(value) >= parseFloat(price)) {
                                                return 'Discounted price must be less than regular price';
                                            }
                                            return true;
                                        }
                                    }}
                                    step="0.01"
                                    subLabel="Leave empty if no discount"
                                />
                            </div>
                        </div>
                        
                        {/* Price Preview */}
                        {price > 0 && (
                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-3">Price Preview</h3>
                                <div className="flex items-center gap-4">
                                    {discountedPrice && discountedPrice < price ? (
                                        <>
                                            <span className="text-3xl font-bold text-[#00906D]">
                                                {formatPrice(discountedPrice, currency)}
                                            </span>
                                            <span className="text-xl text-gray-500 line-through">
                                                {formatPrice(price, currency)}
                                            </span>
                                            <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                                                {discountPercentage}% OFF
                                            </span>
                                        </>
                                    ) : (
                                        <span className="text-3xl font-bold text-gray-900">
                                            {formatPrice(price, currency)}
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
            
            {/* Pricing Strategy Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                    <PiInfo className="text-blue-600 mt-0.5" size={20} />
                    <div>
                        <h3 className="text-sm font-medium text-blue-900 mb-2">Pricing Strategy Tips</h3>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Research competitor pricing for similar courses</li>
                            <li>• Consider offering an introductory discount for new courses</li>
                            <li>• Free courses can help build your audience and reputation</li>
                            <li>• Price based on the value and outcomes, not just content length</li>
                            <li>• Test different price points to find the optimal balance</li>
                        </ul>
                    </div>
                </div>
            </div>
            
            {/* Future Features Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                    <PiWarning className="text-yellow-600 mt-0.5" size={20} />
                    <div>
                        <h3 className="text-sm font-medium text-yellow-900 mb-2">Coming Soon</h3>
                        <ul className="text-sm text-yellow-700 space-y-1">
                            <li>• Tiered pricing (Basic, Pro, Premium)</li>
                            <li>• Time-limited discounts and coupons</li>
                            <li>• Bundle pricing with other courses</li>
                            <li>• Payment plans and installments</li>
                            <li>• Regional pricing adjustments</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoursePricing;