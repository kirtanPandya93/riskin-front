'use client';

import React, { useState } from 'react';
import {
    PiCheckSquare,
    PiTrash,
    PiToggleLeft,
    PiToggleRight,
    PiArchive,
    PiCurrencyDollar,
    PiX,
    PiWarning
} from 'react-icons/pi';
import { COURSE_STATUS } from '@/app/lib/constants/courseConstants';

const CourseBulkActions = ({ selectedCount, onBulkAction, onClearSelection }) => {
    const [showPriceModal, setShowPriceModal] = useState(false);
    const [priceData, setPriceData] = useState({
        price: '',
        discountedPrice: '',
        updateType: 'both' // 'price', 'discount', 'both'
    });
    
    const handlePriceUpdate = () => {
        if (!priceData.price && priceData.updateType !== 'discount') {
            alert('Please enter a price');
            return;
        }
        
        onBulkAction('updatePrice', {
            price: parseFloat(priceData.price) || null,
            discountedPrice: parseFloat(priceData.discountedPrice) || null,
            updateType: priceData.updateType
        });
        
        setShowPriceModal(false);
        setPriceData({ price: '', discountedPrice: '', updateType: 'both' });
    };
    
    return (
        <>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <PiCheckSquare className="text-blue-600" size={20} />
                        <span className="text-sm font-medium text-blue-900">
                            {selectedCount} course{selectedCount !== 1 ? 's' : ''} selected
                        </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        {/* Publish */}
                        <button
                            onClick={() => onBulkAction('publish')}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                            title="Publish selected courses"
                        >
                            <PiToggleRight size={16} />
                            <span className="hidden sm:inline">Publish</span>
                        </button>
                        
                        {/* Unpublish */}
                        <button
                            onClick={() => onBulkAction('unpublish')}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                            title="Unpublish selected courses"
                        >
                            <PiToggleLeft size={16} />
                            <span className="hidden sm:inline">Unpublish</span>
                        </button>
                        
                        {/* Archive */}
                        <button
                            onClick={() => onBulkAction('archive')}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                            title="Archive selected courses"
                        >
                            <PiArchive size={16} />
                            <span className="hidden sm:inline">Archive</span>
                        </button>
                        
                        {/* Update Price */}
                        <button
                            onClick={() => setShowPriceModal(true)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                            title="Update prices"
                        >
                            <PiCurrencyDollar size={16} />
                            <span className="hidden sm:inline">Update Price</span>
                        </button>
                        
                        {/* Delete */}
                        <button
                            onClick={() => onBulkAction('delete')}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-white border border-red-300 text-red-600 rounded-md hover:bg-red-50"
                            title="Delete selected courses"
                        >
                            <PiTrash size={16} />
                            <span className="hidden sm:inline">Delete</span>
                        </button>
                        
                        {/* Clear Selection */}
                        <button
                            onClick={onClearSelection}
                            className="p-1.5 text-gray-500 hover:text-gray-700"
                            title="Clear selection"
                        >
                            <PiX size={18} />
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Price Update Modal */}
            {showPriceModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Update Prices</h3>
                            <button
                                onClick={() => setShowPriceModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <PiX size={20} />
                            </button>
                        </div>
                        
                        <div className="mb-4">
                            <p className="text-sm text-gray-600 flex items-center gap-2">
                                <PiWarning className="text-yellow-500" size={16} />
                                This will update prices for {selectedCount} selected courses
                            </p>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Update Type
                                </label>
                                <select
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                    value={priceData.updateType}
                                    onChange={(e) => setPriceData({ ...priceData, updateType: e.target.value })}
                                >
                                    <option value="both">Update Both Prices</option>
                                    <option value="price">Update Regular Price Only</option>
                                    <option value="discount">Update Discounted Price Only</option>
                                </select>
                            </div>
                            
                            {(priceData.updateType === 'price' || priceData.updateType === 'both') && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Regular Price (₹)
                                    </label>
                                    <input
                                        type="number"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        placeholder="Enter new price"
                                        value={priceData.price}
                                        onChange={(e) => setPriceData({ ...priceData, price: e.target.value })}
                                    />
                                </div>
                            )}
                            
                            {(priceData.updateType === 'discount' || priceData.updateType === 'both') && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Discounted Price (₹)
                                    </label>
                                    <input
                                        type="number"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                        placeholder="Enter discounted price (optional)"
                                        value={priceData.discountedPrice}
                                        onChange={(e) => setPriceData({ ...priceData, discountedPrice: e.target.value })}
                                    />
                                </div>
                            )}
                        </div>
                        
                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setShowPriceModal(false)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handlePriceUpdate}
                                className="px-4 py-2 bg-[#00906D] text-white rounded-md hover:bg-[#007a5c]"
                            >
                                Update Prices
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CourseBulkActions;