const { default: Link } = require("next/link");
const { PiListNumbers, PiCheckCircle, PiPercent, PiClock } = require("react-icons/pi");

export const EnrolledTestSeriesCard = ({ enrollment }) => {
    const testSeries = enrollment.testSeries;
    const progress = enrollment.progress || {};
    
    return (
        <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-start justify-between h-[100%]">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {testSeries?.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                        <span className="flex items-center gap-1">
                            <PiListNumbers size={18} />
                            {enrollment?.testSeriesStats?.totalTests || 0} Tests
                        </span>
                        <span className="flex items-center gap-1">
                            <PiCheckCircle size={18} />
                            {enrollment?.testSeriesStats?.testsCompleted || 0} Completed
                        </span>
                        <span className="flex items-center gap-1">
                            <PiPercent size={18} />
                            {enrollment?.testSeriesStats?.averageScore || 0}% Avg Score
                        </span>
                        <span className="flex items-center gap-1">
                            <PiClock size={18} />
                            Valid till: {new Date(enrollment.expiryDate).toLocaleDateString()}
                        </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">{enrollment?.testSeriesStats?.completionPercentage || 0}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                                className="bg-[#00906D] h-2 rounded-full transition-all"
                                style={{ width: `${progress.overallProgress || 0}%` }}
                            />
                        </div>
                    </div>
                    
                    {/* Recent Attempts */}
                    {progress.recentAttempts && progress.recentAttempts.length > 0 && (
                        <div className="bg-gray-50 rounded-lg p-3 mb-4">
                            <p className="text-sm font-medium text-gray-700 mb-2">Recent Activity</p>
                            <div className="space-y-1">
                                {progress.recentAttempts.slice(0, 3).map((attempt, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                        <span className="text-gray-600">{attempt.testTitle}</span>
                                        <span className="font-medium text-gray-900">{attempt.score}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                
                <div className="ml-6 space-y-2 flex justify-between items-center h-[100%]">
                    <Link
                        href={`/test-series/${testSeries?._id}`}
                        className="block px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] text-center"
                    >
                        Continue
                    </Link>
                    {/* <Link
                        href={`/test-series/${testSeries?.slug || enrollment.productId}/analytics`}
                        className="block px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-center"
                    >
                        View Analytics
                    </Link> */}
                </div>
            </div>
        </div>
    );
};