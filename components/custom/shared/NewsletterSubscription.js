"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PiPaperPlaneTilt, PiSparkleFill } from 'react-icons/pi'; // Using PiPaperPlaneTilt for subscribe button
import { toast } from 'react-toastify'; // Assuming you use react-toastify

const NewsletterSubscription = () => {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
    const [isSubmitted, setIsSubmitted] = useState(false); // To show a success message

    const onSubmit = async (data) => {
        // For now, we'll simulate a successful subscription
        await new Promise(resolve => setTimeout(resolve, 1000));

        // toast.success(`Subscribed with ${data.email}! Check your inbox.`, { position: "bottom-center" });
        setIsSubmitted(true); // Show success message in place
        reset(); // Clear the form
    };

    return (
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-[#00906D]/5 to-gray-100"> {/* Light gradient background */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl mx-auto text-center p-8 md:p-10 bg-white rounded-xl shadow-2xl border border-gray-200/70">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
                        Subscribe to our Newsletter
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600 mb-6 md:mb-8">
                        Subscribe to our email newsletter to get the latest research papers, insights, and updates delivered right to your inbox.
                    </p>

                    {isSubmitted ? (
                        <div className="p-4 bg-green-50 border border-green-200 rounded-md text-center">
                            <PiSparkleFill className="w-8 h-8 text-green-500 mx-auto mb-2" />
                            <p className="text-green-700 font-semibold">Thank you for subscribing!</p>
                            <p className="text-xs text-green-600">Keep an eye on your inbox for our latest updates.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto bg-white p-2 rounded-full shadow-inner border border-gray-200 focus-within:ring-2 focus-within:ring-[#00906D]/50 transition-all">
                            <input
                                type="email"
                                placeholder="Enter Your Email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: "Invalid email address"
                                    }
                                })}
                                className={`w-full flex-grow px-4 py-2.5 text-sm text-gray-700 bg-transparent border-none rounded-full placeholder-gray-400 focus:outline-none ${errors.email ? 'ring-2 ring-red-400' : ''}`}
                                disabled={isSubmitting}
                            />
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#00906D] text-white text-sm font-medium transition-colors hover:bg-[#007a5c] focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70"
                            >
                                {isSubmitting ? (
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : (
                                    <PiPaperPlaneTilt size={18} />
                                )}
                                <span>Subscribe</span>
                            </button>
                        </form>
                    )}
                    {errors.email && !isSubmitted && (
                        <p className="text-red-500 text-xs mt-2">{errors.email.message}</p>
                    )}
                    {!isSubmitted && (
                         <p className="text-xs text-gray-500 mt-4">
                            Pure inspiration, zero spam ✨
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default NewsletterSubscription;
