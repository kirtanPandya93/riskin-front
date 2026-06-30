/**
 * Utility to add cache busting to image URLs
 * This helps force browsers to reload images when they're updated
 */

/**
 * Add a version query parameter to image URLs to bust cache
 * @param {string} url - The image URL
 * @param {string|number} version - Optional version string/number (defaults to timestamp)
 * @returns {string} - URL with cache busting parameter
 */
export const addCacheBuster = (url, version = null) => {
    if (!url || typeof url !== 'string') {
        return url;
    }
    
    // Skip if it's an external URL or data URL
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
        return url;
    }
    
    // Skip if it already has query parameters (to avoid duplicates)
    if (url.includes('?v=') || url.includes('&v=')) {
        return url;
    }
    
    // Use provided version or current date for cache busting
    const cacheBuster = version || new Date().getDate(); // Changes daily
    const separator = url.includes('?') ? '&' : '?';
    
    return `${url}${separator}v=${cacheBuster}`;
};

/**
 * Get image URL with automatic cache busting
 * @param {string} path - The image path
 * @returns {string} - Full URL with cache busting
 */
export const getImageWithCacheBuster = (path) => {
    if (!path) return path;
    
    // For production, add cache buster
    if (process.env.NODE_ENV === 'production') {
        return addCacheBuster(path);
    }
    
    return path;
};