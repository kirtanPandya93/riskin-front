import React from 'react'

const MyProfile = () => {
    return (
        <div className='flex flex-col w-[100%] h-[100%] md:p-[50px] p-[15px] gap-4 bg-white  rounded-md shadow-md'>
            <p className='text-[24px] font-semibold text-black'>
                Profile
            </p>
            <div className='h-[0.5px] w-[100%] bg-[#a3a3a3]'></div>
            <div className='flex flex-col justify-start items-start md:gap-4 gap-7'>
                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-center items-start text-[#787878] md:gap-4 gap-2'>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>Registration Date</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>February 25, 2025 6:01 am</p>
                </div>

                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-center items-start text-[#787878] md:gap-4 gap-2'>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>First Name</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>Aman</p>
                </div>

                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-center items-start text-[#787878] md:gap-4 gap-2'>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>Last Name</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>Sharma</p>
                </div>

                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-center items-start text-[#787878] md:gap-4 gap-2'>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>Username</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>instructor</p>
                </div>

                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-center items-start text-[#787878] md:gap-4 gap-2'>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>Email</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>example@gmail.com</p>
                </div>

                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-center items-start text-[#787878] md:gap-4 gap-2'>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>Phone Number</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>+1-202-555-0174</p>
                </div>

                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-center items-start text-[#787878] md:gap-4 gap-2'>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>Skill/Occupation</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>Application Developer</p>
                </div>

                <div className='flex md:flex-row flex-col justify-start w-[100%] md:items-start items-start text-[#787878] gmd:ap-4' gap-2>
                    <p className='text-[18px] font-semibold md:w-[30%] w-[100%]'>Biography</p>
                    <p className='text-[18px] font-medium md:w-[70%] w-[100%]'>I am the Front-End Developer for #Rainbow IT in Bangladesh, OR. I have serious passion for UI effects, animations and creating intuitive, dynamic user experiences</p>
                </div>
            </div>
        </div>
    );
}

export default MyProfile;