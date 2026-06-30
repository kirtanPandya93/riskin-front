import CourseDetails from '@/components/custom/manage/courses/courseDetails';
import CourseUploadTips from '@/components/custom/manage/courses/courseUploadTips';
import React from 'react'

const ManageCourses = () => {
    return (
        <div className='flex flex-row h-[92vh] w-[100%] justify-center '>
            <div className='flex md:flex-row flex-col md:w-[70%] w-[100%] h-[100%] md:items-start items-center gap-4 md:justify-between justify-start my-[50px]'>
                <CourseDetails />
                <CourseUploadTips />
            </div>
        </div>
    );
}

export default ManageCourses;