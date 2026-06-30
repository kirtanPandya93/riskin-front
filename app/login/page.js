"use client"

import LoginForm from '@/components/custom/base/forms/LoginForm';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import React, { Suspense } from 'react';

// A new component that contains the logic using the hook.
// This is the part that needs to wait for client-side hydration.
const LoginContent = () => {
    // This hook will cause the component to suspend during static rendering.
    const searchParams = useSearchParams();
    const redirectUrl = searchParams.get("redirect");

    return (
        <main className="flex flex-row justify-between items-center h-screen w-full md:mx-[10%]">
            <div className="hidden md:flex items-center justify-center">
                <Image 
                    alt={'A vector illustration of a person signing up for an account on a large mobile phone screen.'} 
                    src={'https://media.istockphoto.com/id/2095752127/vector/the-boy-is-signing-up-for-an-account.jpg?s=612x612&w=0&k=20&c=5WXe6iiZMMEvZvalolqJjAa1i0h8cTa2ki9kqyMhym0='} 
                    width={500} 
                    height={700} 
                    className='object-contain'
                    priority
                />
            </div>
            <LoginForm
                redirectUrl={redirectUrl}
            />
        </main>
    );
}

// This is the main component you would export for your page.
// It wraps the client-dependent component in a Suspense boundary.
const LoginComponent = () => {
    return (
        // The Suspense boundary catches the "suspending" state of LoginContent.
        // You can provide any component, like a loading spinner, as a fallback.
        <Suspense fallback={<div>Loading...</div>}>
            <LoginContent />
        </Suspense>
    );
}

export default LoginComponent;
