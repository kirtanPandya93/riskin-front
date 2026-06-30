// components/custom/corporate-solutions/TestimonialsSection.js
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PiQuotes,
  PiStar,
  PiStarFill,
  PiCaretLeft,
  PiCaretRight,
  PiBuildings
} from 'react-icons/pi';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Certificate of Appreciation content from Union Bank
  const testimonials = [
    {
      type: 'certificate',
      organization: 'Union Bank of India',
      title: 'Certificate of Appreciation',
      date: '06.03.2025',
      location: 'Mumbai',
      signatory: 'Ashwini Kumar Choudhary',
      designation: 'Chief Risk Officer',
      content: `They have delivered exceptional Credit Risk Modelling training program 
                for our risk management team. The comprehensive coverage of PD, LGD, and EAD 
                models, combined with hands-on implementation in Excel and Python, has 
                significantly enhanced our team's capabilities. The practical approach to 
                Basel IRB and IFRS 9 frameworks has been invaluable for our regulatory 
                compliance and risk management practices.`,
      rating: 5
    }
    // {
    //   type: 'feedback',
    //   organization: 'HDFC Bank',
    //   author: 'Risk Management Team',
    //   content: `The Deep Quant Finance program transformed our derivatives desk capabilities. 
    //             The progression from stochastic calculus basics to advanced pricing models 
    //             was expertly structured. Our team can now confidently implement complex 
    //             derivatives pricing and risk management strategies.`,
    //   rating: 5
    // },
    // {
    //   type: 'feedback',
    //   organization: 'ICICI Bank',
    //   author: 'Model Validation Team',
    //   content: `Risk Inn's Market Risk & CCR program provided exactly what we needed for 
    //             FRTB implementation. The hands-on approach with Python engines for VaR 
    //             and xVA calculations has been a game-changer for our risk infrastructure.`,
    //   rating: 5
    // }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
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
              <PiQuotes className="w-5 h-5 text-[#00906D]" />
              <span className="text-[#1E3A5F] font-semibold text-sm">Client Success</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Recognition and appreciation from leading financial institutions
            </p>
          </motion.div>

          {/* Testimonial Carousel */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
              aria-label="Previous testimonial"
            >
              <PiCaretLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
              aria-label="Next testimonial"
            >
              <PiCaretRight className="w-5 h-5 text-gray-700" />
            </button>

            {/* Testimonial Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-2xl overflow-hidden"
              >
                {testimonials[activeTestimonial].type === 'certificate' ? (
                  /* Certificate Style */
                  <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2a4a70] p-8 md:p-12 text-white">
                    <div className="max-w-4xl mx-auto">
                      {/* Certificate Header */}
                      <div className="text-center mb-8">
                        <div className="flex items-center justify-center gap-2 mb-4">
                          <PiBuildings className="w-8 h-8 text-[#00906D]" />
                          <h3 className="text-2xl md:text-3xl font-bold">
                            {testimonials[activeTestimonial].organization}
                          </h3>
                        </div>
                        <div className="inline-block px-4 py-2 bg-[#00906D]/20 rounded-full">
                          <p className="text-[#00906D] font-semibold">
                            {testimonials[activeTestimonial].title}
                          </p>
                        </div>
                      </div>

                      {/* Certificate Content */}
                      <div className="relative">
                        <PiQuotes className="absolute -top-4 -left-4 w-12 h-12 text-[#00906D]/20" />
                        <p className="text-lg md:text-xl leading-relaxed text-white/90 italic px-8">
                          {testimonials[activeTestimonial].content}
                        </p>
                      </div>

                      {/* Certificate Footer */}
                      <div className="mt-8 pt-8 border-t border-white/20">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                          <div className="text-center md:text-left mb-4 md:mb-0">
                            <p className="font-bold text-lg">
                              {testimonials[activeTestimonial].signatory}
                            </p>
                            <p className="text-white/80">
                              {testimonials[activeTestimonial].designation}
                            </p>
                          </div>
                          <div className="text-center md:text-right">
                            <p className="text-white/80">
                              {testimonials[activeTestimonial].date}
                            </p>
                            <p className="text-white/80">
                              {testimonials[activeTestimonial].location}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Rating Stars */}
                      <div className="flex justify-center gap-1 mt-6">
                        {[...Array(5)].map((_, i) => (
                          <PiStarFill key={i} className="w-6 h-6 text-[#00906D]" />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Regular Feedback Style */
                  <div className="p-8 md:p-12">
                    <div className="max-w-3xl mx-auto">
                      {/* Organization */}
                      <div className="flex items-center gap-3 mb-6">
                        <PiBuildings className="w-10 h-10 text-[#1E3A5F]" />
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">
                            {testimonials[activeTestimonial].organization}
                          </h3>
                          <p className="text-gray-600">
                            {testimonials[activeTestimonial].author}
                          </p>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="relative">
                        <PiQuotes className="absolute -top-4 -left-4 w-12 h-12 text-[#00906D]/20" />
                        <p className="text-lg text-gray-700 leading-relaxed px-8">
                          {testimonials[activeTestimonial].content}
                        </p>
                      </div>

                      {/* Rating */}
                      <div className="flex gap-1 mt-6">
                        {[...Array(5)].map((_, i) => (
                          <PiStarFill key={i} className="w-5 h-5 text-[#00906D]" />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`transition-all duration-300 ${
                    index === activeTestimonial
                      ? 'w-8 h-2 bg-[#1E3A5F] rounded-full'
                      : 'w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;