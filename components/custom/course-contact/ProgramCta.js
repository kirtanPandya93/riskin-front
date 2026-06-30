"use client";
import React from 'react';
import Link from 'next/link';
import { PiPhone, PiEnvelopeSimple, PiWhatsappLogo } from 'react-icons/pi';

const ProgramCta = ({ contactInfo }) => {
    if (!contactInfo) return null;
    return (
        <section className="p-6 rounded-lg bg-gradient-to-r from-[#00906D] via-teal-700 to-teal-800 text-white shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-center">Ready to Accelerate Your Career?</h2>
            <p className="text-center text-gray-100 text-sm mb-6">
                Connect with us to learn more about this program and how Riskinn can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                {contactInfo.phoneWhatsapp?.map((phone, i) => (
                    <a key={`phone-${i}`} href={`https://wa.me/${phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-white text-[#00906D] font-medium hover:bg-gray-100 transition-colors shadow">
                        <PiWhatsappLogo /> WhatsApp Us {i === 0 ? '🇮🇳' : '🇺🇸'}
                    </a>
                ))}
                <a href={`mailto:${contactInfo.email}`} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-white/50 text-white font-medium hover:bg-white/10 transition-colors shadow">
                    <PiEnvelopeSimple /> Email Us
                </a>
            </div>
        </section>
    );
};
export default ProgramCta;