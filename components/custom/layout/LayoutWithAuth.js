"use client";

import { useState } from "react";
import Header from "@/components/custom/layout/header/page";
import Footer from "@/components/custom/layout/footer/page";
import MobileSidebar from "@/components/custom/layout/sidebar/sidebar";
import GlobalLoader from "@/components/custom/base/loader/GlobalLoader";
import { ToastContainer } from "react-toastify";
import LocationInitializer from "@/components/custom/auth/LocationInitializer";
import GoogleOneTap from "@/components/custom/auth/GoogleOneTap";
import { useGoogleOneTap } from "@/hooks/useGoogleOneTap";
import StickyContactBar from "../course-contact/StickyContactBar";
import { usePathname } from "next/navigation";

export default function LayoutWithAuth({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { shouldShowOneTap } = useGoogleOneTap();
    const pathname = usePathname();


    return (
        <>
            <LocationInitializer />
            <GlobalLoader />

            {/* Google One Tap - only shown when appropriate */}
            {shouldShowOneTap && (
                <GoogleOneTap
                    promptMomentNotification={true}
                    autoSelect={false}
                    cancelOnTapOutside={true}
                />
            )}

            <div className="absolute w-[100%]">
                <Header setIsSidebarOpen={setIsSidebarOpen} />
            </div>

            {children}

            <Footer />

            {pathname === '/' && (
                <StickyContactBar
                    contactInfo={{
                        "showContactBar": false,
                        "phoneIndia": "+91-885-970-2673",
                        "phoneUS": "+1-415-960-7534",
                        "whatsappIndia": "918859702673",
                        "whatsappUS": "14159607534",
                        "callbackFormLink": "https://form.jotform.com/callback-request"
                    }}
                />
            )}

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            {isSidebarOpen && (
                <MobileSidebar
                    isSidebarOpen={isSidebarOpen}
                    setIsSidebarOpen={setIsSidebarOpen}
                />
            )}
        </>
    );
}