// components/quiz-builder/StepperUI.jsx
import React from 'react';
import PropTypes from 'prop-types';

const StepperUI = ({ currentStep, totalSteps = 3 }) => {
    const steps = [
        { number: 1, label: 'Quiz info' },
        { number: 2, label: 'Question' },
        { number: 3, label: 'Settings' },
    ];

    return (
        <nav aria-label="Progress" className="mb-8 px-4 sm:px-0"> {/* Added padding */}
            <ol role="list" className="flex items-center justify-between max-w-xl mx-auto"> {/* Centered & Max Width */}
                {steps.map((step, stepIdx) => (
                    <li key={step.label} className={`relative ${stepIdx !== totalSteps - 1 ? 'flex-1' : ''}`}> {/* Use flex-1 for lines */}
                        {step.number < currentStep ? (
                            <>
                                <div className="absolute inset-0 top-4 left-0 flex items-center pr-3 sm:pr-5" aria-hidden="true"> {/* Adjusted line position */}
                                    <div className="h-0.5 w-full bg-blue-600" />
                                </div>
                                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-blue-600">
                                    <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                    </svg>
                                    <span className="absolute text-center -bottom-6 text-xs font-medium text-blue-600 whitespace-nowrap">{step.label}</span>
                                </div>
                            </>
                        ) : step.number === currentStep ? (
                            <>
                                <div className="absolute inset-0 top-4 left-0 flex items-center pr-3 sm:pr-5" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-gray-200" />
                                </div>
                                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-600 bg-white" aria-current="step">
                                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
                                    <span className="absolute text-center -bottom-6 text-xs font-medium text-blue-600 whitespace-nowrap">{step.label}</span>
                                </div>
                            </>
                        ) : (
                            <>
                                 <div className="absolute inset-0 top-4 left-0 flex items-center pr-3 sm:pr-5" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-gray-200" />
                                </div>
                                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
                                     <span className="text-xs font-medium text-gray-500">{step.number}</span>
                                    <span className="absolute text-center -bottom-6 text-xs font-medium text-gray-500 whitespace-nowrap">{step.label}</span>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};
StepperUI.propTypes = { currentStep: PropTypes.number.isRequired, totalSteps: PropTypes.number };

export default StepperUI;