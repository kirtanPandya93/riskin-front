import React from 'react';

const Question = ({ question, questionIndex, onAnswerChange, selectedAnswers }) => {
    const { text, options, type } = question;

    const handleInputChange = (value) => {
        onAnswerChange(questionIndex, value);
    };

    const renderQuestionContent = () => {
        switch (type) {
            case 'single':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {options.map((option, optionIndex) => (
                            <label key={optionIndex} className="flex items-center space-x-3 border-[2px] border-[#e6e3f1] rounded-sm p-3">
                                <input
                                    type="radio"
                                    name={`question-${questionIndex}`}
                                    checked={selectedAnswers === optionIndex}
                                    onChange={() => handleInputChange(optionIndex)}
                                    className="form-radio h-5 w-5 text-[#00906d] "
                                />
                                <span className="text-gray-700">{option}</span>
                            </label>
                        ))}
                    </div>
                );
            case 'multiple':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {options.map((option, optionIndex) => (
                            <label key={optionIndex} className="flex items-center space-x-3 border-[2px] border-[#e6e3f1] rounded-sm p-3">
                                <input
                                    type="checkbox"
                                    name={`question-${questionIndex}-${optionIndex}`}
                                    checked={Array.isArray(selectedAnswers) && selectedAnswers.includes(optionIndex)}
                                    onChange={() => handleInputChange(
                                        selectedAnswers ? (selectedAnswers.includes(optionIndex)
                                            ? selectedAnswers.filter(item => item !== optionIndex)
                                            : [...selectedAnswers, optionIndex]) : [optionIndex] //Handle Multiple choice directly
                                    )}
                                    className="form-checkbox h-5 w-5 text-[#00906d]"
                                />
                                <span className="text-gray-700">{option}</span>
                            </label>
                        ))}
                    </div>
                );
            case 'trueFalse':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {['True', 'False'].map((option, optionIndex) => (
                            <label key={optionIndex} className="flex items-center space-x-3 border-[2px] border-[#e6e3f1] rounded-sm p-3">
                                <input
                                    type="radio"
                                    name={`question-${questionIndex}`}
                                    checked={selectedAnswers === (option === 'True')}
                                    onChange={() => handleInputChange(option === 'True')}
                                    className="form-radio h-5 w-5 text-blue-600"
                                />
                                <span className="text-gray-700">{option}</span>
                            </label>
                        ))}
                    </div>
                );
            case 'fillInTheBlanks':
                return (
                    <div className="space-y-4">
                        {question.segments.map((segment, index) => (
                            <React.Fragment key={index}>
                                {segment.text && <span>{segment.text} </span>}
                                {segment.blank && (
                                    <input
                                        type="text"
                                        className="form-input border-b-[2px] border-[#e6e3f1] rounded px-2 py-1 w-24" // Adjust width as needed
                                        value={selectedAnswers && selectedAnswers[index] !== undefined ? selectedAnswers[index] : ''}
                                        onChange={(e) => {
                                            const updatedAnswers = [...(selectedAnswers || [])]; // Ensure array
                                            updatedAnswers[index] = e.target.value;
                                            handleInputChange(updatedAnswers);

                                        }}
                                    />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                );
            case 'descriptive':
                return (
                    <div>
                        <textarea
                            className="form-textarea w-full border-[2px] border-[#e6e3f1] rounded-sm p-3  mt-2"
                            value={selectedAnswers || ''}
                            onChange={(e) => handleInputChange(e.target.value)}
                            rows="4" 
                            maxLength={question.maxLength} 
                        />
                        {question.maxLength &&
                            <p className='text-gray-500 text-sm' >Character Remaining: {question.maxLength - (selectedAnswers ? selectedAnswers.length : 0)}</p>
                        }

                    </div>
                );
            default:
                return <p>Unsupported question type.</p>;
        }
    };

    return (
        <div className="p-4 rounded-lg ">
            <h3 className="text-lg font-medium mb-4">{text}</h3>
            {renderQuestionContent()}
        </div>
    );
};

export default Question;