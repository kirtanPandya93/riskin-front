// app/lib/redux/features/courses/coursesApi.js
import { apiSlice } from '../api/apiSlice';

export const coursesApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // ============= COURSE MANAGEMENT APIs =============
        // Get all courses (Admin)
        getCourses: builder.query({
            query: ({ 
                page = 1, 
                limit = 10, 
                search, 
                status,
                category,
                level,
                sortBy = 'createdAt', 
                sortOrder = 'desc'
            } = {}) => {
                const params = new URLSearchParams({
                    page: page.toString(),
                    limit: limit.toString(),
                    sortBy,
                    sortOrder
                });
                
                if (search) params.append('search', search);
                if (status) params.append('status', status);
                if (category) params.append('category', category);
                if (level) params.append('level', level);
                
                return {
                    url: `/admin/courseBuilder/courses?${params.toString()}`,
                    method: 'GET'
                };
            },
            transformResponse: (response) => {
                // Ensure the response matches expected structure
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result) =>
                result?.courses
                    ? [
                        ...result.courses.map(({ _id }) => ({ type: 'Course', id: _id })),
                        { type: 'Course', id: 'LIST' },
                    ]
                    : [{ type: 'Course', id: 'LIST' }],
        }),

        // Get course by ID (Admin)
        getCourseById: builder.query({
            query: (id) => ({
                url: `/admin/courseBuilder/courses/${id}`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, id) => [{ type: 'Course', id }],
        }),

        // Create course (Admin)
        createCourse: builder.mutation({
            query: (courseData) => ({
                url: '/admin/courseBuilder/courses',
                method: 'POST',
                body: courseData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: [{ type: 'Course', id: 'LIST' }, 'CourseStats'],
        }),

        // Update course (Admin)
        updateCourse: builder.mutation({
            query: ({ id, ...courseData }) => ({
                url: `/admin/courseBuilder/courses/${id}`,
                method: 'PUT',
                body: courseData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { id }) => [
                { type: 'Course', id },
                { type: 'Course', id: 'LIST' },
            ],
        }),

        // Delete course (Admin)
        deleteCourse: builder.mutation({
            query: (id) => ({
                url: `/admin/courseBuilder/courses/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Course', id: 'LIST' }, 'CourseStats'],
        }),

        // Toggle course status (Admin)
        toggleCourseStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `/admin/courseBuilder/courses/${id}/toggle-status`,
                method: 'PATCH',
                body: { status },
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { id }) => [
                { type: 'Course', id },
                { type: 'Course', id: 'LIST' },
            ],
        }),

        // Duplicate course (Admin)
        duplicateCourse: builder.mutation({
            query: ({ id, title }) => ({
                url: `/admin/courseBuilder/courses/${id}/duplicate`,
                method: 'POST',
                body: title ? { title } : {},
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: [{ type: 'Course', id: 'LIST' }],
        }),

        // ============= MODULE MANAGEMENT APIs =============

        // Add module to course (Admin)
        addModule: builder.mutation({
            query: ({ courseId, ...moduleData }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules`,
                method: 'POST',
                body: moduleData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Update module (Admin)
        updateModule: builder.mutation({
            query: ({ courseId, moduleId, ...moduleData }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}`,
                method: 'PUT',
                body: moduleData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Delete module (Admin)
        deleteModule: builder.mutation({
            query: ({ courseId, moduleId }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Reorder modules (Admin)
        reorderModules: builder.mutation({
            query: ({ courseId, moduleOrder }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/reorder`,
                method: 'PUT',
                body: { moduleOrder },
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // ============= LESSON MANAGEMENT APIs =============
        // Add lesson to module (Admin)
        addLesson: builder.mutation({
            query: ({ courseId, moduleId, ...lessonData }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}/lessons`,
                method: 'POST',
                body: lessonData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Update lesson (Admin)
        updateLesson: builder.mutation({
            query: ({ courseId, moduleId, lessonId, ...lessonData }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}`,
                method: 'PUT',
                body: lessonData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Delete lesson (Admin)
        deleteLesson: builder.mutation({
            query: ({ courseId, moduleId, lessonId }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Reorder lessons (Admin)
        reorderLessons: builder.mutation({
            query: ({ courseId, moduleId, lessonOrder }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}/lessons/reorder`,
                method: 'PUT',
                body: { lessonOrder },
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // ============= TEST MANAGEMENT APIs =============
        // Add/Link test to module (Admin)
        addModuleTest: builder.mutation({
            query: ({ courseId, moduleId, ...testData }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}/test`,
                method: 'POST',
                body: testData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Update module test (Admin)
        updateModuleTest: builder.mutation({
            query: ({ courseId, moduleId, ...testData }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}/test`,
                method: 'PUT',
                body: testData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // Remove module test (Admin)
        removeModuleTest: builder.mutation({
            query: ({ courseId, moduleId }) => ({
                url: `/admin/courseBuilder/courses/${courseId}/modules/${moduleId}/test`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
            ],
        }),

        // ============= MEDIA UPLOAD APIs =============
        // Upload thumbnail (Admin)
        uploadThumbnail: builder.mutation({
            query: (formData) => ({
                url: `/admin/courseBuilder/upload/thumbnail`,
                method: 'POST',
                body: formData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
        }),

        // Upload video (Admin)
        uploadVideo: builder.mutation({
            query: (formData) => ({
                url: `/admin/courseBuilder/upload/video`,
                method: 'POST',
                body: formData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
        }),

        // Upload resource (Admin)
        uploadResource: builder.mutation({
            query: (formData) => ({
                url: `/admin/courseBuilder/upload/resource`,
                method: 'POST',
                body: formData,
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
        }),

        // ============= STATISTICS APIs =============
        // Get course statistics (Admin)
        getCourseStatistics: builder.query({
            query: (id) => ({
                url: `/admin/courseBuilder/courses/${id}/stats`,
                method: 'GET'
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            providesTags: (result, error, id) => [{ type: 'CourseStats', id }],
        }),

        // ============= BULK OPERATIONS APIs =============
        // Bulk update courses (Admin)
        bulkUpdateCourses: builder.mutation({
            query: ({ courseIds, updates }) => ({
                url: '/admin/courseBuilder/courses/bulk',
                method: 'PATCH',
                body: { courseIds, updates },
            }),
            invalidatesTags: [{ type: 'Course', id: 'LIST' }],
        }),

        // Bulk delete courses (Admin)
        bulkDeleteCourses: builder.mutation({
            query: ({ courseIds }) => ({
                url: '/admin/courseBuilder/courses/bulk',
                method: 'DELETE',
                body: { courseIds },
            }),
            invalidatesTags: [{ type: 'Course', id: 'LIST' }, 'CourseStats'],
        }),

        // ============= STUDENT ENDPOINTS =============
        // Get enrolled students (Admin)
        getCourseStudents: builder.query({
            query: ({ courseId, page = 1, limit = 20, search }) => {
                const params = new URLSearchParams({ page, limit });
                if (search) params.append('search', search);
                return `courses/courseBuilder/${courseId}/students?${params.toString()}`;
            },
            providesTags: (result, error, { courseId }) => [
                { type: 'CourseStudents', id: courseId },
            ],
        }),

        // Enroll student in course (Admin)
        enrollStudent: builder.mutation({
            query: ({ courseId, studentId }) => ({
                url: `courses/courseBuilder/${courseId}/enroll`,
                method: 'POST',
                body: { studentId },
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'CourseStudents', id: courseId },
                { type: 'Course', id: courseId },
            ],
        }),

        // Unenroll student from course (Admin)
        unenrollStudent: builder.mutation({
            query: ({ courseId, studentId }) => ({
                url: `courses/courseBuilder/${courseId}/students/${studentId}`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'CourseStudents', id: courseId },
                { type: 'Course', id: courseId },
            ],
        }),

        // ============= LEGACY ENDPOINTS (KEEP FOR COMPATIBILITY) =============
        // Get course analytics (Admin)
        getCourseAnalytics: builder.query({
            query: ({ courseId, dateRange = '30days' }) => 
                `courses/courseBuilder/${courseId}/analytics?dateRange=${dateRange}`,
            providesTags: (result, error, { courseId }) => [
                { type: 'CourseAnalytics', id: courseId },
            ],
        }),

        // Get course progress stats (Admin)
        getAdminCourseProgress: builder.query({
            query: (courseId) => `courses/${courseId}/progress`,
            providesTags: (result, error, courseId) => [
                { type: 'CourseProgress', id: courseId },
            ],
        }),

        // Legacy endpoints kept for backward compatibility
        // These will be deprecated in future versions
        togglePublishCourse: builder.mutation({
            query: ({ id, status }) => ({
                url: `/admin/courseBuilder/courses/${id}/toggle-status`,
                method: 'PATCH',
                body: { status },
            }),
            transformResponse: (response) => {
                if (response?.success && response?.data) {
                    return response.data;
                }
                return response;
            },
            invalidatesTags: (result, error, { id }) => [
                { type: 'Course', id },
                { type: 'Course', id: 'LIST' },
            ],
        }),
    }),
});

// Export hooks for usage in functional components
export const {
    // Course Management hooks
    useGetCoursesQuery,
    useGetCourseByIdQuery,
    useCreateCourseMutation,
    useUpdateCourseMutation,
    useDeleteCourseMutation,
    useToggleCourseStatusMutation,
    useDuplicateCourseMutation,
    
    // Module Management hooks
    useAddModuleMutation,
    useUpdateModuleMutation,
    useDeleteModuleMutation,
    useReorderModulesMutation,
    
    // Lesson Management hooks
    useAddLessonMutation,
    useUpdateLessonMutation,
    useDeleteLessonMutation,
    useReorderLessonsMutation,
    
    // Test Management hooks
    useAddModuleTestMutation,
    useUpdateModuleTestMutation,
    useRemoveModuleTestMutation,
    
    // Media Upload hooks
    useUploadThumbnailMutation,
    useUploadVideoMutation,
    useUploadResourceMutation,
    
    // Statistics hooks
    useGetCourseStatisticsQuery,
    
    // Bulk Operations hooks
    useBulkUpdateCoursesMutation,
    useBulkDeleteCoursesMutation,
    
    // Student Management hooks (legacy)
    useGetCourseStudentsQuery,
    useEnrollStudentMutation,
    useUnenrollStudentMutation,
    
    // Analytics hooks (legacy)
    useGetCourseAnalyticsQuery,
    useGetAdminCourseProgressQuery,
    
    // Legacy hooks (for backward compatibility)
    useTogglePublishCourseMutation,
} = coursesApiSlice;