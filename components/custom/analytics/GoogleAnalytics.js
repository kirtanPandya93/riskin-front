// components/custom/analytics/GoogleAnalytics.js
"use client"; // This component uses next/script, which can be client-side

import React, { useEffect } from 'react';
import Script from 'next/script'; // Import the Next.js Script component
import { usePathname } from 'next/navigation'; // To track page views on route changes

const GoogleAnalytics = ({ measurementId }) => {
  const pathname = usePathname();

  // Effect to send page_view events when the pathname changes
  useEffect(() => {
    if (!window.gtag || !measurementId) {
      return;
    }
    // Send page_view event to GA4
    window.gtag('config', measurementId, {
      page_path: pathname,
    });
  }, [pathname, measurementId]);


  if (!measurementId) {
    console.warn("GA4 Measurement ID is missing. Analytics will not be initialized.");
    return null; // Don't render anything if the ID is missing
  }

  return (
    <>
      {/* Google Analytics Global Site Tag (gtag.js) - Loads asynchronously */}
      <Script
        strategy="afterInteractive" // Load after the page becomes interactive
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      {/* Inline script to initialize gtag and set up the default configuration */}
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              page_path: window.location.pathname, // Send initial page view
            });
          `,
        }}
      />
    </>
  );
};

export default GoogleAnalytics;
