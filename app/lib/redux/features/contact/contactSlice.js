import { apiSlice } from '../api/apiSlice'; 

export const contactApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        submitContactForm: builder.mutation({
            query: (credentials) => ({
                url: '/submitContactForm/submit',
                method: 'POST',
                body: { ...credentials },
            }),
            invalidatesTags: ['User'],
        }),
    }),
    overrideExisting: false,
});

export const {
    useSubmitContactFormMutation
} = contactApiSlice;