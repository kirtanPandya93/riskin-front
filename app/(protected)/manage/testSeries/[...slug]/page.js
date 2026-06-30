import TestSeriesDetails from '@/components/custom/manage/testSeries/testSeriesDetails';
import TestSeriesUploadTips from '@/components/custom/manage/testSeries/testSeriesUploadTips';
import React from 'react'

const ManageTestSeries = () => {
    return (
        <div className='flex flex-row h-[92vh] w-[100%] justify-center '>
            <div className='flex md:flex-row flex-col md:w-[70%] w-[100%] h-[100%] md:items-start items-center gap-4 md:justify-between justify-start my-[50px]'>
                <TestSeriesDetails />
                <TestSeriesUploadTips />
            </div>
        </div>
    );
}

export default ManageTestSeries;