import React, { useState } from 'react'
import { IoCheckmarkCircleOutline, IoChevronDown, IoChevronUp } from 'react-icons/io5';
import { IoIosCheckmarkCircle } from 'react-icons/io';
import CusTabs from '../tabs/tabs';
import { isMobileWidth } from '@/lib/utils';
import { MdOutlineAssignment, MdOutlinePlayLesson } from 'react-icons/md';
import { PiBookOpenTextLight, PiBooksLight } from 'react-icons/pi';
import { SiTestcafe } from "react-icons/si";

const CusCollapsible = ({ data, setContentType, isCheckmarked = true, isSidebarCollapsed, isIcon = true }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    return (
        <div className='flex flex-col items-start justify-center w-[100%] px-[10px]'>
            <div className='flex flex-row justify-between items-center w-[100%] cursor-pointer' onClick={() => { setIsCollapsed(!isCollapsed) }}>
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
                    <p className='text-[20px] font-[500]'>{data?.title}</p>
                </div>
                {
                    isCollapsed
                        ?
                        <IoChevronDown />
                        :
                        <IoChevronUp />
                }
            </div>
            {
                isCollapsed
                &&
                <div className='flex flex-col justify-start items-start w-[100%] '>
                    {
                        data?.detail && data?.detail.map((newData, id) => {
                            return (
                                <div key={id} className='w-[100%]'>
                                    {
                                        newData?.isMultiple
                                            ?
                                            <CusCollapsible data={newData} isCheckmarked={isCheckmarked} isSidebarCollapsed={isSidebarCollapsed} isIcon={isIcon ? true : false} />
                                            :
                                            <CusTabs
                                                data={newData}
                                                isCollapsible={true}
                                                setContentType={(e) => {
                                                    setContentType(e)

                                                    const isMobileWidthCheck = isMobileWidth();
                                                    if (isMobileWidthCheck) {
                                                        isSidebarCollapsed(true)
                                                    }
                                                }}
                                                isCheckmarked={isCheckmarked}
                                                isIcon={isIcon ? true : false}
                                            />
                                    }
                                </div>
                            )
                        })
                    }
                </div>

            }
        </div>
    );
}

export default CusCollapsible;