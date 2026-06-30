// lib/localStorageUtils.js (or utils/storage.js)

/**
 * Checks if localStorage is available and accessible.
 * @returns {boolean} True if localStorage is available, false otherwise.
 */
const isLocalStorageAvailable = () => {
    try {
      // Check if window and localStorage exist
      if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
        return false;
      }
      // Try accessing localStorage (might throw error in restricted environments like private Browse)
      const testKey = '__testLocalStorageAvailability__';
      localStorage.setItem(testKey, testKey);
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      console.warn("localStorage is not available:", e.message);
      return false;
    }
  };
  
  /**
   * Saves a value to localStorage associated with a key.
   * Handles JSON stringification for non-string values.
   * @param {string} key - The key under which to store the value.
   * @param {*} value - The value to store (can be string, number, boolean, object, array).
   */
  export const saveToLocalStorage = (key, value) => {
    if (!isLocalStorageAvailable()) {
      console.warn(`Attempted to save to localStorage ('${key}') but it's not available.`);
      return;
    }
  
    try {
      const serializedValue = typeof value === 'string' ? value : JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error(`Error saving item "${key}" to localStorage:`, error);
    }
  };
  
  /**
   * Retrieves a value from localStorage by key.
   * Handles JSON parsing for stored objects/arrays.
   * @param {string} key - The key of the item to retrieve.
   * @returns {*} The retrieved value (parsed if JSON), or null if not found or localStorage is unavailable.
   */
  export const getFromLocalStorage = (key) => {
    if (!isLocalStorageAvailable()) {
      // console.warn(`Attempted to get from localStorage ('${key}') but it's not available.`);
      return null; // Return null server-side or if unavailable
    }
  
    try {
      const serializedValue = localStorage.getItem(key);
      if (serializedValue === null) {
        return null; // Key doesn't exist
      }
  
      // Attempt to parse as JSON, fallback to returning the raw string if parsing fails
      try {
        return JSON.parse(serializedValue);
      } catch (e) {
        // Value was not a valid JSON string, return as is
        return serializedValue;
      }
    } catch (error) {
      console.error(`Error getting item "${key}" from localStorage:`, error);
      return null;
    }
  };
  
  /**
   * Removes an item from localStorage by key.
   * @param {string} key - The key of the item to remove.
   */
  export const removeFromLocalStorage = (key) => {
    if (!isLocalStorageAvailable()) {
      console.warn(`Attempted to remove from localStorage ('${key}') but it's not available.`);
      return;
    }
  
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing item "${key}" from localStorage:`, error);
    }
  };
  
  /**
   * Clears all items from localStorage. Use with caution.
   */
  export const clearLocalStorage = () => {
      if (!isLocalStorageAvailable()) {
          console.warn("Attempted to clear localStorage but it's not available.");
          return;
      }
      try {
          localStorage.clear();
      } catch (error) {
          console.error("Error clearing localStorage:", error);
      }
  };