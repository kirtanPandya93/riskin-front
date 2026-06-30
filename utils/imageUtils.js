
/**
 * Converts a Google Drive file sharing URL to a direct embeddable image link.
 * If the URL is already a direct link, a non-Google Drive URL, or a local path,
 * it returns the original URL.
 *
 * @param {string} urlString - The URL of the Google Drive file or any image URL.
 * @param {string} [fallbackImageUrl='https://placehold.co/600x400/CCCCCC/FFFFFF?text=Invalid+Link'] - Fallback image if conversion fails for a GDrive link.
 * @returns {string} The direct embeddable image URL or the original URL.
 */
export const convertToDirectGoogleDriveImageUrl = (urlString, fallbackImageUrl = 'https://placehold.co/600x400/CCCCCC/FFFFFF?text=Image+Error') => {
    if (!urlString || typeof urlString !== 'string') {
        console.warn('ConvertToDirectGoogleDriveImageUrl: Input URL is invalid, returning fallback.');
        return fallbackImageUrl;
    }

    // Check if it's already a direct Google Drive embed link
    if (urlString.startsWith('https://drive.google.com/uc?export=view&id=')) {
        return urlString;
    }

    // Regex to capture the FILE_ID from various Google Drive sharing URL formats
    // Handles /file/d/FILE_ID/view... and /open?id=FILE_ID
    const googleDriveFileIdRegex = /drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]{25,})/;
    const match = urlString.match(googleDriveFileIdRegex);

    if (match && match[1]) {
        const fileId = match[1];
        return `https://drive.google.com/uc?export=view&id=${fileId}`;
    }

    // If it's not a convertible Google Drive link, but looks like a general URL or local path, return it as is.
    if (urlString.startsWith('http') || urlString.startsWith('https') || urlString.startsWith('/')) {
        return urlString;
    }
    
    // If it's not a recognized Google Drive link pattern and not a standard URL/path,
    // it might be an identifier meant for another system (like your teamImageHelper).
    // In this universal converter, if it doesn't match GDrive patterns, we'll assume it's either
    // already a direct link (handled above) or not a GDrive link to be converted.
    // For safety, if it doesn't match any known pattern and isn't a direct URL, return fallback.
    // However, since this function is specifically for GDrive conversion,
    // if it's not a GDrive link, it should ideally just return the original string if it's a valid URL.
    // The check `urlString.startsWith('http')` already covers other valid URLs.
    // If it's neither a GDrive link nor a general URL, it's likely an invalid input for image display.
    console.warn(`ConvertToDirectGoogleDriveImageUrl: URL "${urlString}" is not a recognized Google Drive link for conversion and not a direct image URL. Returning original or fallback.`);
    // If the original string might be a local placeholder or some other identifier, returning it as is might be desired.
    // For this function's specific purpose, if it's not a GDrive link to convert, and not already a direct URL,
    // it's safer to return a fallback or the original if it's a valid image path.
    // The current logic returns original if it starts with http or /, otherwise the fallback.
    return fallbackImageUrl;
};

// Example Usage (you can test this in your browser console or a component):
/*
const urlsToTest = [
  "https://drive.google.com/file/d/1vX53hJj99tavmpar7nD8v1VEQSyZ6fIu/view?usp=sharing",
  "https://drive.google.com/file/d/1vX53hJj99tavmpar7nD8v1VEQSyZ6fIu/view?usp=drive_link",
  "https://drive.google.com/uc?export=view&id=1vX53hJj99tavmpar7nD8v1VEQSyZ6fIu", // Already correct
  "https://drive.google.com/open?id=1vX53hJj99tavmpar7nD8v1VEQSyZ6fIu",
  "https://www.example.com/some/other/image.jpg", // Non-Google Drive URL
  "/images/local-image.png", // Local path
  "1vX53hJj99tavmpar7nD8v1VEQSyZ6fIu", // Just an ID (this function won't convert it unless it's part of a GDrive URL pattern)
  "invalid-url-string"
];

urlsToTest.forEach(url => {
  console.log(`Original: ${url} \nConverted: ${convertToDirectGoogleDriveImageUrl(url)}\n---`);
});
*/
