import React from 'react'

const CusCard = ({type, name, value, icon}) => {
    return ( 
        <>
        {
            type==='dashboardCard'
            ?
            <div className='flex flex-col h-[300px] w-[300px] bg-[#ffd174] p-[54px] rounded-md justify-center items-center gap-[30px]'>
                <div className='h-[65px] w-[65px] bg-[#0000001c] flex justify-center items-center text-[24px] rounded-full'>
                    {icon}
                </div>
                <div className='flex flex-col justify-center items-center'>
                    <p className='text-[44px] font-bold'>{value}</p>
                    <p className='text-[12px] font-bold uppercase'>{name}</p>
                </div>
            </div>
            :
            <></>
        }
        </>
     );
}
 
export default CusCard;