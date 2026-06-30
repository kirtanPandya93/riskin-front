// plugins/LinkPluginHelper.js

// Improved URL validation function
export const validateUrl = (url) => {
    if (!url || typeof url !== 'string') return false;
    
    // Allow various URL formats
    const patterns = [
        /^https?:\/\//i,           // http:// or https://
        /^mailto:/i,               // mailto: links
        /^tel:/i,                  // tel: links
        /^#/,                      // anchor links
        /^\//,                     // relative paths starting with /
        /^[a-zA-Z0-9-_]+\.[a-zA-Z]{2,}/  // domain names without protocol
    ];
    
    return patterns.some(pattern => pattern.test(url.trim()));
};