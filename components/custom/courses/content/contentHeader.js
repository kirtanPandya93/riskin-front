import React from 'react'
import { BsArrowRightCircleFill, BsArrowLeftCircleFill } from "react-icons/bs";
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import Link from 'next/link';


const ContentHeader = ({ isCollapsed, setIsCollapsed }) => {
    return (
        <div className={`md:h-[56px] h-fit flex flex-row items-center justify-between p-[10px] bg-[#00906d] ${!isCollapsed && 'rounded-tl-2xl'}`}>
            <div className='flex flex-row gap-3 items-center justify-start'>
                <button onClick={() => { setIsCollapsed(!isCollapsed) }}>
                    {
                        isCollapsed
                            ?
                            <div className='bg-[#ffffff36] rounded-full h-[24px] w-[24px] flex justify-center items-center'>
                                <FaArrowRight className='text-[18px]  text-white' />
                            </div>
                            :
                            <div className='bg-[#ffffff36] rounded-full h-[24px] w-[24px] flex justify-center items-center'>
                                <FaArrowLeft className='text-[18px]  text-white' />
                            </div>
                    }
                </button>
                <p className='md:text-[24px] text-[18px] font-semibold text-white '>The Complete Histudy 2024: From Zero to Expert!
                </p>
            </div >
            <Link href={'/profile'}>
                <IoMdCloseCircleOutline className='text-white text-[24px]' />
            </Link>
        </div >
    );
}

export default ContentHeader;