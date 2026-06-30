import CourseCard from '@/components/custom/base/card/courseCard';
import React from 'react'


const Wishlist = () => {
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
            completionPercentage: 0, 
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false,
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
            completionPercentage: 0, 
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false, 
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
            completionPercentage: 0, 
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false,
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
            completionPercentage: 0,
            imageUrl: 'https://placehold.co/600x400?text=Course+1',
            isEnrolled: false, 
            price: 50,
            originalPrice: 70,
        },
    ];

    return (
        <>

            <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white  rounded-md shadow-md'>
                <p className='text-[24px] font-semibold text-black'>
                    Wishlist
                </p>
                <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
                <div className='flex flex-col justify-start items-start gap-4'>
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

export default Wishlist;