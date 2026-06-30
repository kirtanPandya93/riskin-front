import React from 'react'
import { IoCheckmark } from 'react-icons/io5';

const UploadTips = ({tips}) => {
    return (
        <div className='flex flex-col md:w-[30%] w-[90%] border-[3px] border-[#00906D] rounded-md h-fit px-5 py-6 gap-3'>
            <h1 className='text-[24px] font-bold'>Course Upload Tips </h1>
            <div className='flex flex-col'>
                {
                    tips.map((data, id) => {
                        return (

                            <div className='flex flex-row items-start gap-2' key={id} >
                                <div className='pt-[5px]'>
                                <IoCheckmark className='text-[18px] text-[#00906D] ' />
                                </div>
                                <p className='text-[16px] font-medium text-[#6b7385] '>{data}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
}

export default UploadTips;