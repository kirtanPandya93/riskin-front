import { apiSlice } from '../api/apiSlice';

export const coursesContactAPISlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getCourseContactDetails: builder.query({
            query: (courseId) => `course-contact/${courseId}`, // Matches GET /api/course-contact/:courseId
            providesTags: (result, error, courseId) => [{ type: 'CourseContactData', id: courseId }],
            // Example of transforming response if needed, though backend seems to match frontend structure
            // transformResponse: (response) => {
            //   // console.log("Transforming response for getCourseContactDetails:", response);
            //   return response.data; // Assuming backend wraps data in a 'data' object
            // },
        }),
        submitCourseInquiry: builder.mutation({
            query: (inquiryData) => ({
                url: 'course-contact/submit', // Matches POST /api/course-inquiry/submit
                method: 'POST',
                body: inquiryData,
            }),
            invalidatesTags: ['CourseInquiry'], // Optional: if you have queries that list inquiries
        }),
    }),
    overrideExisting: false,
});

export const {
  useGetCourseContactDetailsQuery,
  useSubmitCourseInquiryMutation,
} = coursesContactAPISlice;