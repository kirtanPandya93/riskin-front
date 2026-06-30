// app/lib/redux/features/auth/authSlice.js - Updated with permissions
import { createSlice } from '@reduxjs/toolkit';
import { authApiSlice } from './authApiSlice';
import { adminPermissionApiSlice } from '../admin/adminPermissionApiSlice';
import { getFromLocalStorage } from '@/utils/localStorageUtils';

const loadInitialState = () => {
    try {
        const token = getFromLocalStorage('token');
        const user = getFromLocalStorage('user');
        const superAdminToken = getFromLocalStorage('superAdminToken');
        const superAdminUser = getFromLocalStorage('superAdminUser');
        const permissions = getFromLocalStorage('superAdminPermissions');
        const accessibleModules = getFromLocalStorage('superAdminModules');

        // getFromLocalStorage already handles JSON parsing, so we don't need to parse again
        // It returns null if not found, the parsed object if valid JSON, or the raw string
        return {
            user: user || null,
            token: token || null,
            superAdminUser: superAdminUser || null,
            superAdminToken: superAdminToken || null,
            permissions: permissions || [],
            accessibleModules: accessibleModules || {},
        };
    } catch (error) {
        console.error("Could not load auth state from localStorage", error);
        return { 
            user: null, 
            token: null, 
            superAdminUser: null, 
            superAdminToken: null,
            permissions: [],
            accessibleModules: {}
        };
    }
};

const initialState = loadInitialState();

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            const { user, token } = action.payload;
            state.user = user;
            state.token = token;
            try {
                if (user) localStorage.setItem('user', JSON.stringify(user));
                if (token) localStorage.setItem('token', token);
                // If a regular user logs in, clear any superadmin credentials
                state.superAdminUser = null;
                state.superAdminToken = null;
                state.permissions = [];
                state.accessibleModules = {};
                localStorage.removeItem('superAdminUser');
                localStorage.removeItem('superAdminToken');
                localStorage.removeItem('superAdminPermissions');
                localStorage.removeItem('superAdminModules');
            } catch (error) {
                console.error("Could not save auth state to localStorage", error);
            }
        },
        clearCredentials: (state) => {
            state.user = null;
            state.token = null;
            try {
                localStorage.removeItem('user');
                localStorage.removeItem('token');
            } catch (error) {
                console.error("Could not clear auth state from localStorage", error);
            }
        },
        setSuperAdminCredentials: (state, action) => {
            const { user, token, permissions = [], modules = {} } = action.payload;
            state.superAdminUser = user;
            state.superAdminToken = token;
            state.permissions = permissions;
            state.accessibleModules = modules;
            try {
                if (user) localStorage.setItem('superAdminUser', JSON.stringify(user));
                if (token) localStorage.setItem('superAdminToken', token);
                if (permissions) localStorage.setItem('superAdminPermissions', JSON.stringify(permissions));
                if (modules) localStorage.setItem('superAdminModules', JSON.stringify(modules));
                // If a superadmin logs in, clear any regular user credentials
                state.user = null;
                state.token = null;
                localStorage.removeItem('user');
                localStorage.removeItem('token');
            } catch (error) {
                console.error("Could not save superadmin auth state to localStorage", error);
            }
        },
        clearSuperAdminCredentials: (state) => {
            state.superAdminUser = null;
            state.superAdminToken = null;
            state.permissions = [];
            state.accessibleModules = {};
            try {
                localStorage.removeItem('superAdminUser');
                localStorage.removeItem('superAdminToken');
                localStorage.removeItem('superAdminPermissions');
                localStorage.removeItem('superAdminModules');
            } catch (error) {
                console.error("Could not clear superadmin auth state from localStorage", error);
            }
        },
        updatePermissions: (state, action) => {
            const { permissions, modules } = action.payload;
            state.permissions = permissions || state.permissions;
            state.accessibleModules = modules || state.accessibleModules;
            try {
                if (permissions) localStorage.setItem('superAdminPermissions', JSON.stringify(permissions));
                if (modules) localStorage.setItem('superAdminModules', JSON.stringify(modules));
            } catch (error) {
                console.error("Could not update permissions in localStorage", error);
            }
        },
        logoutUser: (state) => {
            state.user = null;
            state.token = null;
            state.superAdminUser = null;
            state.superAdminToken = null;
            state.permissions = [];
            state.accessibleModules = {};
            try {
                localStorage.removeItem('user');
                localStorage.removeItem('token');
                localStorage.removeItem('superAdminUser');
                localStorage.removeItem('superAdminToken');
                localStorage.removeItem('superAdminPermissions');
                localStorage.removeItem('superAdminModules');
            } catch (error) {
                console.error("Could not clear all auth states from localStorage", error);
            }
        }
    },
    extraReducers: (builder) => {
        builder
            // Regular user login/verify
            .addMatcher(
                authApiSlice.endpoints.login.matchFulfilled,
                (state, { payload }) => {
                    state.user = payload.user;
                    state.token = payload.token;
                    state.superAdminUser = null;
                    state.superAdminToken = null;
                    state.permissions = [];
                    state.accessibleModules = {};
                    try {
                        localStorage.setItem('user', JSON.stringify(payload.user));
                        localStorage.setItem('token', payload.token);
                        localStorage.removeItem('superAdminUser');
                        localStorage.removeItem('superAdminToken');
                        localStorage.removeItem('superAdminPermissions');
                        localStorage.removeItem('superAdminModules');
                    } catch (error) { console.error(error); }
                }
            )
            .addMatcher(
                authApiSlice.endpoints.verifyOtp.matchFulfilled,
                (state, { payload }) => {
                    state.user = payload.user;
                    state.token = payload.token;
                    state.superAdminUser = null;
                    state.superAdminToken = null;
                    state.permissions = [];
                    state.accessibleModules = {};
                    try {
                        localStorage.setItem('user', JSON.stringify(payload.user));
                        localStorage.setItem('token', payload.token);
                        localStorage.removeItem('superAdminUser');
                        localStorage.removeItem('superAdminToken');
                        localStorage.removeItem('superAdminPermissions');
                        localStorage.removeItem('superAdminModules');
                    } catch (error) { console.error(error); }
                }
            )
            // Superadmin login - now includes permissions
            .addMatcher(
                authApiSlice.endpoints.superAdminLogin.matchFulfilled,
                (state, { payload }) => {
                    state.superAdminUser = payload.user;
                    state.superAdminToken = payload.token;
                    state.permissions = payload.permissions || [];
                    state.accessibleModules = payload.modules || {};
                    state.user = null;
                    state.token = null;
                    try {
                        localStorage.setItem('superAdminUser', JSON.stringify(payload.user));
                        localStorage.setItem('superAdminToken', payload.token);
                        if (payload.permissions) {
                            localStorage.setItem('superAdminPermissions', JSON.stringify(payload.permissions));
                        }
                        if (payload.modules) {
                            localStorage.setItem('superAdminModules', JSON.stringify(payload.modules));
                        }
                        localStorage.removeItem('user');
                        localStorage.removeItem('token');
                    } catch (error) { console.error(error); }
                }
            )
            // Update permissions when checked
            .addMatcher(
                adminPermissionApiSlice.endpoints.checkCurrentUserPermissions.matchFulfilled,
                (state, { payload }) => {
                    state.permissions = payload.permissions || [];
                    state.accessibleModules = payload.modules || {};
                    try {
                        localStorage.setItem('superAdminPermissions', JSON.stringify(payload.permissions || []));
                        localStorage.setItem('superAdminModules', JSON.stringify(payload.modules || {}));
                    } catch (error) { console.error(error); }
                }
            )
            // Generic logout
            .addMatcher(
                authApiSlice.endpoints.logout.matchFulfilled,
                (state, action) => {
                    state.user = null;
                    state.token = null;
                    state.superAdminUser = null;
                    state.superAdminToken = null;
                    state.permissions = [];
                    state.accessibleModules = {};
                    try {
                        localStorage.removeItem('user');
                        localStorage.removeItem('token');
                        localStorage.removeItem('superAdminUser');
                        localStorage.removeItem('superAdminToken');
                        localStorage.removeItem('superAdminPermissions');
                        localStorage.removeItem('superAdminModules');
                    } catch (error) { console.error(error); }
                }
            );
    },
});

// Export actions
export const {
    setCredentials,
    clearCredentials,
    setSuperAdminCredentials,
    clearSuperAdminCredentials,
    updatePermissions,
    logoutUser
} = authSlice.actions;

// Export reducer
export default authSlice.reducer;

// Export selectors
export const selectCurrentUser = (state) => state.auth.user;
export const selectCurrentToken = (state) => state.auth.token;
export const selectCurrentSuperAdminUser = (state) => state.auth.superAdminUser;
export const selectCurrentSuperAdminToken = (state) => state.auth.superAdminToken;
export const selectIsSuperAdminAuthenticated = (state) => !!state.auth.superAdminToken;
export const selectIsUserAuthenticated = (state) => !!state.auth.token;
export const selectPermissions = (state) => state.auth.permissions || [];
export const selectAccessibleModules = (state) => state.auth.accessibleModules || {};