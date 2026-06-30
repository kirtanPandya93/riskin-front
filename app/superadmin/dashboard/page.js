// app/superadmin/dashboard/page.js
"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
    PiTachometerFastDuotone, PiUsersDuotone, PiNewspaperClippingDuotone,
    PiEnvelopeSimpleDuotone, PiCheckSquareOffsetDuotone, PiChartBarDuotone,
    PiSpinnerGap, PiWarningCircle
} from 'react-icons/pi';

// RTK Query Hook
import { useGetSuperAdminDashboardStatsQuery } from '@/app/lib/redux/features/admin/adminDashboardApiSlice'; // Adjust path

const StatCard = ({ title, value, icon, color = "gray", unit = "" }) => (
    <div className={`bg-white p-6 rounded-xl shadow-lg border-l-4 border-${color}-500 hover:shadow-xl transition-shadow duration-300`}>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
                <p className="text-3xl font-bold text-gray-800">
                    {value ?? <span className="text-2xl text-gray-400">N/A</span>}
                    {value !== undefined && unit && <span className="text-lg ml-1">{unit}</span>}
                </p>
            </div>
            <div className={`p-3 rounded-full bg-${color}-100 text-${color}-600`}>
                {icon || <PiChartBarDuotone size={28} />}
            </div>
        </div>
    </div>
);


const SuperAdminDashboardPage = () => {
    const [adminEmail, setAdminEmail] = useState('Admin');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setAdminEmail(localStorage.getItem('superAdminEmail') || 'Admin');
        }
    }, []);

    // Fetch dashboard stats using RTK Query
    const {
        data: stats, // e.g., { totalUsers, totalResearchPapers, ... }
        isLoading,
        isFetching,
        isError,
        error,
        refetch: refetchStats,
    } = useGetSuperAdminDashboardStatsQuery(undefined, {
        // pollingInterval: 30000, // Optional: refetch every 30 seconds
        // refetchOnFocus: true, // Optional: refetch when window gains focus
        // refetchOnMountOrArgChange: true, // Default is false for queries without args
    });

    const summaryCardsData = [
        { title: "Total Users", value: stats?.totalUsers, icon: <PiUsersDuotone size={28} />, color: "blue" },
        { title: "Total Research Papers", value: stats?.totalResearchPapers, icon: <PiNewspaperClippingDuotone size={28} />, color: "teal" },
        { title: "Published Papers", value: stats?.publishedResearchPapers, icon: <PiCheckSquareOffsetDuotone size={28} />, color: "green" },
        { title: "New Form Submissions", value: stats?.newFormSubmissions, icon: <PiEnvelopeSimpleDuotone size={28} />, color: "orange" },
        // Add more cards based on what your API returns
        // { title: "Active Courses", value: stats?.activeCourses, icon: <PiBookOpenTextDuotone size={28}/>, color: "purple" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Superadmin Dashboard</h1>
                <p className="text-gray-600">Welcome back, {adminEmail}!</p>
            </div>

            {isError && (
                <div className="p-4 my-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200 flex items-center justify-between gap-2">
                    <div className='flex items-center gap-2'>
                        <PiWarningCircle size={20} />
                        <span>Error fetching dashboard stats: {error?.data?.message || error?.error || "Unknown error"}</span>
                    </div>
                    <button onClick={refetchStats} className="px-3 py-1 text-xs bg-red-200 hover:bg-red-300 rounded-md font-medium">Retry</button>
                </div>
            )}

            {/* Summary Cards Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {isLoading || isFetching ? (
                    // Show skeleton loaders or simple loading text for cards
                    Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-gray-300 animate-pulse">
                            <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-10 bg-gray-300 rounded w-1/2"></div>
                        </div>
                    ))
                ) : (
                    summaryCardsData.map((card) => (
                        <StatCard
                            key={card.title}
                            title={card.title}
                            value={card.value}
                            icon={card.icon}
                            color={card.color}
                        />
                    ))
                )}
            </div>

            {/* Placeholder for more dashboard widgets */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Activity</h2>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li>- New research paper "AI in Modern Finance" submitted.</li>
                        <li>- User 'jane.doe@example.com' role updated to 'instructor'.</li>
                        <li>- System backup scheduled for tonight.</li>
                    </ul>
                </div> */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Quick Links</h2>
                    <ul className="space-y-2">
                        <li><Link href="/superadmin/research" className="text-[#00906D] hover:underline font-medium">Manage Research Content</Link></li>
                        <li><Link href="/superadmin/users" className="text-[#00906D] hover:underline font-medium">Manage Users</Link></li>
                        <li><Link href="/superadmin/forms" className="text-[#00906D] hover:underline font-medium">View Form Submissions</Link></li>
                        <li><Link href="/superadmin/research-categories" className="text-[#00906D] hover:underline font-medium">Manage Categories</Link></li> {/* Assuming this page will exist */}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminDashboardPage;
