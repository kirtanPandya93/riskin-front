
export const getUserCountryFromIP = async () => {
    const apiUrl = 'https://ipapi.co/json/'; // Returns JSON with location data
  
    try {
      // Make the request from the browser
      const response = await fetch(apiUrl, {
          method: 'GET',
          headers: {
              'Accept': 'application/json',
          }
      });
  
      if (!response.ok) {
        // Throw error with status text if response is not OK
        throw new Error(`Geolocation service failed: ${response.status} ${response.statusText}`);
      }
  
      const data = await response.json();
  
      // Check if the expected country code field exists
      if (data && data.country_code) {
          return data.country_code.toUpperCase(); // Return uppercase country code (e.g., "IN")
      } else {
          return null; // Country code not found in response
      }
    } catch (error) {
      console.error("Error fetching user country:", error);
      return null; // Return null on any error
    }
  };
  
  /**
   * Example function to get country-specific pricing based on code.
   * Replace this with your actual pricing logic (fetching from API, etc.)
   *
   * @param {string | null} countryCode - The 2-letter ISO country code.
   * @param {string} courseId - The ID of the course to get pricing for.
   * @returns {object | null} Pricing object { current, original?, currency } or null.
   */
  export const getPricingForCountry = (countryCode, courseId) => {
      if (countryCode === 'IN') {
          // Example: Different price for India
          if (courseId === 'frm1-course') return { current: 25000, original: 35000, currency: 'INR' };
          if (courseId === 'frm1-live') return { current: 45000, currency: 'INR' };
          return { current: 15000, currency: 'INR' }; // Default INR price
      } else if (countryCode === 'US') {
          // Example: Different price for US
           if (courseId === 'frm1-course') return { current: 499, original: 599, currency: 'USD' };
           if (courseId === 'frm1-live') return { current: 799, currency: 'USD' };
          return { current: 299, currency: 'USD' }; // Default USD price
      } else {
           // Default international pricing (e.g., USD)
           if (courseId === 'frm1-course') return { current: 499, original: 599, currency: 'USD' };
           if (courseId === 'frm1-live') return { current: 799, currency: 'USD' };
          return { current: 299, currency: 'USD' }; // Default USD price
      }
      // --- END DUMMY LOGIC ---
  };
  