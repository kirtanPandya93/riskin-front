// app/lib/redux/features/courses/coursesSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    // Current editing course
    currentCourse: null,
    
    // Form state for multi-step creation
    courseFormData: {
        basicInfo: {
            title: '',
            slug: '',
            description: '',
            shortDescription: '',
            categories: [],
            tags: [],
            level: 'Beginner',
            language: 'English',
            thumbnail: '',
            previewVideo: '',
        },
        curriculum: [],
        pricing: {
            isFree: true,
            price: 0,
            discountedPrice: 0,
            currency: 'INR',
        },
        settings: {
            status: 'Draft',
            enrollmentLimit: null,
            enrollmentStartDate: null,
            enrollmentEndDate: null,
            certificateEnabled: false,
            passingScore: 70,
            validityPeriod: {
                value: 12,
                unit: 'months'
            }
        },
        seo: {
            metaTitle: '',
            metaDescription: '',
            metaKeywords: ''
        }
    },
    
    // UI state
    activeTab: 'basicInfo',
    isSaving: false,
    saveError: null,
    
    // Media manager state
    selectedMedia: [],
    mediaType: 'all',
    
    // Filters for course listing
    filters: {
        search: '',
        category: '',
        level: '',
        priceType: '',
        status: '',
        sortBy: 'createdAt',
        sortOrder: 'desc'
    },
    
    // Selected courses for bulk operations
    selectedCourses: [],
};

const coursesSlice = createSlice({
    name: 'courses',
    initialState,
    reducers: {
        // Form data management
        updateBasicInfo: (state, action) => {
            state.courseFormData.basicInfo = {
                ...state.courseFormData.basicInfo,
                ...action.payload
            };
        },
        
        updateCurriculum: (state, action) => {
            state.courseFormData.curriculum = action.payload;
        },
        
        updatePricing: (state, action) => {
            state.courseFormData.pricing = {
                ...state.courseFormData.pricing,
                ...action.payload
            };
        },
        
        updateSettings: (state, action) => {
            state.courseFormData.settings = {
                ...state.courseFormData.settings,
                ...action.payload
            };
        },
        
        updateSeo: (state, action) => {
            state.courseFormData.seo = {
                ...state.courseFormData.seo,
                ...action.payload
            };
        },
        
        // Reset form data
        resetCourseForm: (state) => {
            state.courseFormData = initialState.courseFormData;
            state.activeTab = 'basicInfo';
        },
        
        // Load course data for editing
        loadCourseForEdit: (state, action) => {
            const course = action.payload;
            state.currentCourse = course;
            
            // Map course data to form structure
            state.courseFormData = {
                basicInfo: {
                    title: course.title || '',
                    slug: course.slug || '',
                    description: course.description || '',
                    shortDescription: course.shortDescription || '',
                    categories: course.categories || [],
                    tags: course.tags || [],
                    level: course.level || 'Beginner',
                    language: course.language || 'English',
                    thumbnail: course.thumbnail || '',
                    previewVideo: course.previewVideo || '',
                },
                curriculum: course.curriculum || [],
                pricing: {
                    isFree: course.price?.priceType === 'Free',
                    price: course.price?.original || 0,
                    discountedPrice: course.price?.current || 0,
                    currency: course.price?.currency || 'INR',
                },
                settings: {
                    status: course.status || 'Draft',
                    enrollmentLimit: course.enrollmentLimit || null,
                    enrollmentStartDate: course.enrollmentStartDate || null,
                    enrollmentEndDate: course.enrollmentEndDate || null,
                    certificateEnabled: course.certificateEnabled || false,
                    passingScore: course.passingScore || 70,
                    validityPeriod: course.validityPeriod || {
                        value: 12,
                        unit: 'months'
                    }
                },
                seo: {
                    metaTitle: course.seo?.metaTitle || '',
                    metaDescription: course.seo?.metaDescription || '',
                    metaKeywords: course.seo?.metaKeywords || ''
                }
            };
        },
        
        // UI state management
        setActiveTab: (state, action) => {
            state.activeTab = action.payload;
        },
        
        setSaving: (state, action) => {
            state.isSaving = action.payload;
        },
        
        setSaveError: (state, action) => {
            state.saveError = action.payload;
        },
        
        // Media management
        setSelectedMedia: (state, action) => {
            state.selectedMedia = action.payload;
        },
        
        addSelectedMedia: (state, action) => {
            state.selectedMedia.push(action.payload);
        },
        
        removeSelectedMedia: (state, action) => {
            state.selectedMedia = state.selectedMedia.filter(
                media => media.id !== action.payload
            );
        },
        
        setMediaType: (state, action) => {
            state.mediaType = action.payload;
        },
        
        // Filter management
        updateFilters: (state, action) => {
            state.filters = {
                ...state.filters,
                ...action.payload
            };
        },
        
        resetFilters: (state) => {
            state.filters = initialState.filters;
        },
        
        // Bulk operations
        setSelectedCourses: (state, action) => {
            state.selectedCourses = action.payload;
        },
        
        toggleCourseSelection: (state, action) => {
            const courseId = action.payload;
            const index = state.selectedCourses.indexOf(courseId);
            
            if (index > -1) {
                state.selectedCourses.splice(index, 1);
            } else {
                state.selectedCourses.push(courseId);
            }
        },
        
        clearSelectedCourses: (state) => {
            state.selectedCourses = [];
        },
        
        // Module management helpers
        addModule: (state, action) => {
            state.courseFormData.curriculum.push({
                id: Date.now().toString(),
                title: 'New Module',
                description: '',
                order: state.courseFormData.curriculum.length + 1,
                lessons: []
            });
        },
        
        updateModule: (state, action) => {
            const { moduleId, updates } = action.payload;
            const moduleIndex = state.courseFormData.curriculum.findIndex(
                m => m.id === moduleId
            );
            
            if (moduleIndex > -1) {
                state.courseFormData.curriculum[moduleIndex] = {
                    ...state.courseFormData.curriculum[moduleIndex],
                    ...updates
                };
            }
        },
        
        removeModule: (state, action) => {
            state.courseFormData.curriculum = state.courseFormData.curriculum.filter(
                m => m.id !== action.payload
            );
            
            // Update order numbers
            state.courseFormData.curriculum.forEach((module, index) => {
                module.order = index + 1;
            });
        },
        
        reorderModules: (state, action) => {
            const { sourceIndex, destinationIndex } = action.payload;
            const [removed] = state.courseFormData.curriculum.splice(sourceIndex, 1);
            state.courseFormData.curriculum.splice(destinationIndex, 0, removed);
            
            // Update order numbers
            state.courseFormData.curriculum.forEach((module, index) => {
                module.order = index + 1;
            });
        },
        
        // Lesson management helpers
        addLesson: (state, action) => {
            const { moduleId, lesson } = action.payload;
            // const module = state.courseFormData.curriculum.find(m => m.id === moduleId);
            
            // if (module) {
            //     module.lessons.push({
            //         id: Date.now().toString(),
            //         title: 'New Lesson',
            //         type: 'video',
            //         order: module.lessons.length + 1,
            //         ...lesson
            //     });
            // }
        },
        
        updateLesson: (state, action) => {
            const { moduleId, lessonId, updates } = action.payload;
            // const module = state.courseFormData.curriculum.find(m => m.id === moduleId);
            
            // if (module) {
            //     const lessonIndex = module.lessons.findIndex(l => l.id === lessonId);
            //     if (lessonIndex > -1) {
            //         module.lessons[lessonIndex] = {
            //             ...module.lessons[lessonIndex],
            //             ...updates
            //         };
            //     }
            // }
        },
        
        removeLesson: (state, action) => {
            const { moduleId, lessonId } = action.payload;
            // const module = state.courseFormData.curriculum.find(m => m.id === moduleId);
            
            // if (module) {
            //     module.lessons = module.lessons.filter(l => l.id !== lessonId);
                
            //     // Update order numbers
            //     module.lessons.forEach((lesson, index) => {
            //         lesson.order = index + 1;
            //     });
            // }
        },
    },
});

export const {
    // Form data actions
    updateBasicInfo,
    updateCurriculum,
    updatePricing,
    updateSettings,
    updateSeo,
    resetCourseForm,
    loadCourseForEdit,
    
    // UI actions
    setActiveTab,
    setSaving,
    setSaveError,
    
    // Media actions
    setSelectedMedia,
    addSelectedMedia,
    removeSelectedMedia,
    setMediaType,
    
    // Filter actions
    updateFilters,
    resetFilters,
    
    // Bulk operation actions
    setSelectedCourses,
    toggleCourseSelection,
    clearSelectedCourses,
    
    // Module actions
    addModule,
    updateModule,
    removeModule,
    reorderModules,
    
    // Lesson actions
    addLesson,
    updateLesson,
    removeLesson,
} = coursesSlice.actions;

// Selectors
export const selectCourseFormData = (state) => state.courses.courseFormData;
export const selectCurrentCourse = (state) => state.courses.currentCourse;
export const selectActiveTab = (state) => state.courses.activeTab;
export const selectFilters = (state) => state.courses.filters;
export const selectSelectedCourses = (state) => state.courses.selectedCourses;
export const selectSelectedMedia = (state) => state.courses.selectedMedia;

export default coursesSlice.reducer;