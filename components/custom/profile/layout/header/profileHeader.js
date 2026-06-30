"use client";
import InitialsAvatar from '@/components/custom/base/avatar/InitialsAvatar';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import Image from 'next/image';
import { getImageWithCacheBuster } from '@/utils/imageCacheBuster';
import React from 'react'

const ProfileHeader = (
    {
        coverPhoto = "https://images.unsplash.com/photo-1504805572947-34fad45aed93?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGlua2VkaW4lMjBjb3ZlcnxlbnwwfHwwfHx8MA%3D%3D",
        profilePhoto = null
    }
) => {

    return (
        <div className='relative w-[100%] h-[600px]'>
            <div className='absolute w-[100%]'>
                <div className='flex flex-row justify-center items-center translate-y-[150px]'>
                    {
                        coverPhoto
                            ?
                            <img src={getImageWithCacheBuster(coverPhoto)} alt='cover Photo' className='h-[400px] w-[80%]  object-cover rounded-md' />
                            :
                            <div className='w-[80%] bg-black rounded-md h-[400px]'>
                            </div>
                    }
                </div>
                <div className='absolute w-[100%]'>
                    <div className='flex flex-row justify-center items-center -translate-y-[50px]'>
                        <div className='flex flex-row w-[70%] items-center justify-start gap-5'>
                            {
                                profilePhoto
                                    ?
                                    <img src={getImageWithCacheBuster(profilePhoto)} alt='profile picture' className='h-[150px] w-[150px] rounded-full object-cover border-[5px] border-white' />
                                    :
                                        getFromLocalStorage('profilePic')
                                        ?
                                        <Image src={getImageWithCacheBuster(getFromLocalStorage('profilePic'))} alt='Riskinn Logo' className='h-[150px] w-[150px] rounded-full object-cover border-[5px] border-white' priority={true} unoptimized={true} />
                                        :
                                        <InitialsAvatar name={getFromLocalStorage('name')} />
                                
                            }
                            <p className='text-white font-bold text-[24px] bg-black rounded-md px-2'>
                                {getFromLocalStorage('name')}
                            </p>

                        </div>
                    </div>
                </div>

            </div>
            <div className='w-[100%] bg-gradient-to-r from-[#00906D]/40 via-white to-[#00906D]/10 h-[250px]'>
            </div>
        </div>
    );
}

export default ProfileHeader;