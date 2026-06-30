"use client"
import React, { useState } from 'react'
import ProfileSidebar from '../../subcomponent/profileSidebar';
import ProfileSidebarContent from '../../subcomponent/sidebarContent/sidebarContent';

const ProfileBody = () => {
    const [currentSeletedSetting, setCurrentSelectedSetting] = useState('Dashboard')

    return (
        <div className='flex flex-row w-[100%] gap-[18px]  '>
            <ProfileSidebar
                currentSeletedSetting={currentSeletedSetting}
                setCurrentSelectedSetting={setCurrentSelectedSetting}
            />
            <ProfileSidebarContent
                currentSeletedSetting={currentSeletedSetting}
            />
        </div>
    );
}

export default ProfileBody;