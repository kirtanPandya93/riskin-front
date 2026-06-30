'use client';

import React from 'react';
import {
    PiBookOpen,
    PiUsers,
    PiCurrencyDollar,
    PiCheckCircle,
    PiTrendUp,
    PiClock,
    PiStar,
    PiChartBar
} from 'react-icons/pi';
import { formatPrice } from '@/app/lib/utils/courseUtils';

const CourseStatsCards = ({ stats = {} }) => {
    const defaultStats = {
        totalCourses: 0,
        publishedCourses: 0,
        totalEnrollments: 0,
        totalRevenue: 0,
        averageRating: 0,
        completionRate: 0,
        ...stats
    };
    
    const cards = [
        {
            id: 'total',
            title: 'Total Courses',
            value: defaultStats.totalCourses,
            icon: PiBookOpen,
            color: 'blue',
            bgColor: 'bg-blue-50',
            iconColor: 'text-blue-600',
            change: defaultStats.coursesChange,
            subtext: `${defaultStats.draftCourses || 0} drafts`
        },
        {
            id: 'published',
            title: 'Published',
            value: defaultStats.publishedCourses,
            icon: PiCheckCircle,
            color: 'green',
            bgColor: 'bg-green-50',
            iconColor: 'text-green-600',
            change: defaultStats.publishedChange,
            subtext: `${Math.round((defaultStats.publishedCourses / defaultStats.totalCourses) * 100) || 0}% of total`
        },
        {
            id: 'enrollments',
            title: 'Total Enrollments',
            value: defaultStats.totalEnrollments.toLocaleString(),
            icon: PiUsers,
            color: 'purple',
            bgColor: 'bg-purple-50',
            iconColor: 'text-purple-600',
            change: defaultStats.enrollmentsChange,
            subtext: `${defaultStats.activeStudents || 0} active`
        },
        {
            id: 'revenue',
            title: 'Total Revenue',
            value: formatPrice(defaultStats.totalRevenue, 'INR'),
            icon: PiCurrencyDollar,
            color: 'orange',
            bgColor: 'bg-orange-50',
            iconColor: 'text-orange-600',
            change: defaultStats.revenueChange,
            subtext: 'This month'
        },
        {
            id: 'rating',
            title: 'Avg. Rating',
            value: defaultStats.averageRating.toFixed(1),
            icon: PiStar,
            color: 'yellow',
            bgColor: 'bg-yellow-50',
            iconColor: 'text-yellow-600',
            change: null,
            subtext: `${defaultStats.totalReviews || 0} reviews`
        },
        {
            id: 'completion',
            title: 'Completion Rate',
            value: `${defaultStats.completionRate}%`,
            icon: PiChartBar,
            color: 'indigo',
            bgColor: 'bg-indigo-50',
            iconColor: 'text-indigo-600',
            change: defaultStats.completionChange,
            subtext: 'Average'
        }
    ];
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
            {cards.map((card) => {
                const Icon = card.icon;
                
                return (
                    <div key={card.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={`p-2 rounded-lg ${card.bgColor}`}>
                                <Icon className={card.iconColor} size={24} />
                            </div>
                            {card.change !== null && card.change !== undefined && (
                                <div className="flex items-center gap-1">
                                    <PiTrendUp 
                                        className={`${card.change >= 0 ? 'text-green-500' : 'text-red-500 rotate-180'}`} 
                                        size={16} 
                                    />
                                    <span className={`text-sm font-medium ${
                                        card.change >= 0 ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                        {Math.abs(card.change)}%
                                    </span>
                                </div>
                            )}
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                            <p className="text-sm text-gray-600 mt-1">{card.title}</p>
                            {card.subtext && (
                                <p className="text-xs text-gray-500 mt-1">{card.subtext}</p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default CourseStatsCards;