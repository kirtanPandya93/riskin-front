"use client";

import React, { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { PiEnvelopeSimple, PiPhone, PiMapPin, PiPaperPlaneRight } from 'react-icons/pi'; 
import { FaWhatsapp } from 'react-icons/fa';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSubmitContactFormMutation } from '@/app/lib/redux/features/contact/contactSlice';
gsap.registerPlugin(ScrollTrigger);


const ContactFormSection = () => {
    const sectionRef = useRef(null);
    const formRef = useRef(null); 
    
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
        mode: 'onBlur',
    });
    const [submitContactForm] = useSubmitContactFormMutation();

    const isSending = false; 
    
    const onSubmit = async (data) => {
        console.log('Contact Form Data:', data);
        try {
            await submitContactForm(data).unwrap();
            toast.success("Message sent successfully! We'll be in touch soon.", { position: "top-center" });
            reset(); 
        } catch (err) {
            toast.error(err?.data?.message || "Failed to send message. Please try again.", { position: "top-center" });
            console.error("Contact form error:", err);
        }
    };


    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
                toggleActions: 'play none none none',
                // markers: true,
            }
        });

        tl.from(sectionRef.current.querySelector('.section-header'), { opacity: 0, y: -30, duration: 0.6 })
          .from(sectionRef.current.querySelector('.contact-info'), { opacity: 0, x: -50, duration: 0.7 }, "-=0.3")
          .from(sectionRef.current.querySelectorAll('.form-element'), {
              opacity: 0,
              y: 30,
              duration: 0.5,
              stagger: 0.1
          }, "-=0.5");

    }, { scope: sectionRef });
    
    const inputClasses = "form-element w-full px-4 py-2.5 border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#00906D]/50 focus:border-[#00906D] transition-shadow";
    const errorClasses = "text-red-600 text-xs mt-1";

    return (
        <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-gray-50 to-[#00906D]/5 overflow-hidden w-full">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="section-header mb-10 md:mb-12 text-center max-w-3xl mx-auto">
                    <span className="inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        Connect With Us
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                        Get In Touch
                    </h2>
                    <p className="mt-3 text-base lg:text-lg text-gray-600">
                        Have questions about FRM prep, career paths, or partnerships? Reach out – we&apos;re here to help!
                    </p>
                </div>

                {/* Main Layout: Info Left, Form Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

                    {/* Left Column: Contact Info */}
                    <div className="lg:col-span-5 contact-info space-y-6">
                        <h3 className="text-xl font-semibold text-gray-800">Contact Information</h3>
                        <p className="text-gray-600 text-sm">
                            Find us at our office or drop us a line via email or phone. We typically respond within 24 business hours.
                        </p>
                        <div className="space-y-3">
                            <a href="mailto:ripul.dutt@riskinn.com" className="flex items-start gap-3 group">
                                <PiEnvelopeSimple className="w-5 h-5 text-[#00906D] mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-medium text-gray-700 group-hover:text-[#00906D] transition-colors">ripul.dutt@riskinn.com</span>
                                    <p className="text-xs text-gray-500">Email us for support & inquiries</p>
                                </div>
                            </a>
                            <div className="flex items-start gap-3">
                             <PiPhone className="w-5 h-5 text-[#00906D] mt-1 flex-shrink-0" />
                             <div className="flex-grow">
                                 <a href="tel:+918859702673" className="font-medium text-gray-700 hover:text-[#00906D] transition-colors block"> {/* Use block for spacing */}
                                    +91 885 970 2673
                                 </a>
                                 <p className="text-xs text-gray-500 mt-0.5">Call or WhatsApp (India)</p>
                                 {/* WhatsApp Link */}
                                 <a
                                    href="https://wa.me/918859702673" // Number format: CountryCodePhoneNumber (no + or spaces)
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs text-green-600 hover:text-green-700 hover:underline mt-1"
                                    aria-label="Chat on WhatsApp (+91 885 970 2673)"
                                >
                                    <FaWhatsapp /> Chat on WhatsApp
                                </a>
                             </div>
                        </div>

                         {/* Phone Number 2 (US) + WhatsApp */}
                         <div className="flex items-start gap-3">
                             <PiPhone className="w-5 h-5 text-[#00906D] mt-1 flex-shrink-0" />
                             <div className="flex-grow">
                                 <a href="tel:+14159607534" className="font-medium text-gray-700 hover:text-[#00906D] transition-colors block">
                                     +1 415 960 7534
                                 </a>
                                 <p className="text-xs text-gray-500 mt-0.5">Call or WhatsApp (USA)</p>
                                 {/* WhatsApp Link */}
                                 <a
                                    href="https://wa.me/14159607534" // Number format: CountryCodePhoneNumber
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs text-green-600 hover:text-green-700 hover:underline mt-1"
                                    aria-label="Chat on WhatsApp (+1 415 960 7534)"
                                >
                                    <FaWhatsapp /> Chat on WhatsApp
                                </a>
                             </div>
                        </div>
                             {/* <div className="flex items-start gap-3">
                                <PiMapPin className="w-5 h-5 text-[#00906D] mt-1 flex-shrink-0" />
                                <div>
                                     <span className="font-medium text-gray-700">Kanpur Office</span>
                                     <p className="text-xs text-gray-500">Riskinn Learning Pvt. Ltd., [Your Street Address], Kanpur, UP, India</p> 
                                </div>
                            </div> */}
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="lg:col-span-7">
                        <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            {/* Name */}
                            <div>
                                <label htmlFor="contactName" className="sr-only">Full Name</label>
                                <input
                                    id="contactName"
                                    type="text"
                                    placeholder="Full Name *"
                                    className={`${inputClasses} ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                                    {...register("name", { required: "Your name is required" })}
                                    disabled={isSending}
                                />
                                {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
                            </div>

                             {/* Email */}
                            <div>
                                <label htmlFor="contactEmail" className="sr-only">Email</label>
                                <input
                                    id="contactEmail"
                                    type="email"
                                    placeholder="Email Address *"
                                    className={`${inputClasses} ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                                    {...register("email", {
                                        required: "Your email is required",
                                        pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" }
                                    })}
                                    disabled={isSending}
                                />
                                {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
                            </div>

                             {/* Phone (Optional) */}
                            <div>
                                <label htmlFor="contactPhone" className="sr-only">Phone Number</label>
                                <input
                                    id="contactPhone"
                                    type="tel"
                                    placeholder="Phone Number (Optional)"
                                    className={`${inputClasses} ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                                    {...register("phone")} // No validation needed if optional
                                    disabled={isSending}
                                />
                            </div>

                            {/* Inquiry Type (Optional Select) */}
                            <div>
                                 <label htmlFor="inquiryType" className="sr-only">Reason for Contact</label>
                                 <select
                                     id="inquiryType"
                                     className={`${inputClasses} ${errors.inquiryType ? 'border-red-500' : 'border-gray-300'} text-gray-500 data-[value='']:text-gray-400`} // Style placeholder
                                     defaultValue=""
                                     {...register("inquiryType")}
                                     disabled={isSending}
                                 >
                                     <option value="" disabled>Reason for Contact (Optional)</option>
                                     <option value="course_inquiry">Course Inquiry</option>
                                     <option value="mentorship_inquiry">Mentorship Inquiry</option>
                                     <option value="job_seeker">Job Seeker Question</option>
                                     <option value="employer_partnership">Employer/Partnership</option>
                                     <option value="support">Support Request</option>
                                     <option value="other">Other</option>
                                 </select>
                            </div>

                             {/* Subject (Optional) */}
                             <div>
                                <label htmlFor="contactSubject" className="sr-only">Subject</label>
                                <input
                                    id="contactSubject"
                                    type="text"
                                    placeholder="Subject (Optional)"
                                    className={`${inputClasses} ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
                                    {...register("subject")}
                                    disabled={isSending}
                                />
                            </div>

                             {/* Message */}
                            <div>
                                <label htmlFor="contactMessage" className="sr-only">Message</label>
                                <textarea
                                    id="contactMessage"
                                    rows={5}
                                    placeholder="Your Message *"
                                    className={`${inputClasses} ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                                    {...register("message", { required: "Please enter your message" })}
                                    disabled={isSending}
                                />
                                {errors.message && <p className={errorClasses}>{errors.message.message}</p>}
                            </div>

                            {/* Submit Button */}
                            <div className="form-element"> {/* Target for GSAP */}
                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md bg-[#00906D] text-white text-base font-semibold transition-all hover:bg-[#00906D]/90 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 disabled:opacity-70 transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    {isSending ? 'Sending...' : 'Send Message'} <PiPaperPlaneRight className="w-5 h-5" />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {/* CSS to hide scrollbar (if needed anywhere, though unlikely here) */}
            <style jsx global>{`
               .scrollbar-hide::-webkit-scrollbar { display: none; }
               .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </section>
    );
};

export default ContactFormSection;