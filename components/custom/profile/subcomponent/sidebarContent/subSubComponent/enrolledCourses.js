import CourseCard from '@/components/custom/base/card/courseCard';
import React, { useState } from 'react'

const EnrolledCourses = () => {
    const courses = [
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 0, // Not enrolled, so 0%
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false, // Not enrolled
            price: 50,
            originalPrice: 70,
        },
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 40,
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: true, //enrolled
            price: 50,
            originalPrice: 70,
        },
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 0, // Not enrolled, so 0%
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false, // Not enrolled
            price: 50,
            originalPrice: 70,
        },
        //Added for enrolled one
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 40,
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: true, //enrolled
            price: 50,
            originalPrice: 70,
        },
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 0, // Not enrolled, so 0%
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false, // Not enrolled
            price: 50,
            originalPrice: 70,
        },
        //Added for enrolled one
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 40,
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: true, //enrolled
            price: 50,
            originalPrice: 70,
        },
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 0, // Not enrolled, so 0%
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false, // Not enrolled
            price: 50,
            originalPrice: 70,
        },
        //Added for enrolled one
        {
            title: 'Difficult Things About Education.',
            instructor: 'ELIZABETH EMMA',
            discount: 35,
            classes: 26,
            videos: 65,
            enrolledStudents: 40,
            reviews: { rating: 4, count: 92 },
            shortTitle: 'Web Front To Back',
            lessons: 50,
            students: 100,
            completionPercentage: 40,
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: true, //enrolled
            price: 50,
            originalPrice: 70,
        },
    ];

    const [selectedCourseType, setSelectedCourseType] = useState('Enrolled Courses');

    return (
        <>

            <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white  rounded-md shadow-md'>
                <p className='text-[24px] font-semibold text-black'>
                    Enrolled Courses
                </p>
                <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
                <div className='flex flex-col justify-start items-start gap-4'>
                    <div className='md:relative w-[100%] hidden'>
                        <div className='h-[50px] w-[100%] flex justify-end items-end'>
                            <div className='h-[2px] w-[100%] bg-[#c6c6c6]  z-[100]'></div>
                        </div>
                        <div className='absolute '>
                            <div className='flex flex-row justify-start items-center z-[999]'>
                                <div className={`h-[50px] flex items-center justify-center cursor-pointer ${selectedCourseType === "Enrolled Courses" ? 'border-[#00906D] text-[#00906D]' : 'border-transparent text-[#181818]'}  font-bold text-[18px] px-[20px] border-b-[2px]  -translate-y-[50px]`} onClick={() => { setSelectedCourseType('Enrolled Courses') }}>
                                    <p>Enrolled Courses</p>
                                </div>
                                <div className={`h-[50px] flex items-center justify-center cursor-pointer ${selectedCourseType === "Active Courses" ? 'border-[#00906D] text-[#00906D]' : 'border-transparent text-[#181818]'}  font-bold text-[18px] px-[20px] border-b-[2px]  -translate-y-[50px]`} onClick={() => { setSelectedCourseType('Active Courses') }}>
                                    <p>Active Courses</p>
                                </div>
                                <div className={`h-[50px] flex items-center justify-center cursor-pointer ${selectedCourseType === "Completed Courses" ? 'border-[#00906D] text-[#00906D]' : 'border-transparent text-[#181818]'}  font-bold text-[18px] px-[20px] border-b-[2px]  -translate-y-[50px]`} onClick={() => { setSelectedCourseType('Completed Courses') }}>
                                    <p>Completed Courses</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-wrap justify-start items-start gap-5 '>
                        {courses.map((course, index) => (
                            <CourseCard key={index} course={course} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default EnrolledCourses;