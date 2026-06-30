import ForgotPasswordForm from '@/components/custom/base/forms/ForgotPasswordForm';
import Image from 'next/image';
import React from 'react'

const ForgotPasswordComponent = () => {
    return ( 
        <main className="flex flex-row justify-between items-center h-[100vh] w-[100%] md:mx-[10%]">
            <Image alt={'forgot-pass'} src={'https://media.istockphoto.com/id/2095752127/vector/the-boy-is-signing-up-for-an-account.jpg?s=612x612&w=0&k=20&c=5WXe6iiZMMEvZvalolqJjAa1i0h8cTa2ki9kqyMhym0='} width={500} height={700}  className='md:flex hidden'/>
            <ForgotPasswordForm/>
        </main>
     );
}
 
export default ForgotPasswordComponent;