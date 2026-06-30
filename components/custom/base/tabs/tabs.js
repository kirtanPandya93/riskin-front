import React from 'react'
import { IoIosCheckmarkCircle } from 'react-icons/io';
import { IoCheckmarkCircleOutline } from 'react-icons/io5';
import { MdOutlineAssignment, MdOutlinePlayLesson } from 'react-icons/md';
import { PiBookOpenTextLight, PiBooksLight } from 'react-icons/pi';
import { SiTestcafe } from "react-icons/si";

const CusTabs = ({ data, isCollapsible, setContentType, isCheckmarked = true, isIcon = true }) => {
    return (

        <div className={`flex flex-row items-center justify-between ${isCollapsible ? 'pl-[10px]' : 'px-[10px]'} cursor-pointer `} onClick={() => { setContentType(data?.type); }}>

            <div className='flex flex-row justify-start items-center gap-2'>
                {
                    !isIcon
                    ?
                    <></>
                    :
                    data?.type === "module"
                        ?
                        <PiBooksLight />
                        :
                        data?.type === "textLesson"
                            ?
                            <PiBookOpenTextLight />
                            :
                            data?.type === "videoLesson"
                                ?
                                <MdOutlinePlayLesson />
                                :
                                data?.type === "test"
                                    ?
                                    <SiTestcafe />
                                    :
                                    data?.type === "assignment"
                                        ?
                                        <MdOutlineAssignment />
                                        :
                                        <></>
                }
                <p className='text-[18px] font-[400]'>
                    {data?.title}
                </p>
            </div>
            {
                !isIcon
                ?
                <></>
                :
                data?.isCompleted && isCheckmarked
                    ?
                    <IoCheckmarkCircleOutline />
                    :
                    <IoIosCheckmarkCircle className=' text-green-500 ' />
            }
        </div>
    );
}

export default CusTabs;