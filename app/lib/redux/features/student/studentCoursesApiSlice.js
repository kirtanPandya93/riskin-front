// app/lib/redux/features/student/studentCoursesApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const studentCoursesApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // ============= PUBLIC COURSE APIs =============
        
        // Get all public courses with filtering
        getPublicCourses: builder.query({
            query: ({
                page = 1,
                limit = 12,
                search,
                category,
                level,
                language,
                priceType,
                sortBy = 'popularity',
                sortOrder = 'desc',
                minPrice,
                maxPrice,
                minRating
            } = {}) => {
                const params = new URLSearchParams({
                    page: page.toString(),
                    limit: limit.toString(),
                    sortBy,
                    sortOrder
                });

                if (search) params.append('search', search);
                if (category) params.append('category', category);
                if (level) params.append('level', level);
                if (language) params.append('language', language);
                if (priceType) params.append('priceType', priceType);
                if (minPrice !== undefined) params.append('minPrice', minPrice.toString());
                if (maxPrice !== undefined) params.append('maxPrice', maxPrice.toString());
                if (minRating !== undefined) params.append('minRating', minRating.toString());

                return {
                    url: `/userCourse/courses/public?${params.toString()}`,
                    method: 'GET'
                };
            },
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: ['PublicCourses'],
        }),

        // Get course details by slug or ID
        getCourseBySlug: builder.query({
            query: (slugOrId) => ({
                url: `/userCourse/courses/public/${slugOrId}`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, slug) => [{ type: 'Course', id: slug }],
        }),


        // Get course preview content
        getCoursePreview: builder.query({
            query: (slug) => ({
                url: `/userCourse/courses/public/${slug}/preview`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, slug) => [{ type: 'CoursePreview', id: slug }],
        }),

        // ============= ENROLLMENT APIs =============
        
        // Check enrollment status
        checkEnrollmentStatus: builder.query({
            query: (courseId) => ({
                url: `/userCourse/courses/${courseId}/enrollment-status`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, courseId) => [{ type: 'Enrollment', id: courseId }],
        }),

        // Enroll in free course
        enrollInFreeCourse: builder.mutation({
            query: (courseId) => ({
                url: `/userCourse/courses/${courseId}/enroll-free`,
                method: 'POST'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, courseId) => [
                { type: 'Enrollment', id: courseId },
                'UserCourses',
                { type: 'Course', id: courseId }
            ],
        }),

        // ============= USER COURSE MANAGEMENT APIs =============
        
        // Get user's enrolled courses
        getUserCourses: builder.query({
            query: ({
                page = 1,
                limit = 10,
                status,
                sortBy = 'enrollmentDate'
            } = {}) => {
                const params = new URLSearchParams({
                    page: page.toString(),
                    limit: limit.toString(),
                    sortBy
                });

                if (status) params.append('status', status);

                return {
                    url: `/userCourse/user/courses?${params.toString()}`,
                    method: 'GET'
                };
            },
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: ['UserCourses'],
        }),

        // Get course learning content (for enrolled users)
        getCourseLearningContent: builder.query({
            query: (courseId) => ({
                url: `/userCourse/user/courses/${courseId}/content`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, courseId) => [{ type: 'CourseContent', id: courseId }],
        }),

        // ============= LESSON MANAGEMENT APIs =============
        
        // Get lesson content
        getLessonContent: builder.query({
            query: ({ courseId, moduleId, lessonId }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, { courseId, lessonId }) => [
                { type: 'Lesson', id: `${courseId}-${lessonId}` }
            ],
        }),

        // Mark lesson as complete
        markLessonComplete: builder.mutation({
            query: ({ courseId, moduleId, lessonId, watchedDuration, completionPercentage }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/complete`,
                method: 'POST',
                body: { watchedDuration, completionPercentage }
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'CourseProgress', id: courseId },
                { type: 'CourseContent', id: courseId }
            ],
        }),

        // Track video progress
        trackVideoProgress: builder.mutation({
            query: ({ courseId, moduleId, lessonId, currentTime, totalDuration, percentWatched }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/progress`,
                method: 'POST',
                body: { currentTime, totalDuration, percentWatched }
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            // Don't invalidate cache for progress tracking to avoid refetching
        }),

        // ============= MODULE TEST APIs =============
        
        // 1.1 Get Module Test Details
        getModuleTest: builder.query({
            query: ({ courseId, moduleId }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/test`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, { courseId, moduleId }) => [
                { type: 'ModuleTest', id: `${courseId}-${moduleId}` }
            ],
        }),

        // 1.2 Get Test Attempt History
        getTestAttemptHistory: builder.query({
            query: ({ courseId, moduleId }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/test/attempts`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, { courseId, moduleId }) => [
                { type: 'TestAttempts', id: `${courseId}-${moduleId}` }
            ],
        }),

        // 2.1 Start Module Test
        startModuleTest: builder.mutation({
            query: ({ courseId, moduleId, deviceInfo }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/test/start`,
                method: 'POST',
                body: { deviceInfo }
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId, moduleId }) => [
                { type: 'TestAttempts', id: `${courseId}-${moduleId}` }
            ],
        }),

        // 2.2 Save Answer (Real-time)
        saveTestAnswer: builder.mutation({
            query: ({ courseId, moduleId, attemptId, questionId, answer, timeSpent, isMarkedForReview }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/test/save-answer`,
                method: 'POST',
                body: { 
                    attemptId, 
                    questionId, 
                    answer,
                    timeSpent,
                    isMarkedForReview 
                }
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            // Don't invalidate cache during test to avoid refetching
        }),

        // 2.3 Submit Module Test
        submitModuleTest: builder.mutation({
            query: ({ courseId, moduleId, attemptId, answers, totalTimeTaken, submitType = 'manual' }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/test/submit`,
                method: 'POST',
                body: { 
                    attemptId, 
                    answers, 
                    totalTimeTaken,
                    submitType 
                }
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId, moduleId }) => [
                { type: 'CourseProgress', id: courseId },
                { type: 'CourseContent', id: courseId },
                { type: 'TestAttempts', id: `${courseId}-${moduleId}` },
                { type: 'ModuleTest', id: `${courseId}-${moduleId}` }
            ],
        }),

        // 3.1 Get Test Results with Solutions
        getTestResult: builder.query({
            query: ({ courseId, moduleId, attemptId }) => ({
                url: `/userCourse/user/courses/${courseId}/modules/${moduleId}/test/result/${attemptId}`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, { attemptId }) => [
                { type: 'TestResult', id: attemptId }
            ],
        }),

        // ============= PROGRESS TRACKING APIs =============
        
        // Get overall course progress
        getCourseProgress: builder.query({
            query: (courseId) => ({
                url: `/userCourse/user/courses/${courseId}/progress`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, courseId) => [{ type: 'CourseProgress', id: courseId }],
        }),

        // Get learning analytics
        getLearningAnalytics: builder.query({
            query: (courseId) => ({
                url: `/userCourse/user/courses/${courseId}/analytics`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, courseId) => [{ type: 'CourseAnalytics', id: courseId }],
        }),

        // ============= COURSE REVIEWS APIs =============
        
        // Get course reviews
        getCourseReviews: builder.query({
            query: ({ courseId, page = 1, limit = 10, sortBy = 'helpful' }) => {
                const params = new URLSearchParams({
                    page: page.toString(),
                    limit: limit.toString(),
                    sortBy
                });

                return {
                    url: `/userCourse/courses/${courseId}/reviews?${params.toString()}`,
                    method: 'GET'
                };
            },
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, { courseId }) => [{ type: 'CourseReviews', id: courseId }],
        }),

        // Add course review
        addCourseReview: builder.mutation({
            query: ({ courseId, rating, title, comment }) => ({
                url: `/userCourse/courses/${courseId}/reviews`,
                method: 'POST',
                body: { rating, title, comment }
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'CourseReviews', id: courseId },
                { type: 'Course', id: courseId }
            ],
        }),

        // Mark review as helpful
        markReviewHelpful: builder.mutation({
            query: (reviewId) => ({
                url: `/userCourse/reviews/${reviewId}/helpful`,
                method: 'POST'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: ['CourseReviews'],
        }),

        // ============= CERTIFICATE APIs =============
        
        // Check certificate eligibility
        checkCertificateEligibility: builder.query({
            query: (courseId) => ({
                url: `/userCourse/user/courses/${courseId}/certificate/eligibility`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, courseId) => [{ type: 'Certificate', id: courseId }],
        }),

        // Generate certificate
        generateCertificate: builder.mutation({
            query: (courseId) => ({
                url: `/userCourse/user/courses/${courseId}/certificate/generate`,
                method: 'POST'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, courseId) => [
                { type: 'Certificate', id: courseId },
                { type: 'CourseProgress', id: courseId }
            ],
        }),

        // Verify certificate
        verifyCertificate: builder.query({
            query: (verificationCode) => ({
                url: `/userCourse/certificates/verify/${verificationCode}`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
        }),
    }),
});

// Export hooks for usage in functional components
export const {
    // Public Course hooks
    useGetPublicCoursesQuery,
    useGetCourseBySlugQuery,
    useGetCoursePreviewQuery,
    
    // Enrollment hooks
    useCheckEnrollmentStatusQuery,
    useEnrollInFreeCourseMutation,
    
    // User Course Management hooks
    useGetUserCoursesQuery,
    useGetCourseLearningContentQuery,
    
    // Lesson Management hooks
    useGetLessonContentQuery,
    useMarkLessonCompleteMutation,
    useTrackVideoProgressMutation,
    
    // Module Test hooks
    useGetModuleTestQuery,
    useGetTestAttemptHistoryQuery,
    useStartModuleTestMutation,
    useSaveTestAnswerMutation,
    useSubmitModuleTestMutation,
    useGetTestResultQuery,
    
    // Progress Tracking hooks
    useGetCourseProgressQuery,
    useGetLearningAnalyticsQuery,
    
    // Course Reviews hooks
    useGetCourseReviewsQuery,
    useAddCourseReviewMutation,
    useMarkReviewHelpfulMutation,
    
    // Certificate hooks
    useCheckCertificateEligibilityQuery,
    useGenerateCertificateMutation,
    useVerifyCertificateQuery,
} = studentCoursesApiSlice;