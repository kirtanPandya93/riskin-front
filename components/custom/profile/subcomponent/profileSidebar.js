import React from 'react'
import { IoHome, IoHomeOutline, IoLogOut, IoSettings, IoSettingsOutline } from 'react-icons/io5';
import { FaQuestionCircle, FaRegQuestionCircle, FaRegUser } from "react-icons/fa";
import { FaBookmark, FaCartShopping, FaRegBookmark, FaUser } from 'react-icons/fa6';
import { PiBookOpenUserFill, PiBookOpenUserLight } from "react-icons/pi";
import { MdLogout, MdOutlineShoppingCart } from "react-icons/md";
import { getFromLocalStorage } from '@/utils/localStorageUtils';

const ProfileSidebar = ({ currentSeletedSetting, setCurrentSelectedSetting }) => {


    const sidebarMainContent = [
        {
            name: 'Dashboard',
            filledIcon: <IoHome />,
            unfilledIcon: <IoHomeOutline />
        },
        {
            name: 'My Profile',
            filledIcon: <FaUser />,
            unfilledIcon: <FaRegUser />
        }
    ]

    const userSideBarContent = [
        {
            name: 'Enrolled Courses',
            filledIcon: <PiBookOpenUserFill />,
            unfilledIcon: <PiBookOpenUserLight />
        },
        {
            name: 'Wishlist',
            filledIcon: <FaBookmark />,
            unfilledIcon: <FaRegBookmark />
        },
        {
            name: 'My Quiz Attempt',
            filledIcon: <FaQuestionCircle />,
            unfilledIcon: <FaRegQuestionCircle />
        },
        {
            name: 'Order History',
            filledIcon: <FaCartShopping />,
            unfilledIcon: <MdOutlineShoppingCart />
        }
    ]


    const sidebarInstructorContent = [
        {
            name: 'My Courses',
            filledIcon: <IoHome />,
            unfilledIcon: <IoHomeOutline />
        },
        {
            name: 'My Test Series',
            filledIcon: <IoHome />,
            unfilledIcon: <IoHomeOutline />
        },
        // {
        //     name: 'Quiz Attempts',
        //     filledIcon: <IoHome />,
        //     unfilledIcon: <IoHomeOutline />
        // },
        // {
        //     name: 'Assignments',
        //     filledIcon: <IoHome />,
        //     unfilledIcon: <IoHomeOutline />
        // }
    ]


    const sidebarSettingsContent = [
        {
            name: 'Settings',
            filledIcon: <IoSettings />,
            unfilledIcon: <IoSettingsOutline />
        },
        {
            name: 'LogOut',
            filledIcon: <IoLogOut />,
            unfilledIcon: <MdLogout />
        }
    ]
    return (
        <div className='flex flex-col h-[100%] md:w-[20%] py-[18px] md:px-[24px] px-[8px] shadow-2xl rounded-md gap-7 bg-white'>
            <div className='flex flex-col'>
                <p className='md:flex hidden text-[12px] font-bold text-[#6b7385] pb-[5px] uppercase'>Welcome, {getFromLocalStorage('name')}</p>

                <div className='flex flex-col gap-2'>
                    {
                        sidebarMainContent.map((data, id) => {
                            return (
                                <div className={`flex flex-row items-center gap-4 w-[100%] ${currentSeletedSetting === data?.name ? 'text-[#028d6a]' : 'text-[#6b7385]'} text-[18px] font-semibold pb-2 border-b-[0.5px] border-[#6b7385]  cursor-pointer`} onClick={() => { setCurrentSelectedSetting(data?.name) }} key={id}>
                                    {
                                        currentSeletedSetting === data?.name
                                            ?
                                            data?.filledIcon
                                            :
                                            data?.unfilledIcon
                                    }
                                    <p className="md:flex hidden">
                                        {data?.name}
                                    </p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>

            {
                getFromLocalStorage('role') === 'student'
                &&
                <div className='flex flex-col'>
                    <p className='md:flex hidden text-[12px] font-bold text-[#6b7385] pb-[5px]'>STUDENT</p>

                    <div className='flex flex-col gap-2'>
                        {
                            userSideBarContent.map((data, id) => {
                                return (
                                    <div className={`cursor-pointer flex flex-row items-center gap-4 w-[100%] ${currentSeletedSetting === data?.name ? 'text-[#028d6a]' : 'text-[#6b7385]'} text-[18px] font-semibold pb-2 border-b-[0.5px] border-[#6b7385] `} onClick={() => { setCurrentSelectedSetting(data?.name) }} key={id}>
                                        {
                                            currentSeletedSetting === data?.name
                                                ?
                                                data?.filledIcon
                                                :
                                                data?.unfilledIcon
                                        }
                                        <p className="md:flex hidden">
                                            {data?.name}

                                        </p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            }

            {
                getFromLocalStorage('role') === 'instructor'
                &&
                <div className='flex flex-col'>
                    <p className='md:flex hidden text-[12px] font-bold text-[#6b7385] pb-[5px]'>INSTRUCTOR</p>

                    <div className='flex flex-col gap-2'>
                        {
                            sidebarInstructorContent.map((data, id) => {
                                return (
                                    <div className={`cursor-pointer flex flex-row items-center gap-4 w-[100%] ${currentSeletedSetting === data?.name ? 'text-[#028d6a]' : 'text-[#6b7385]'} text-[18px] font-semibold pb-2 border-b-[0.5px] border-[#6b7385] `} onClick={() => { setCurrentSelectedSetting(data?.name) }} key={id}>
                                        {
                                            currentSeletedSetting === data?.name
                                                ?
                                                data?.filledIcon
                                                :
                                                data?.unfilledIcon
                                        }
                                        <p className="md:flex hidden">
                                            {data?.name}

                                        </p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            }



            <div className='flex flex-col'>
                <p className='md:flex hidden text-[12px] font-bold text-[#6b7385] pb-[5px]'>USER</p>

                <div className='flex flex-col gap-2'>
                    {
                        sidebarSettingsContent.map((data, id) => {
                            return (
                                <div className={`flex flex-row items-center gap-4 w-[100%] ${currentSeletedSetting === data?.name ? 'text-[#028d6a]' : 'text-[#6b7385]'} text-[18px] font-semibold pb-2 border-b-[0.5px] border-[#6b7385] cursor-pointer `} onClick={() => { setCurrentSelectedSetting(data?.name) }} key={id}>
                                    {
                                        currentSeletedSetting === data?.name
                                            ?
                                            data?.filledIcon
                                            :
                                            data?.unfilledIcon
                                    }
                                    <p className="md:flex hidden">
                                        {data?.name}
                                    </p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    );
}

export default ProfileSidebar;