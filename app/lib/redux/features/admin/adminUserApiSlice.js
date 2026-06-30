import { apiSlice } from '../api/apiSlice';

export const adminUserApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        adminGetAllUsers: builder.query({
            query: ({ page = 1, limit = 9, search = '', role = 'all', status = 'all' } = {}) => {
                let queryString = `superadmin/users?page=${page}&limit=${limit}`;
                if (search) queryString += `&search=${encodeURIComponent(search)}`;
                if (role && role !== 'all') queryString += `&role=${encodeURIComponent(role)}`;
                if (status && status !== 'all') queryString += `&status=${encodeURIComponent(status)}`;
                return queryString;
            },
            providesTags: (result) =>
                result && result.users
                    ? [
                        ...result.users.map(({ id }) => ({ type: 'AdminUser', id })),
                        { type: 'AdminUser', id: 'LIST' },
                      ]
                    : [{ type: 'AdminUser', id: 'LIST' }],
        }),
        adminGetUserById: builder.query({ // For the UserFormPage
            query: (userId) => `superadmin/users/${userId}`,
            providesTags: (result, error, id) => [{ type: 'AdminUser', id }],
        }),
        adminUpdateUser: builder.mutation({ // For updating role/status
            query: ({ id, ...updatedUserData }) => ({
                url: `superadmin/users/${id}`,
                method: 'PUT',
                body: updatedUserData, // e.g., { role: 'newRole', isActive: true/false }
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'AdminUser', id },
                { type: 'AdminUser', id: 'LIST' }
            ],
        }),
        // Add adminCreateUser, adminDeleteUser mutations if needed later
    }),
});

export const {
    useAdminGetAllUsersQuery,
    useAdminGetUserByIdQuery, // For the form page
    useAdminUpdateUserMutation,
} = adminUserApiSlice;