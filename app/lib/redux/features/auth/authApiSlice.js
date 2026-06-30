// app/lib/redux/features/auth/authApiSlice.js
import { apiSlice } from '../api/apiSlice'; // Import the main API slice

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // --- Register Mutation ---
    register: builder.mutation({
      query: (credentials) => ({
        url: '/auth/register',
        method: 'POST',
        body: { ...credentials },
      }),
    }),

    // --- Verify OTP Mutation ---
    verifyOtp: builder.mutation({
      query: (credentials) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body: { ...credentials },
      }),
      invalidatesTags: ['User'],
    }),

    // --- Login Mutation (for regular users) ---
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...credentials },
      }),
      invalidatesTags: ['User'],
    }),

    // --- Superadmin Login Mutation ---
    superAdminLogin: builder.mutation({
      query: (credentials) => ({
        url: '/superadmin/auth/login', // Dedicated endpoint for superadmin login
        method: 'POST',
        body: { ...credentials },
      }),
      // On successful superadmin login, you might want to invalidate specific admin tags
      // or a general 'AdminUser' tag if you fetch superadmin profile separately.
      // For now, we'll assume the response includes a token and user data.
      // No specific tag invalidation here, as it's a distinct login flow.
      // The token will be handled by the component and stored.
    }),

    // --- Logout Mutation ---
    logout: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['User'], // Clears regular user data
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
            try {
                await queryFulfilled;
                // dispatch(apiSlice.util.resetApiState()); // Consider if this is needed for admin too
            } catch (err) {
                console.error('Logout Failed:', err);
            }
        }
    }),

    // --- Get Me Query (for regular users) ---
    getMe: builder.query({
      query: () => '/auth/me',
      providesTags: ['User'],
      keepUnusedDataFor: 300,
    }),

    verifyResetToken: builder.query({
      query: (token) => `auth/verify-reset-token/${token}`,
    }),

    resetPassword: builder.mutation({
      query: ({ token, password }) => ({
        url: 'auth/reset-password',
        method: 'POST',
        body: { token, password },
      }),
    }),

    requestPasswordReset: builder.mutation({
      query: ({ email }) => ({
        url: 'auth/forgot-password',
        method: 'POST',
        body: { email },
      }),
    }),

    getGoogleAuthUrl: builder.query({
      query: () => 'auth/google',
      providesTags: ['User'],
    }),

    googleOneTapAuth: builder.mutation({
      query: (credential) => ({
        url: '/auth/google/one-tap',
        method: 'POST',
        body: { credential },
      }),
      invalidatesTags: ['User'],
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          
          // The response should include token and user data
          if (data.token && data.user) {
            // Store auth data in localStorage
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('email', data.user.email);
            localStorage.setItem('name', data.user.name);
            localStorage.setItem('role', data.user.role || 'user');
            localStorage.setItem('profilePic', data.user.avatarUrl || '');
            
            // Dispatch action to update Redux store
            dispatch(
              authApiSlice.util.updateQueryData('getMe', undefined, (draft) => {
                Object.assign(draft, data.user);
              })
            );
          }
        } catch (err) {
          console.log('Google One Tap Auth Failed:', err);
        }
      },
    }),

  }),
  overrideExisting: false,
});

export const {
  useRegisterMutation,
  useVerifyOtpMutation,
  useLoginMutation,
  useSuperAdminLoginMutation, // <<< EXPORT NEW HOOK
  useLogoutMutation,
  useGetMeQuery,
  useVerifyResetTokenQuery,
  useResetPasswordMutation,
  useRequestPasswordResetMutation,
  useGetGoogleAuthUrlQuery,
  useGoogleOneTapAuthMutation
} = authApiSlice;
