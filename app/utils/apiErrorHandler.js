// API Error Handler Utility
// Centralized error handling for API responses

import { toast } from 'react-hot-toast';

/**
 * Standard error codes and their user-friendly messages
 */
const ERROR_MESSAGES = {
    // Authentication errors
    UNAUTHORIZED: 'Please login to continue',
    TOKEN_EXPIRED: 'Your session has expired. Please login again',
    INVALID_TOKEN: 'Invalid authentication. Please login again',
    
    // Authorization errors
    FORBIDDEN: 'You do not have permission to perform this action',
    NOT_ENROLLED: 'You are not enrolled in this course',
    ENROLLMENT_REQUIRED: 'Please enroll in the course to access this content',
    
    // Resource errors
    NOT_FOUND: 'The requested resource was not found',
    MODULE_NOT_FOUND: 'Module not found',
    TEST_NOT_FOUND: 'Test not found',
    COURSE_NOT_FOUND: 'Course not found',
    
    // Test specific errors
    MAX_ATTEMPTS_EXCEEDED: 'Maximum attempts exceeded',
    TEST_ALREADY_STARTED: 'Test session already active',
    TEST_EXPIRED: 'Test time limit exceeded',
    INVALID_ANSWER_FORMAT: 'Invalid answer format',
    MODULE_LOCKED: 'Module prerequisites not met',
    TEST_NOT_AVAILABLE: 'Test is not available at this time',
    
    // Validation errors
    INVALID_REQUEST: 'Invalid request. Please check your input',
    MISSING_REQUIRED_FIELDS: 'Please fill in all required fields',
    INVALID_DATA_FORMAT: 'Invalid data format',
    
    // Server errors
    INTERNAL_SERVER_ERROR: 'Server error. Please try again later',
    SERVICE_UNAVAILABLE: 'Service temporarily unavailable',
    TIMEOUT: 'Request timed out. Please try again',
    
    // Network errors
    NETWORK_ERROR: 'Network error. Please check your connection',
    CONNECTION_LOST: 'Connection lost. Please check your internet',
    
    // Default
    UNKNOWN_ERROR: 'An unexpected error occurred. Please try again'
};

/**
 * Parse API error response and return user-friendly message
 * @param {Error} error - Error object from API call
 * @returns {Object} Parsed error with message and code
 */
export const parseApiError = (error) => {
    // Check if error has response from server
    if (error?.response) {
        const { status, data } = error.response;
        
        // Extract error message from response
        const errorMessage = data?.message || data?.error || data?.msg;
        const errorCode = data?.code || data?.errorCode;
        
        // Handle specific status codes
        switch (status) {
            case 400:
                return {
                    message: errorMessage || ERROR_MESSAGES.INVALID_REQUEST,
                    code: errorCode || 'BAD_REQUEST',
                    status
                };
                
            case 401:
                return {
                    message: errorMessage || ERROR_MESSAGES.UNAUTHORIZED,
                    code: errorCode || 'UNAUTHORIZED',
                    status,
                    requiresAuth: true
                };
                
            case 403:
                if (errorMessage?.includes('enrolled')) {
                    return {
                        message: ERROR_MESSAGES.NOT_ENROLLED,
                        code: 'NOT_ENROLLED',
                        status
                    };
                }
                return {
                    message: errorMessage || ERROR_MESSAGES.FORBIDDEN,
                    code: errorCode || 'FORBIDDEN',
                    status
                };
                
            case 404:
                return {
                    message: errorMessage || ERROR_MESSAGES.NOT_FOUND,
                    code: errorCode || 'NOT_FOUND',
                    status
                };
                
            case 409:
                return {
                    message: errorMessage || 'Conflict. Resource already exists',
                    code: errorCode || 'CONFLICT',
                    status
                };
                
            case 429:
                return {
                    message: 'Too many requests. Please slow down',
                    code: 'RATE_LIMIT_EXCEEDED',
                    status
                };
                
            case 500:
                return {
                    message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
                    code: 'INTERNAL_SERVER_ERROR',
                    status
                };
                
            case 503:
                return {
                    message: ERROR_MESSAGES.SERVICE_UNAVAILABLE,
                    code: 'SERVICE_UNAVAILABLE',
                    status
                };
                
            default:
                return {
                    message: errorMessage || ERROR_MESSAGES.UNKNOWN_ERROR,
                    code: errorCode || 'UNKNOWN',
                    status
                };
        }
    }
    
    // Handle network errors
    if (error?.request) {
        return {
            message: ERROR_MESSAGES.NETWORK_ERROR,
            code: 'NETWORK_ERROR',
            isNetworkError: true
        };
    }
    
    // Handle client-side errors
    if (error?.message) {
        return {
            message: error.message,
            code: 'CLIENT_ERROR'
        };
    }
    
    // Default error
    return {
        message: ERROR_MESSAGES.UNKNOWN_ERROR,
        code: 'UNKNOWN'
    };
};

/**
 * Handle API error with toast notification
 * @param {Error} error - Error object
 * @param {Object} options - Options for error handling
 * @returns {Object} Parsed error
 */
export const handleApiError = (error, options = {}) => {
    const {
        showToast = true,
        customMessage = null,
        onUnauthorized = null,
        onNetworkError = null,
        silent = false
    } = options;
    
    const parsedError = parseApiError(error);
    
    // Handle unauthorized errors
    if (parsedError.requiresAuth && onUnauthorized) {
        onUnauthorized();
    }
    
    // Handle network errors
    if (parsedError.isNetworkError && onNetworkError) {
        onNetworkError();
    }
    
    // Show toast notification
    if (showToast && !silent) {
        const message = customMessage || parsedError.message;
        toast.error(message, {
            duration: 4000,
            position: 'top-right'
        });
    }
    
    // Log error in development
    if (process.env.NODE_ENV === 'development') {
        console.error('API Error:', {
            original: error,
            parsed: parsedError
        });
    }
    
    return parsedError;
};

/**
 * Create error handler for specific context
 * @param {String} context - Context name (e.g., 'test', 'course')
 * @returns {Function} Context-specific error handler
 */
export const createContextErrorHandler = (context) => {
    const contextMessages = {
        test: {
            MAX_ATTEMPTS: 'You have reached the maximum number of attempts for this test',
            ALREADY_SUBMITTED: 'This test has already been submitted',
            NOT_STARTED: 'Please start the test first',
            TIME_EXPIRED: 'Test time has expired'
        },
        course: {
            NOT_ENROLLED: 'Please enroll in this course to continue',
            EXPIRED: 'Your course access has expired',
            LOCKED: 'This content is locked. Complete previous modules first'
        },
        enrollment: {
            ALREADY_ENROLLED: 'You are already enrolled in this course',
            PAYMENT_REQUIRED: 'Payment is required to enroll in this course',
            FULL: 'This course is full'
        }
    };
    
    return (error, options = {}) => {
        const parsedError = parseApiError(error);
        
        // Check for context-specific messages
        const contextMsg = contextMessages[context]?.[parsedError.code];
        if (contextMsg) {
            parsedError.message = contextMsg;
        }
        
        return handleApiError(error, {
            ...options,
            customMessage: parsedError.message
        });
    };
};

/**
 * Retry failed API call
 * @param {Function} apiCall - API call function
 * @param {Number} maxRetries - Maximum retry attempts
 * @param {Number} delay - Delay between retries in ms
 * @returns {Promise} API call result
 */
export const retryApiCall = async (apiCall, maxRetries = 3, delay = 1000) => {
    let lastError;
    
    for (let i = 0; i < maxRetries; i++) {
        try {
            return await apiCall();
        } catch (error) {
            lastError = error;
            const parsedError = parseApiError(error);
            
            // Don't retry on client errors (4xx)
            if (parsedError.status >= 400 && parsedError.status < 500) {
                throw error;
            }
            
            // Wait before retrying
            if (i < maxRetries - 1) {
                await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
            }
        }
    }
    
    throw lastError;
};

/**
 * Format validation errors from server
 * @param {Object} errors - Validation errors object
 * @returns {Array} Formatted error messages
 */
export const formatValidationErrors = (errors) => {
    if (!errors) return [];
    
    if (Array.isArray(errors)) {
        return errors;
    }
    
    if (typeof errors === 'object') {
        return Object.entries(errors).map(([field, message]) => {
            if (Array.isArray(message)) {
                return `${field}: ${message.join(', ')}`;
            }
            return `${field}: ${message}`;
        });
    }
    
    return [errors.toString()];
};

/**
 * Check if error is retryable
 * @param {Error} error - Error object
 * @returns {Boolean} Whether error is retryable
 */
export const isRetryableError = (error) => {
    const parsedError = parseApiError(error);
    
    // Network errors are retryable
    if (parsedError.isNetworkError) return true;
    
    // 5xx errors are retryable
    if (parsedError.status >= 500) return true;
    
    // Rate limit errors might be retryable after delay
    if (parsedError.status === 429) return true;
    
    // Timeout errors are retryable
    if (parsedError.code === 'TIMEOUT') return true;
    
    return false;
};

export default {
    parseApiError,
    handleApiError,
    createContextErrorHandler,
    retryApiCall,
    formatValidationErrors,
    isRetryableError,
    ERROR_MESSAGES
};