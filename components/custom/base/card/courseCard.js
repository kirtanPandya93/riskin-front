// components/CourseCard.jsx
import React from 'react';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';

const CourseCard = ({ course }) => {
    const {
        title,
        instructor,
        discount,
        classes,
        videos,
        enrolledStudents,
        reviews,
        shortTitle,
        lessons,
        students,
        completionPercentage,
        imageUrl,
        isEnrolled, // Add isEnrolled prop
        price,      // Add price prop
        originalPrice, // Add originalPrice prop
    } = course;

    return (
        <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white">
            <div className="relative">
                <img className="w-full" src={getImageWithCacheBuster(imageUrl)} alt={title} />
                {discount && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm">
                        -{discount}% Off
                    </div>
                )}
                <div className='absolute top-2 left-2  text-white px-2 py-1 rounded-md text-sm font-bold uppercase ' style={{ backgroundColor: '#523f83' }}>
                    {title.split(" ")[0]}
                </div>
                {/* Overlay with course details */}
                {!isEnrolled && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                        <div className="text-white text-center">
                            <p className="text-sm">01 JANUARY - 15 MARCH</p>
                            <h2 className="text-lg font-bold">{title}</h2>
                            <p className="text-sm">Courses by {instructor}</p>
                            <div className="flex justify-center items-center mt-2">
                                <span className="bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-xs font-semibold mr-2">
                                    {classes} Class
                                </span>
                                <span className="bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-xs font-semibold">
                                    {videos} Videos
                                </span>
                            </div>
                            <p className="text-sm mt-1">{enrolledStudents} Enroll Students</p>
                        </div>
                    </div>
                )}

            </div>

            <div className="px-6 py-4">
                <div className="flex items-center mt-2">
                    {[...Array(5)].map((_, i) => (
                        <svg
                            key={i}
                            fill="currentColor"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            className={`w-4 h-4 ${i < Math.floor(reviews.rating) ? 'text-yellow-500' : 'text-gray-400'
                                }`}
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                        </svg>
                    ))}
                    <span className="text-gray-600 ml-1">({reviews.count} Reviews)</span>
                    <span className="ml-auto">
                        <button aria-label="bookmark" className="hover:text-blue-500">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                                />
                            </svg>
                        </button>
                    </span>
                </div>

                <div className="font-bold text-xl my-2">{shortTitle}</div>


                <div className="pt-4 pb-2">
                    {
                        !isEnrolled &&
                        <>
                            <div className='flex text-sm text-gray-600' >
                                <p className='font-bold'> <span className='text-gray-950' >{lessons}</span> Lessons</p>
                                <p className='ml-auto font-bold'> <span className='text-gray-950' >{students}</span> Students</p>
                            </div>
                            <div className="flex mt-4">
                                <span className="text-gray-700 text-lg font-bold">${price}</span>
                                {originalPrice && (
                                    <span className="text-gray-500 line-through text-lg ml-2">
                                        ${originalPrice}
                                    </span>
                                )}
                                <button className='ml-auto bg-green-600 rounded-md px-2 py-1 text-white font-bold uppercase'>
                                    Learn More
                                </button>
                            </div>
                        </>
                    }
                    {isEnrolled && (
                        <>
                            <p className='font-bold uppercase text-gray-600'>{shortTitle}</p>
                            <div className='flex text-sm text-gray-600' >
                                <p>{lessons} Lessons</p>
                                <p className='ml-auto'>{students} Students</p>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                                <div
                                    className="bg-blue-600 h-2.5 rounded-full"
                                    style={{ width: `${completionPercentage}%` }}
                                ></div>
                            </div>
                            <p className="text-gray-500 mt-1 text-sm">
                                COMPLETE <span className="ml-auto font-bold">{completionPercentage}%</span>
                            </p>
                            <div className="px-6 pt-4 pb-2">
                                <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                                    Download Certificate
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CourseCard;