// components/custom/corporate-solutions/ContactFormSection.js
"use client";

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { motion } from 'framer-motion';
import { 
  PiEnvelope,
  PiPhone,
  PiMapPin,
  PiPaperPlaneRight,
  PiCheckCircle,
  PiUser,
  PiBuildings,
  PiBriefcase,
  PiChatCircleText
} from 'react-icons/pi';
import FormField from '@/components/custom/base/fields/formField';
import { toast } from 'react-toastify';
import { useSubmitCorporateInquiryMutation } from '@/app/lib/redux/features/corporate/corporateInquiryApiSlice';

const ContactFormSection = () => {
  const { handleSubmit, reset, setError } = useFormContext();
  const [submitCorporateInquiry, { isLoading: isSubmitting }] = useSubmitCorporateInquiryMutation();

  const interestedInOptions = [
    { value: 'training', label: 'Corporate Training Programs' },
    { value: 'solutions', label: 'Risk Solutions & Frameworks' },
    { value: 'mentoring', label: 'Mentoring & Capability Building' },
    { value: 'all', label: 'Complete Partnership' }
  ];

  const onSubmit = async (data) => {
    try {
      // Submit using RTK Query mutation
      const result = await submitCorporateInquiry(data).unwrap();
      
      // Success handling
      toast.success("Thank you! We'll contact you within 24 hours.");
      reset();
      
      // Log inquiry ID for tracking if needed
      if (result?.data?.inquiryId) {
        console.log('Inquiry submitted successfully:', result.data.inquiryId);
      }
    } catch (error) {
      // Error handling
      if (error?.data?.details) {
        // Handle validation errors - set field-specific errors
        Object.entries(error.data.details).forEach(([field, errorMessage]) => {
          setError(field, { 
            type: 'manual', 
            message: errorMessage 
          });
        });
        toast.error("Please check the form for errors.");
      } else if (error?.status === 429) {
        // Rate limit error
        toast.error(error.data?.message || "Too many requests. Please contact us directly.");
      } else {
        // Generic error with fallback contact info
        toast.error("Failed to submit. Please try again or call us directly at +91 885 970 2673");
      }
      
      console.error("Submission error:", error);
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-[#00906D]/10 rounded-full px-4 py-2 mb-4">
              <PiEnvelope className="w-5 h-5 text-[#00906D]" />
              <span className="text-[#1E3A5F] font-semibold text-sm">Get In Touch</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Start Your Risk Transformation Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              One partner. Training, Solutioning, and Mentoring—all under one roof.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Main CTA Box */}
              <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2a4a70] rounded-2xl p-6 md:p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-4">Why Choose Risk Inn?</h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Award-winning training programs",
                    "5000+ professionals trained globally",
                    "Industry practitioners as trainers",
                    "Hands-on implementation focus",
                    "Continuous support through audits",
                    "From theory to independence"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <PiCheckCircle className="w-5 h-5 text-[#00906D] flex-shrink-0 mt-0.5" />
                      <span className="text-white/90">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="border-t border-white/20 pt-6">
                  <p className="text-white/80 italic mb-4">
                    &quot;Risk Inn is more than a training provider—we&apos;re your partner in 
                    building future-ready risk capabilities.&quot;
                  </p>
                </div>
              </div>

              {/* Contact Details */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-4">Direct Contact</h4>
                <div className="space-y-3">
                  <a href="tel:+918859702673" className="flex items-center gap-3 text-gray-700 hover:text-[#1E3A5F] transition-colors">
                    <PiPhone className="w-5 h-5 text-[#00906D]" />
                    <span>+91 885 970 2673 (India)</span>
                  </a>
                  <a href="tel:+14159607534" className="flex items-center gap-3 text-gray-700 hover:text-[#1E3A5F] transition-colors">
                    <PiPhone className="w-5 h-5 text-[#00906D]" />
                    <span>+1 415 960 7534 (Global)</span>
                  </a>
                  <a href="mailto:ripul.dutt@riskinn.com" className="flex items-center gap-3 text-gray-700 hover:text-[#1E3A5F] transition-colors">
                    <PiEnvelope className="w-5 h-5 text-[#00906D]" />
                    <span>ripul.dutt@riskinn.com</span>
                  </a>
                  <div className="flex items-center gap-3 text-gray-700">
                    <PiMapPin className="w-5 h-5 text-[#00906D]" />
                    <span>Global Operations</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[#00906D]/10 to-[#00906D]/5 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#1E3A5F]">24hrs</div>
                  <p className="text-sm text-gray-600">Response Time</p>
                </div>
                <div className="bg-gradient-to-br from-[#1E3A5F]/10 to-[#1E3A5F]/5 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#00906D]">100%</div>
                  <p className="text-sm text-gray-600">Client Satisfaction</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-6">
                Request a Consultation
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name Field */}
                <FormField
                  name="name"
                  label="Full Name"
                  type="text"
                  placeholder="John Doe"
                  icon={<PiUser />}
                  rules={{
                    required: "Name is required",
                    minLength: { value: 2, message: "Name too short" }
                  }}
                />

                {/* Email Field */}
                <FormField
                  name="email"
                  label="Business Email"
                  type="email"
                  placeholder="john@company.com"
                  icon={<PiEnvelope />}
                  rules={{
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  }}
                />

                {/* Phone Field */}
                <FormField
                  name="phone"
                  label="Phone Number"
                  type="phone"
                  placeholder="Enter your phone"
                  defaultCountry="in"
                  preferredCountries={['in', 'us', 'gb', 'ae', 'sg']}
                  rules={{
                    required: "Phone number is required"
                  }}
                />

                {/* Company Field */}
                <FormField
                  name="company"
                  label="Company Name"
                  type="text"
                  placeholder="Your Organization"
                  icon={<PiBuildings />}
                  rules={{
                    required: "Company name is required"
                  }}
                />

                {/* Designation Field */}
                <FormField
                  name="designation"
                  label="Designation"
                  type="text"
                  placeholder="Your Role"
                  icon={<PiBriefcase />}
                  rules={{
                    required: "Designation is required"
                  }}
                />

                {/* Interest Field */}
                <FormField
                  name="interestedIn"
                  label="Interested In"
                  type="select"
                  placeholder="Select your interest"
                  options={interestedInOptions}
                  rules={{
                    required: "Please select an option"
                  }}
                />

                {/* Message Field */}
                <FormField
                  name="message"
                  label="Message (Optional)"
                  type="textarea"
                  placeholder="Tell us about your requirements..."
                  icon={<PiChatCircleText />}
                  rows={4}
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-gradient-to-r from-[#1E3A5F] to-[#2a4a70] text-white rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Started Today</span>
                      <PiPaperPlaneRight className="w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By submitting, you agree to our privacy policy and consent to receive 
                  communications from Risk Inn.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;