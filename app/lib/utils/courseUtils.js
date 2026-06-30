// app/lib/utils/courseUtils.js
import { COURSE_STATUS, COURSE_LEVELS, PRICE_TYPES, LESSON_TYPES } from '../constants/courseConstants';

// Generate slug from title
export const generateSlug = (title) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
};

// Calculate course duration
export const calculateCourseDuration = (modules) => {
    if (!modules || modules.length === 0) return 0;
    
    let totalMinutes = 0;
    modules.forEach(module => {
        if (module.lessons) {
            module.lessons.forEach(lesson => {
                if (lesson.duration) {
                    // Parse duration string (e.g., "15 minutes", "1.5 hours")
                    const duration = parseDuration(lesson.duration);
                    totalMinutes += duration;
                }
            });
        }
    });
    
    return totalMinutes;
};

// Parse duration string to minutes
export const parseDuration = (durationStr) => {
    if (!durationStr || typeof durationStr !== 'string') return 0;
    
    const match = durationStr.match(/(\d+(?:\.\d+)?)\s*(hours?|minutes?|mins?|hrs?)/i);
    if (!match) return 0;
    
    const value = parseFloat(match[1]);
    const unit = match[2].toLowerCase();
    
    if (unit.startsWith('h')) {
        return value * 60;
    }
    return value;
};

// Format duration in minutes to readable string
export const formatDuration = (minutes) => {
    if (!minutes || minutes === 0) return '0 minutes';
    
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours === 0) {
        return `${mins} minute${mins !== 1 ? 's' : ''}`;
    } else if (mins === 0) {
        return `${hours} hour${hours !== 1 ? 's' : ''}`;
    } else {
        return `${hours} hour${hours !== 1 ? 's' : ''} ${mins} minute${mins !== 1 ? 's' : ''}`;
    }
};

// Calculate total lessons
export const calculateTotalLessons = (modules) => {
    if (!modules || modules.length === 0) return 0;
    
    return modules.reduce((total, module) => {
        return total + (module.lessons ? module.lessons.length : 0);
    }, 0);
};

// Calculate lessons by type
export const calculateLessonsByType = (modules) => {
    const counts = {
        [LESSON_TYPES.VIDEO]: 0,
        [LESSON_TYPES.TEXT]: 0,
        [LESSON_TYPES.QUIZ]: 0,
        [LESSON_TYPES.ASSIGNMENT]: 0,
        [LESSON_TYPES.LIVE_SESSION]: 0,
        [LESSON_TYPES.RESOURCE]: 0
    };
    
    if (!modules) return counts;
    
    modules.forEach(module => {
        if (module.lessons) {
            module.lessons.forEach(lesson => {
                if (counts.hasOwnProperty(lesson.type)) {
                    counts[lesson.type]++;
                }
            });
        }
    });
    
    return counts;
};

// Get status color classes
export const getStatusColor = (status) => {
    switch (status) {
        case COURSE_STATUS.PUBLISHED:
            return 'bg-green-100 text-green-800 border-green-200';
        case COURSE_STATUS.DRAFT:
            return 'bg-gray-100 text-gray-800 border-gray-200';
        case COURSE_STATUS.ARCHIVED:
            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};

// Get level color classes
export const getLevelColor = (level) => {
    switch (level) {
        case COURSE_LEVELS.BEGINNER:
            return 'bg-green-100 text-green-800';
        case COURSE_LEVELS.INTERMEDIATE:
            return 'bg-yellow-100 text-yellow-800';
        case COURSE_LEVELS.EXPERT:
            return 'bg-red-100 text-red-800';
        case COURSE_LEVELS.ALL_LEVELS:
            return 'bg-blue-100 text-blue-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

// Get lesson type icon and color
export const getLessonTypeInfo = (type) => {
    switch (type) {
        case LESSON_TYPES.VIDEO:
            return { icon: 'PiVideo', color: 'text-blue-500' };
        case LESSON_TYPES.TEXT:
            return { icon: 'PiTextT', color: 'text-gray-500' };
        case LESSON_TYPES.QUIZ:
            return { icon: 'PiQuestion', color: 'text-green-500' };
        case LESSON_TYPES.ASSIGNMENT:
            return { icon: 'PiNotebook', color: 'text-purple-500' };
        case LESSON_TYPES.LIVE_SESSION:
            return { icon: 'PiVideoConference', color: 'text-red-500' };
        case LESSON_TYPES.RESOURCE:
            return { icon: 'PiFile', color: 'text-orange-500' };
        default:
            return { icon: 'PiFile', color: 'text-gray-500' };
    }
};

// Calculate discount percentage
export const calculateDiscountPercentage = (originalPrice, discountedPrice) => {
    if (!originalPrice || originalPrice <= 0 || !discountedPrice) return 0;
    if (discountedPrice >= originalPrice) return 0;
    
    return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
};

// Format price with currency
export const formatPrice = (amount, currency = 'INR') => {
    const currencySymbols = {
        INR: '₹',
        USD: '$',
        EUR: '€',
        GBP: '£'
    };
    
    const symbol = currencySymbols[currency] || currency;
    return `${symbol}${amount.toLocaleString()}`;
};

// Validate course data before submission
export const validateCourseData = (courseData) => {
    const errors = {};
    
    // Basic info validation
    if (!courseData.title?.trim()) {
        errors.title = 'Course title is required';
    }
    
    if (!courseData.description?.trim()) {
        errors.description = 'Course description is required';
    }
    
    if (!courseData.categories || courseData.categories.length === 0) {
        errors.categories = 'At least one category is required';
    }
    
    // Curriculum validation
    if (!courseData.curriculum || courseData.curriculum.length === 0) {
        errors.curriculum = 'At least one module is required';
    } else {
        courseData.curriculum.forEach((module, moduleIndex) => {
            if (!module.title?.trim()) {
                errors[`module_${moduleIndex}_title`] = 'Module title is required';
            }
            
            if (!module.lessons || module.lessons.length === 0) {
                errors[`module_${moduleIndex}_lessons`] = 'At least one lesson is required';
            }
        });
    }
    
    // Pricing validation
    if (!courseData.pricing.isFree) {
        if (!courseData.pricing.price || courseData.pricing.price <= 0) {
            errors.price = 'Price must be greater than 0';
        }
        
        if (courseData.pricing.discountedPrice && courseData.pricing.discountedPrice >= courseData.pricing.price) {
            errors.discountedPrice = 'Discounted price must be less than original price';
        }
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

// Transform course data for API submission
export const transformCourseDataForAPI = (formData) => {
    return {
        // Basic info
        title: formData.basicInfo.title,
        slug: formData.basicInfo.slug || generateSlug(formData.basicInfo.title),
        description: formData.basicInfo.description,
        shortDescription: formData.basicInfo.shortDescription,
        categories: formData.basicInfo.categories,
        tags: formData.basicInfo.tags,
        level: formData.basicInfo.level,
        language: formData.basicInfo.language,
        thumbnail: formData.basicInfo.thumbnail,
        previewVideo: formData.basicInfo.previewVideo,
        
        // Curriculum
        curriculum: formData.curriculum,
        
        // Pricing
        price: {
            priceType: formData.pricing.isFree ? PRICE_TYPES.FREE : PRICE_TYPES.PAID,
            original: formData.pricing.price,
            current: formData.pricing.discountedPrice || formData.pricing.price,
            currency: formData.pricing.currency
        },
        
        // Settings
        status: formData.settings.status,
        enrollmentLimit: formData.settings.enrollmentLimit,
        enrollmentStartDate: formData.settings.enrollmentStartDate,
        enrollmentEndDate: formData.settings.enrollmentEndDate,
        certificateEnabled: formData.settings.certificateEnabled,
        passingScore: formData.settings.passingScore,
        validityPeriod: formData.settings.validityPeriod,
        
        // SEO
        seo: formData.seo,
        
        // Calculate derived fields
        duration: calculateCourseDuration(formData.curriculum),
        totalLessons: calculateTotalLessons(formData.curriculum),
        lessonTypes: calculateLessonsByType(formData.curriculum)
    };
};

// Get course completion percentage
export const getCompletionPercentage = (completedLessons, totalLessons) => {
    if (!totalLessons || totalLessons === 0) return 0;
    return Math.round((completedLessons / totalLessons) * 100);
};

// Check if course is accessible
export const isCourseAccessible = (course, userEnrollment) => {
    // Check if course is published
    if (course.status !== COURSE_STATUS.PUBLISHED) {
        return { accessible: false, reason: 'Course is not published' };
    }
    
    // Check enrollment dates
    const now = new Date();
    if (course.enrollmentStartDate && new Date(course.enrollmentStartDate) > now) {
        return { accessible: false, reason: 'Enrollment has not started yet' };
    }
    
    if (course.enrollmentEndDate && new Date(course.enrollmentEndDate) < now) {
        return { accessible: false, reason: 'Enrollment has ended' };
    }
    
    // Check if user is enrolled (for paid courses)
    if (course.price.priceType === PRICE_TYPES.PAID && !userEnrollment) {
        return { accessible: false, reason: 'Enrollment required' };
    }
    
    // Check validity period
    if (userEnrollment && course.validityPeriod) {
        const enrollmentDate = new Date(userEnrollment.enrolledAt);
        const validityEndDate = calculateValidityEndDate(enrollmentDate, course.validityPeriod);
        
        if (validityEndDate < now) {
            return { accessible: false, reason: 'Course validity has expired' };
        }
    }
    
    return { accessible: true };
};

// Calculate validity end date
export const calculateValidityEndDate = (startDate, validityPeriod) => {
    const date = new Date(startDate);
    
    switch (validityPeriod.unit) {
        case 'days':
            date.setDate(date.getDate() + validityPeriod.value);
            break;
        case 'months':
            date.setMonth(date.getMonth() + validityPeriod.value);
            break;
        case 'years':
            date.setFullYear(date.getFullYear() + validityPeriod.value);
            break;
        case 'lifetime':
            // Set to a very far future date
            date.setFullYear(date.getFullYear() + 100);
            break;
    }
    
    return date;
};