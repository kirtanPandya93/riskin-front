// app/lib/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import { authApiSlice } from './features/auth/authApiSlice';
import { adminUserApiSlice } from './features/admin/adminUserApiSlice';
import { adminFormApiSlice } from './features/admin/adminFormApiSlice';
import { adminDashboardApiSlice } from './features/admin/adminDashboardApiSlice';
import { adminPermissionApiSlice } from './features/admin/adminPermissionApiSlice';
import { adminCourseApi } from './features/admin/adminCourseApiSlice';
import { coursesApiSlice } from './features/courses/coursesApi';
import { testSeriesApiSlice } from './features/test-series/testSeriesApiSlice';
import { questionsApiSlice } from './features/questions/questionsApiSlice';
import { studentApiSlice } from './features/student/studentApiSlice';
import { studentTestSeriesApiSlice } from './features/student/studentTestSeriesApiSlice';
import testSessionReducer from './features/student/testSessionSlice';
import { paymentApiSlice } from './features/payment/paymentApiSlice';
import { researchApiSlice } from './features/research/researchApiSlice';
import { orderApiSlice } from './features/orders/orderApiSlice';
import coursesReducer from './features/courses/coursesSlice';
import uiReducer from './features/ui/uiSlice';

import { apiSlice } from './features/api/apiSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        ui: uiReducer,
        [authApiSlice.reducerPath]: authApiSlice.reducer,
        [adminUserApiSlice.reducerPath]: adminUserApiSlice.reducer,
        [adminFormApiSlice.reducerPath]: adminFormApiSlice.reducer,
        [adminDashboardApiSlice.reducerPath]: adminDashboardApiSlice.reducer,
        [adminPermissionApiSlice.reducerPath]: adminPermissionApiSlice.reducer,
        [researchApiSlice.reducerPath]: researchApiSlice.reducer,
        [adminCourseApi.reducerPath]: adminCourseApi.reducer,
        [coursesApiSlice.reducerPath]: coursesApiSlice.reducer,
        [testSeriesApiSlice.reducerPath]: testSeriesApiSlice.reducer,
        [questionsApiSlice.reducerPath]: questionsApiSlice.reducer,
        [studentApiSlice.reducerPath]: studentApiSlice.reducer,
        [paymentApiSlice.reducerPath]: paymentApiSlice.reducer,
        [studentTestSeriesApiSlice.reducerPath]: studentTestSeriesApiSlice.reducer,
        [orderApiSlice.reducerPath]: orderApiSlice.reducer,
        testSession: testSessionReducer,
        courses: coursesReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types
                ignoredActions: [
                    'testSession/initializeSession',
                    'api/executeMutation/fulfilled',
                    'api/executeMutation/pending',
                    'api/executeMutation/rejected',
                ],
                // Ignore these field paths in all actions
                ignoredActionPaths: [
                    'payload.startTime',
                    'meta.baseQueryMeta.request',
                    'meta.baseQueryMeta.response',
                ],
                // Ignore these paths in the state
                ignoredPaths: [
                    'testSession.startTime',
                    'testSession.lastSavedAt',
                    'api.mutations',
                    'api.queries',
                ],
            },
        }).concat(
            apiSlice.middleware
        ),
});