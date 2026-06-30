// app/lib/constants/courseConstants.js

export const COURSE_STATUS = {
    DRAFT: 'Draft',
    PUBLISHED: 'Published',
    ARCHIVED: 'Archived'
};

export const COURSE_LEVELS = {
    BEGINNER: 'Beginner',
    INTERMEDIATE: 'Intermediate',
    EXPERT: 'Expert',
    ALL_LEVELS: 'All Levels'
};

export const COURSE_LANGUAGES = {
    ENGLISH: 'English',
    HINDI: 'Hindi',
    HINGLISH: 'Hinglish'
};

export const LESSON_TYPES = {
    VIDEO: 'video',
    TEXT: 'text',
    QUIZ: 'quiz',
    ASSIGNMENT: 'assignment',
    LIVE_SESSION: 'live_session',
    RESOURCE: 'resource'
};

export const PRODUCT_TYPES = {
    SELF_PACED: 'Self-Paced Course',
    LIVE_PROGRAM: 'Live Program',
    HYBRID: 'Hybrid Course'
};

export const PRICE_TYPES = {
    FREE: 'Free',
    PAID: 'Paid'
};

export const VALIDITY_UNITS = {
    DAYS: 'days',
    MONTHS: 'months',
    YEARS: 'years',
    LIFETIME: 'lifetime'
};

export const CURRENCIES = {
    INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    USD: { code: 'USD', symbol: '$', name: 'US Dollar' },
    EUR: { code: 'EUR', symbol: '€', name: 'Euro' },
    GBP: { code: 'GBP', symbol: '£', name: 'British Pound' }
};

export const COURSE_CATEGORIES = [
    { value: 'credit-risk', label: 'Credit Risk' },
    { value: 'market-risk', label: 'Market Risk' },
    { value: 'operational-risk', label: 'Operational Risk' },
    { value: 'financial-modeling', label: 'Financial Modeling' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'frm-prep', label: 'FRM Preparation' },
    { value: 'cfa-prep', label: 'CFA Preparation' },
    { value: 'investment-banking', label: 'Investment Banking' },
    { value: 'risk-management', label: 'Risk Management' },
    { value: 'quantitative-finance', label: 'Quantitative Finance' }
];

export const CERTIFICATE_TEMPLATES = {
    DEFAULT: 'default',
    PROFESSIONAL: 'professional',
    ACADEMIC: 'academic',
    CUSTOM: 'custom'
};

export const VIDEO_PROVIDERS = {
    VIMEO: 'vimeo',
    YOUTUBE: 'youtube',
    CUSTOM: 'custom',
    AWS: 'aws'
};

export const FILE_TYPES = {
    VIDEO: {
        extensions: ['.mp4', '.webm', '.mov'],
        mimeTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
        maxSize: 2 * 1024 * 1024 * 1024 // 2GB
    },
    IMAGE: {
        extensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
        mimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
        maxSize: 10 * 1024 * 1024 // 10MB
    },
    DOCUMENT: {
        extensions: ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx'],
        mimeTypes: [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.ms-powerpoint',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation'
        ],
        maxSize: 50 * 1024 * 1024 // 50MB
    }
};

export const SORT_OPTIONS = [
    { value: 'createdAt_desc', label: 'Newest First' },
    { value: 'createdAt_asc', label: 'Oldest First' },
    { value: 'title_asc', label: 'Title (A-Z)' },
    { value: 'title_desc', label: 'Title (Z-A)' },
    { value: 'enrollmentCount_desc', label: 'Most Popular' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' }
];

export const BULK_ACTIONS = {
    PUBLISH: 'publish',
    UNPUBLISH: 'unpublish',
    ARCHIVE: 'archive',
    DELETE: 'delete',
    UPDATE_PRICE: 'update_price',
    UPDATE_CATEGORY: 'update_category'
};

export const DEFAULT_COURSE_FEATURES = [
    'Lifetime access to course content',
    'Certificate of completion',
    'Downloadable resources',
    'Access on mobile and desktop',
    'Regular content updates'
];

export const ACCESS_TYPES = {
    LIFETIME: 'lifetime',
    LIMITED: 'limited',
    SUBSCRIPTION: 'subscription'
};