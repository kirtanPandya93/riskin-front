import Link from "next/link";
import { PiBookOpenText, PiListNumbers,PiClock, PiUsers, PiStar } from "react-icons/pi";

export const TestSeriesCard = ({ series }) => {
    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Beginner': return 'bg-green-100 text-green-700';
            case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
            case 'Advanced': return 'bg-orange-100 text-orange-700';
            case 'Expert': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };
    
    return (
        <Link href={`/test-series/${series._id}`}>
            <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden h-full">
                {/* Thumbnail */}
                <div className="relative h-48 bg-gray-200">
                    {series.thumbnailUrl ? (
                        <img 
                            src={series.thumbnailUrl} 
                            alt={series.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#00906D] to-[#007a5c]">
                            <PiBookOpenText className="text-white" size={64} />
                        </div>
                    )}
                    {series.pricing?.isFree && (
                        <span className="absolute top-2 right-2 px-2 py-1 bg-green-500 text-white text-xs rounded">
                            FREE
                        </span>
                    )}
                </div>
                
                {/* Content */}
                <div className="p-6">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                        {series.title}
                    </h3>
                    
                    {/* Category & Difficulty */}
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm text-gray-600">{series.category}</span>
                        {series.metadata?.difficulty && (
                            <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(series.metadata.difficulty)}`}>
                                {series.metadata.difficulty}
                            </span>
                        )}
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <PiListNumbers size={18} />
                            <span>{series.stats?.totalTests || 0} Tests</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <PiClock size={18} />
                            <span>{Math.round((series.stats?.totalMinutes || 0) / 60)} h</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <PiUsers size={18} />
                            <span>{series.stats?.totalEnrollments || 0} Enrolled</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            {series.stats?.averageScore ? (
                                <>
                                    <PiStar size={18} />
                                    <span>{series.stats.averageScore}%</span>
                                </>
                            ) : (
                                <>
                                    <PiBookOpenText size={18} />
                                    <span>{series.stats?.totalQuestions || 0} Qs</span>
                                </>
                            )}
                        </div>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center justify-between pt-4 border-t">
                        {series.pricing?.isFree ? (
                            <span className="text-lg font-bold text-green-600">FREE</span>
                        ) : (
                            <div className="flex items-baseline gap-2">
                                {series.pricing?.discountedPrice && series.pricing.discountedPrice < series.pricing.price ? (
                                    <>
                                        <span className="text-lg font-bold text-gray-900">
                                            ₹{series.pricing.discountedPrice}
                                        </span>
                                        <span className="text-sm text-gray-500 line-through">
                                            ₹{series.pricing.price}
                                        </span>
                                    </>
                                ) : (
                                    <span className="text-lg font-bold text-gray-900">
                                        ₹{series.pricing?.price || 0}
                                    </span>
                                )}
                            </div>
                        )}
                        <span className="text-sm text-[#00906D] font-medium">
                            View Details →
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};