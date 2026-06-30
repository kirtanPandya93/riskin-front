// components/custom/superAdmin/test-series/TestSelector.js
import React, { useState, useEffect } from 'react';
import {
    PiX,
    PiMagnifyingGlass,
    PiCheck,
    PiListNumbers,
    PiClock,
    PiTag,
    PiSpinnerGap
} from 'react-icons/pi';

const TestSelector = ({ availableTests, onSelect, onClose, isLoading }) => {
    const [selectedTests, setSelectedTests] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterDifficulty, setFilterDifficulty] = useState('all');
    const [filterType, setFilterType] = useState('all');
    
    // Filter tests based on search and filters
    const filteredTests = availableTests.filter(test => {
        const matchesSearch = test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            test.code.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDifficulty = filterDifficulty === 'all' || test.difficulty === filterDifficulty;
        const matchesType = filterType === 'all' || test.testType === filterType;
        
        return matchesSearch && matchesDifficulty && matchesType;
    });
    
    // Toggle test selection
    const toggleTestSelection = (test) => {
        setSelectedTests(prev => {
            const isSelected = prev.find(t => t._id === test._id);
            if (isSelected) {
                return prev.filter(t => t._id !== test._id);
            } else {
                return [...prev, test];
            }
        });
    };
    
    // Select all visible tests
    const selectAll = () => {
        setSelectedTests(filteredTests);
    };
    
    // Clear selection
    const clearSelection = () => {
        setSelectedTests([]);
    };
    
    // Handle add tests
    const handleAddTests = () => {
        if (selectedTests.length > 0) {
            onSelect(selectedTests);
        }
    };
    
    // Get difficulty color
    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy':
                return 'bg-green-100 text-green-700';
            case 'Medium':
                return 'bg-yellow-100 text-yellow-700';
            case 'Hard':
                return 'bg-red-100 text-red-700';
            case 'Expert':
                return 'bg-purple-100 text-purple-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };
    
    // Get type color
    const getTypeColor = (type) => {
        switch (type) {
            case 'Mock Test':
                return 'bg-blue-100 text-blue-700';
            case 'Practice Test':
                return 'bg-green-100 text-green-700';
            case 'Topic Test':
                return 'bg-orange-100 text-orange-700';
            case 'Sectional Test':
                return 'bg-purple-100 text-purple-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">Add Tests to Series</h2>
                        <p className="text-sm text-gray-600 mt-1">
                            Select tests to include in this test series
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <PiX size={20} />
                    </button>
                </div>
                
                {/* Filters */}
                <div className="p-6 border-b bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Search */}
                        <div className="relative">
                            <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search tests..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        
                        {/* Difficulty Filter */}
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            value={filterDifficulty}
                            onChange={(e) => setFilterDifficulty(e.target.value)}
                        >
                            <option value="all">All Difficulties</option>
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                            <option value="Expert">Expert</option>
                        </select>
                        
                        {/* Type Filter */}
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00906D]"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                        >
                            <option value="all">All Types</option>
                            <option value="Mock Test">Mock Test</option>
                            <option value="Practice Test">Practice Test</option>
                            <option value="Topic Test">Topic Test</option>
                            <option value="Sectional Test">Sectional Test</option>
                        </select>
                    </div>
                    
                    {/* Selection Actions */}
                    <div className="flex items-center justify-between mt-4">
                        <div className="text-sm text-gray-600">
                            {selectedTests.length} test{selectedTests.length !== 1 ? 's' : ''} selected
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={selectAll}
                                className="text-sm text-[#00906D] hover:text-[#007a5c]"
                            >
                                Select All
                            </button>
                            <span className="text-gray-300">|</span>
                            <button
                                onClick={clearSelection}
                                className="text-sm text-gray-600 hover:text-gray-800"
                            >
                                Clear Selection
                            </button>
                        </div>
                    </div>
                </div>
                
                {/* Test List */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-320px)]">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <PiSpinnerGap className="animate-spin text-[#00906D]" size={32} />
                        </div>
                    ) : filteredTests.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No tests found matching your criteria</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredTests.map(test => {
                                const isSelected = selectedTests.find(t => t._id === test._id);
                                
                                return (
                                    <div
                                        key={test._id}
                                        onClick={() => toggleTestSelection(test)}
                                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                                            isSelected
                                                ? 'border-[#00906D] bg-green-50'
                                                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3">
                                                    <h3 className="font-medium text-gray-900">
                                                        {test.title}
                                                    </h3>
                                                    <span className="text-sm text-gray-500">
                                                        Code: {test.code}
                                                    </span>
                                                </div>
                                                
                                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                                                    <div className="flex items-center gap-1">
                                                        <PiListNumbers size={16} />
                                                        <span>{test.totalQuestions} questions</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <PiClock size={16} />
                                                        <span>{test.duration} minutes</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <PiTag size={16} />
                                                        <span>{test.totalMarks} marks</span>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex items-center gap-2 mt-3">
                                                    <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(test.difficulty)}`}>
                                                        {test.difficulty}
                                                    </span>
                                                    <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(test.testType)}`}>
                                                        {test.testType}
                                                    </span>
                                                    {test.sections?.length > 0 && (
                                                        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                                                            {test.sections.length} sections
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            <div className="ml-4">
                                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                                    isSelected
                                                        ? 'border-[#00906D] bg-[#00906D]'
                                                        : 'border-gray-300'
                                                }`}>
                                                    {isSelected && (
                                                        <PiCheck className="text-white" size={16} />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
                
                {/* Footer */}
                <div className="flex justify-between items-center p-6 border-t bg-gray-50">
                    <div className="text-sm text-gray-600">
                        {selectedTests.length > 0 && (
                            <span>
                                Total: {selectedTests.reduce((sum, test) => sum + test.totalQuestions, 0)} questions,{' '}
                                {Math.round(selectedTests.reduce((sum, test) => sum + test.duration, 0) / 60)}h duration
                            </span>
                        )}
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAddTests}
                            disabled={selectedTests.length === 0}
                            className={`px-4 py-2 rounded-lg ${
                                selectedTests.length > 0
                                    ? 'bg-[#00906D] text-white hover:bg-[#007a5c]'
                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                        >
                            Add {selectedTests.length} Test{selectedTests.length !== 1 ? 's' : ''}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestSelector;