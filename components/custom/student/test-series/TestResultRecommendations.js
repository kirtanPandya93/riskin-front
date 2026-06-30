import React from 'react';
import { 
    PiLightbulb,
    PiBookOpenText,
    PiVideo,
    PiTarget,
    PiArrowRight
} from 'react-icons/pi';

const TestResultRecommendations = ({ recommendations }) => {
    if (!recommendations) return null;

    const getIconForType = (type) => {
        switch (type) {
            case 'video': return <PiVideo size={20} />;
            case 'practice': return <PiTarget size={20} />;
            case 'reading': return <PiBookOpenText size={20} />;
            default: return <PiLightbulb size={20} />;
        }
    };

    return (
        <div className="space-y-6">
            {/* General Recommendations */}
            <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
                    <PiLightbulb size={24} />
                    Personalized Recommendations
                </h3>
                <ul className="space-y-3">
                    {recommendations.general?.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                            <PiArrowRight className="text-blue-600 mt-0.5" size={16} />
                            <span className="text-blue-800">{rec}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Topic-specific Recommendations */}
            {recommendations.topicSpecific && recommendations.topicSpecific.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Focus Areas</h4>
                    <div className="space-y-4">
                        {recommendations.topicSpecific.map((topic, idx) => (
                            <div key={idx} className="border-l-4 border-[#00906D] pl-4">
                                <h5 className="font-medium text-gray-900 mb-2">{topic.topicName}</h5>
                                <p className="text-sm text-gray-600 mb-3">{topic.suggestion}</p>
                                {topic.resources && topic.resources.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {topic.resources.map((resource, ridx) => (
                                            <a
                                                key={ridx}
                                                href={resource.link}
                                                className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm hover:bg-gray-200"
                                            >
                                                {getIconForType(resource.type)}
                                                {resource.title}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Next Steps */}
            {recommendations.nextSteps && (
                <div className="bg-gradient-to-r from-[#00906D]/10 to-[#00906D]/5 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Recommended Next Steps</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {recommendations.nextSteps.map((step, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-[#00906D] text-white rounded-full flex items-center justify-center flex-shrink-0">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <h5 className="font-medium text-gray-900">{step.title}</h5>
                                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                                        {step.action && (
                                            <a
                                                href={step.action.link}
                                                className="inline-flex items-center gap-1 text-sm text-[#00906D] hover:underline mt-2"
                                            >
                                                {step.action.text}
                                                <PiArrowRight size={14} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestResultRecommendations;