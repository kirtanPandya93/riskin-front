import { PiSpinnerGap, PiTrophy } from "react-icons/pi";
import { useGetTestSeriesLeaderboardQuery } from '@/app/lib/redux/features/student/studentTestSeriesApiSlice';

export const TestSeriesLeaderboard = ({ slug }) => {
    const { data, isLoading } = useGetTestSeriesLeaderboardQuery({ seriesId: slug, limit: 50 });

    if (isLoading) {
        return (
            <div className="flex justify-center py-8">
                <PiSpinnerGap className="animate-spin text-[#00906D]" size={32} />
            </div>
        );
    }

    const leaderboard = data?.leaderboard || [];

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full">
                <thead>
                    <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Rank</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Student</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Tests Completed</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Average Score</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Total Points</th>
                    </tr>
                </thead>
                <tbody>
                    {leaderboard.map((entry, index) => (
                        <tr key={entry._id} className="border-b hover:bg-gray-50">
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                    {index < 3 ? (
                                        <PiTrophy
                                            size={20}
                                            className={
                                                index === 0 ? 'text-yellow-500' :
                                                    index === 1 ? 'text-gray-400' :
                                                        'text-orange-500'
                                            }
                                        />
                                    ) : null}
                                    <span className="font-medium">{index + 1}</span>
                                </div>
                            </td>
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-[#00906D] text-white rounded-full flex items-center justify-center text-sm font-medium">
                                        {entry.userName?.charAt(0).toUpperCase()}
                                    </div>
                                    <span>{entry.userName}</span>
                                </div>
                            </td>
                            <td className="px-4 py-3">{entry.testsCompleted}</td>
                            <td className="px-4 py-3">{entry.averageScore}%</td>
                            <td className="px-4 py-3 font-medium">{entry.totalPoints}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {leaderboard.length === 0 && (
                <p className="text-center py-8 text-gray-500">
                    No entries in the leaderboard yet. Be the first to complete a test!
                </p>
            )}
        </div>
    );
};