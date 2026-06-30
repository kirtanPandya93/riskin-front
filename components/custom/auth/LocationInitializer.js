// app/components/LocationInitializer.jsx
"use client";

import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux'; // <<< Import useDispatch
import { getUserCountryFromIP } from '@/utils/locationUtils'; 
import { getFromLocalStorage, saveToLocalStorage } from '@/utils/localStorageUtils';
import { setUserCountryCode } from '@/app/lib/redux/features/ui/uiSlice';

const USER_COUNTRY_KEY = 'userCountryCode';

const LocationInitializer = () => {
  const dispatch = useDispatch(); // <<< Get dispatch function

  useEffect(() => {
    let isMounted = true; // Flag to prevent updates on unmounted component

    const fetchAndStoreCountry = async () => {
      // 1. Check localStorage first (for persistence across sessions)
      let storedCountryCode = getFromLocalStorage(USER_COUNTRY_KEY);
      
      // Check for legacy 'country' key if 'userCountryCode' not found
      if (!storedCountryCode) {
        storedCountryCode = getFromLocalStorage('country');
        // If found under old key, migrate to new key
        if (storedCountryCode) {
          saveToLocalStorage(USER_COUNTRY_KEY, storedCountryCode);
        }
      }

      if (storedCountryCode) {
        console.log('LocationInitializer: Found country in localStorage:', storedCountryCode);
        if (isMounted) {
          dispatch(setUserCountryCode(storedCountryCode)); // <<< Dispatch to Redux
        }
        return; // Exit if found in localStorage
      }

      try {
        console.log('LocationInitializer: Fetching country from IP...');
        const countryCode = await getUserCountryFromIP();
        console.log('LocationInitializer: Country code from IP:', countryCode);

        if (isMounted) {
          if (countryCode) {
            saveToLocalStorage(USER_COUNTRY_KEY, countryCode); // Save for next session
            dispatch(setUserCountryCode(countryCode));     // <<< Dispatch to Redux
            console.log('LocationInitializer: Saved country code to localStorage and Redux:', countryCode);
          } else {
            // Default to 'IN' if detection fails
            const defaultCountry = 'IN';
            console.log('LocationInitializer: No country detected, using default:', defaultCountry);
            saveToLocalStorage(USER_COUNTRY_KEY, defaultCountry);
            dispatch(setUserCountryCode(defaultCountry));
          }
        }
      } catch (error) {
        console.error("Error in fetchAndStoreCountry:", error);
        if (isMounted) {
          // Default to 'IN' on error
          const defaultCountry = 'IN';
          console.log('LocationInitializer: Error occurred, using default:', defaultCountry);
          saveToLocalStorage(USER_COUNTRY_KEY, defaultCountry);
          dispatch(setUserCountryCode(defaultCountry));
        }
      }
    };

    fetchAndStoreCountry();

    return () => {
      isMounted = false; // Cleanup
    };
  }, [dispatch]); // Add dispatch to dependency array

  return null; // This component doesn't render UI
};

export default LocationInitializer;
