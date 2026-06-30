// app/lib/redux/features/admin/adminPermissionApiSlice.js
import { apiSlice } from '../api/apiSlice';

export const adminPermissionApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // Permission Check
        checkCurrentUserPermissions: builder.query({
            query: () => 'admin/permissions/check',
            providesTags: ['CurrentUserPermissions'],
            transformResponse: (response) => ({
                permissions: response.permissions || [],
                modules: response.modules || {},
            }),
        }),

        // Permission Management
        getAllPermissions: builder.query({
            query: () => 'admin/permissions',
            providesTags: ['Permission'],
            transformResponse: (response) => response.permissions || [],
        }),

        getGroupedPermissions: builder.query({
            query: () => 'admin/permissions/grouped',
            providesTags: ['Permission'],
            transformResponse: (response) => response.modules || {},
        }),

        initializePermissions: builder.mutation({
            query: () => ({
                url: 'admin/permissions/initialize',
                method: 'POST',
            }),
            invalidatesTags: ['Permission', 'Role'],
        }),

        // Role Management
        getAllRoles: builder.query({
            query: () => 'admin/roles',
            providesTags: ['Role'],
            transformResponse: (response) => response.roles || [],
        }),

        createRole: builder.mutation({
            query: (body) => ({
                url: 'admin/roles',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Role'],
        }),

        updateRole: builder.mutation({
            query: ({ id, ...body }) => ({
                url: `admin/roles/${id}`,
                method: 'PUT',
                body,
            }),
            invalidatesTags: ['Role'],
        }),

        deleteRole: builder.mutation({
            query: (id) => ({
                url: `admin/roles/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Role'],
        }),

        // User Permission Management
        getUserPermissions: builder.query({
            query: (userId) => `admin/users/${userId}/permissions`,
            providesTags: (result, error, userId) => [
                { type: 'UserPermission', id: userId },
                'AdminUser',
            ],
            transformResponse: (response) => response.user || {},
        }),

        updateUserPermissions: builder.mutation({
            query: ({ userId, ...body }) => ({
                url: `admin/users/${userId}/permissions`,
                method: 'PUT',
                body,
            }),
            invalidatesTags: (result, error, { userId }) => [
                { type: 'UserPermission', id: userId },
                { type: 'AdminUser', id: userId },
                { type: 'AdminUser', id: 'LIST' },
            ],
        }),

        grantUserAccess: builder.mutation({
            query: ({ userId, ...body }) => ({
                url: `admin/users/${userId}/grant-access`,
                method: 'POST',
                body,
            }),
            invalidatesTags: (result, error, { userId }) => [
                { type: 'UserPermission', id: userId },
                { type: 'AdminUser', id: userId },
                { type: 'AdminUser', id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useCheckCurrentUserPermissionsQuery,
    useGetAllPermissionsQuery,
    useGetGroupedPermissionsQuery,
    useInitializePermissionsMutation,
    useGetAllRolesQuery,
    useCreateRoleMutation,
    useUpdateRoleMutation,
    useDeleteRoleMutation,
    useGetUserPermissionsQuery,
    useUpdateUserPermissionsMutation,
    useGrantUserAccessMutation,
} = adminPermissionApiSlice;