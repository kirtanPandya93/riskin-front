import React from 'react'
import CusCollapsible from '../base/collapsible/collapsible';
import CusTabs from '../base/tabs/tabs';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { IoClose } from 'react-icons/io5';
import { isMobileWidth } from '@/lib/utils';


const CoursesSidebar = ({ isCollapsed, setIsCollapsed,setContentType }) => {

    const sideBarContent = [
        {
            type: 'module',
            id: 'cerv',
            title: 'Module 1',
            isMultiple: true,
            detail: [
                {
                    type: 'textLesson',
                    id: 'cerv',
                    title: 'Lesson 1',
                    isMultiple: false
                },

                {
                    type: 'videoLesson',
                    id: 'cerv',
                    title: 'Lesson 1',
                    isMultiple: false
                }
            ]
        },
        {
            type: 'test',
            id: 'cerv',
            title: 'Test 1',
            isMultiple: false
        }
    ]

    return (
        <>
            {/* {
                isCollapsed
                    ?
                    <></>
                    : */}
                    <div className='flex flex-col w-[100%]  '>
                        <div className='h-[56px] flex flex-row justify-between items-center font-bold text-[24px] px-[10px]'>
                            <p className=''>Table Of Content</p>

                                            <button className='md:hidden flex flex-row' onClick={() => { setIsCollapsed(!isCollapsed) }}>
                                                {
                                                    !isCollapsed
                                                        &&
                                                        <div className='bg-[#ffffff36] rounded-full h-[24px] w-[24px] flex justify-center items-center'>
                                                            <IoClose className='text-[24px]  text-[#000000]'/>
                                                        </div>
                                                }
                                            </button>
                        </div>
                        <div className='flex flex-col h-[100%] overflow-y-auto'>
                            {
                                sideBarContent && sideBarContent.map((data, id) => {
                                    return (
                                        <div key={id} className='w-[100%] border-b-[1px] border-[#e6e3f1] py-[10px]'>
                                            {
                                                data?.isMultiple
                                                    ?
                                                    <CusCollapsible data={data} setContentType={setContentType} isSidebarCollapsed={setIsCollapsed}/>
                                                    :
                                                    <CusTabs data={data} isCollapsible={false} setContentType={(e)=>{
                                                        setContentType(e)
                                                        const isMobileWidthCheck = isMobileWidth();
                                                        if(isMobileWidthCheck){
                                                            setIsCollapsed(true)
                                                        }
                                                    }}/>
                                            }
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
            {/* } */}
        </>
    );
}

export default CoursesSidebar;