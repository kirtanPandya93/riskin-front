// app/lib/redux/features/admin/adminCourseApiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const adminCourseApi = createApi({
    reducerPath: 'adminCourseApi',
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1',
        prepareHeaders: (headers, { getState }) => {
            const token = getState().auth.superAdminToken;
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ['Course', 'CourseStats'],
    endpoints: (builder) => ({
        // Get all courses with pagination and filtering
        adminGetAllCourses: builder.query({
            query: ({ page = 1, limit = 10, search = '', sortBy = 'createdAt', sortOrder = 'desc', hasInquiries } = {}) => ({
                url: '/superadmin/course-contact',
                params: {
                    page,
                    limit,
                    search,
                    sortBy,
                    sortOrder,
                    ...(hasInquiries !== undefined && { hasInquiries })
                },
            }),
            providesTags: (result) =>
                result
                    ? [
                        ...result.courses.map(({ _id }) => ({ type: 'Course', id: _id })),
                        { type: 'Course', id: 'LIST' },
                    ]
                    : [{ type: 'Course', id: 'LIST' }],
        }),

        // Get single course by ID
        adminGetCourseById: builder.query({
            query: (courseId) => `/superadmin/course-contact/${courseId}`,
            providesTags: (result, error, courseId) => [{ type: 'Course', id: courseId }],
        }),

        // Get course statistics
        adminGetCourseStats: builder.query({
            query: () => '/superadmin/course-contact/stats',
            providesTags: ['CourseStats'],
        }),

        // Create new course
        adminCreateCourse: builder.mutation({
            query: (courseData) => ({
                url: '/superadmin/course-contact',
                method: 'POST',
                body: courseData,
            }),
            invalidatesTags: [{ type: 'Course', id: 'LIST' }, 'CourseStats'],
        }),

        // Update course
        adminUpdateCourse: builder.mutation({
            query: ({ courseId, ...courseData }) => ({
                url: `/superadmin/course-contact/${courseId}`,
                method: 'PUT',
                body: courseData,
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId },
                { type: 'Course', id: 'LIST' },
                'CourseStats'
            ],
        }),

        // Delete course
        adminDeleteCourse: builder.mutation({
            query: (courseId) => ({
                url: `/superadmin/course-contact/${courseId}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Course', id: 'LIST' }, 'CourseStats'],
        }),

        // Update dynamic component settings
        adminUpdateCourseComponent: builder.mutation({
            query: ({ courseId, componentType, ...componentData }) => ({
                url: `/superadmin/course-contact/${courseId}/component/${componentType}`,
                method: 'PATCH',
                body: componentData,
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId }
            ],
        }),

        // Update upcoming batches
        adminUpdateUpcomingBatches: builder.mutation({
            query: ({ courseId, upcomingBatches }) => ({
                url: `/superadmin/course-contact/${courseId}/upcoming-batches`,
                method: 'PATCH',
                body: { upcomingBatches },
            }),
            invalidatesTags: (result, error, { courseId }) => [
                { type: 'Course', id: courseId }
            ],
        }),

        // Clone course
        adminCloneCourse: builder.mutation({
            query: ({ courseId, newCourseId, newCourseTitle, newPageTitle }) => ({
                url: `/superadmin/course-contact/${courseId}/clone`,
                method: 'POST',
                body: { newCourseId, newCourseTitle, newPageTitle },
            }),
            invalidatesTags: [{ type: 'Course', id: 'LIST' }, 'CourseStats'],
        }),

        // Export courses data
        adminExportCourses: builder.query({
            query: () => '/superadmin/course-contact/export',
        }),

        // Get course inquiries
        adminGetCourseInquiries: builder.query({
            query: ({ courseId, page = 1, limit = 20, status = 'all' }) => ({
                url: `/superadmin/course-contact/${courseId}/inquiries`,
                params: { page, limit, status },
            }),
        }),
    }),
});

export const {
    useAdminGetAllCoursesQuery,
    useAdminGetCourseByIdQuery,
    useAdminGetCourseStatsQuery,
    useAdminCreateCourseMutation,
    useAdminUpdateCourseMutation,
    useAdminDeleteCourseMutation,
    useAdminUpdateCourseComponentMutation,
    useAdminUpdateUpcomingBatchesMutation,
    useAdminCloneCourseMutation,
    useAdminExportCoursesQuery,
    useAdminGetCourseInquiriesQuery,
} = adminCourseApi;