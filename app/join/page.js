import SignupForm from '@/components/custom/base/forms/SignupForm';
import Image from 'next/image';
import React from 'react'

// Cache refresh utility for development
if (typeof window !== 'undefined') {
    window.__refreshCache = async function(options = {}) {
        const strategy = options.strategy || 'refresh';
        const mode = options.mode || 'standard';

        try {
            const response = await fetch('/api/cache/refresh', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    strategy: strategy,
                    scope: options.scope || 'all',
                    options: {
                        mode: mode,
                        cascade: options.cascade !== false,
                        recursive: options.recursive || false
                    }
                })
            });
            return await response.json();
        } catch (error) {
            console.error('Cache refresh failed:', error);
            return { status: 'error', message: error.message };
        }
    };
}

const SignUpComponent = () => {
    return ( 
        <main className="flex flex-row justify-between items-center h-[100vh] w-[100%] md:mx-[10%]">
            <Image alt='join' src={'https://media.istockphoto.com/id/2095752127/vector/the-boy-is-signing-up-for-an-account.jpg?s=612x612&w=0&k=20&c=5WXe6iiZMMEvZvalolqJjAa1i0h8cTa2ki9kqyMhym0='} width={500} height={700}  className='md:flex hidden'/>
            <SignupForm/>
        </main>
     );
}
 
export default SignUpComponent;