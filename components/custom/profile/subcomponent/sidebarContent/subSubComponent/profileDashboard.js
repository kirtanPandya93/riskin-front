import CusCard from '@/components/custom/base/card/cusCard';
import React from 'react'
import { RiBookReadLine } from "react-icons/ri";

const ProfileDashboard = () => {
    return (
        <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white  rounded-md shadow-md'>
            <p className='text-[24px] font-semibold text-black'>
                Dashboard
            </p>
            <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
            <div className='flex  justify-between items-start gap-4  flex-wrap '>
                    <CusCard type={'dashboardCard'} name={'Enrolled Courses'} value={10} icon={<RiBookReadLine />} />
                    <CusCard type={'dashboardCard'} name={'ACTIVE COURSES'} value={10} icon={<RiBookReadLine />} />
                    <CusCard type={'dashboardCard'} name={'Completed Courses'} value={10} icon={<RiBookReadLine />} />
                    <CusCard type={'dashboardCard'} name={'Total Students'} value={10} icon={<RiBookReadLine />} />
                    <CusCard type={'dashboardCard'} name={'Total Courses'} value={10} icon={<RiBookReadLine />} />
                    <CusCard type={'dashboardCard'} name={'Total Earnings'} value={10} icon={<RiBookReadLine />} />
            </div>
        </div>
    );
}

export default ProfileDashboard;