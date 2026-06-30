// features/ui/uiSlice.js (or app/lib/redux/uiSlice.js)
import { createSlice, isPending, isFulfilled, isRejected } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice'; // Adjust path to your main apiSlice

const initialState = {
  isLoading: false, // Global loading indicator state
};

// Helper to check if the action originates from our main apiSlice
// Note: Adjust if you have multiple apiSlices and want independent loading states
const isApiSliceAction = (action) => {
    return typeof action.type === 'string' && action.type.startsWith(apiSlice.reducerPath + '/');
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Keep manual setting if needed for non-API loading states
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setUserCountryCode: (state, action) => {
      state.userCountryCode = action.payload; // Expects the country code string or null
    },
  },
  extraReducers: (builder) => {
    builder
      // Match any pending action from apiSlice
      .addMatcher(
        (action) => isPending(action) && isApiSliceAction(action),
        (state, action) => {
          // console.log('API Pending:', action.type); // For debugging
          state.isLoading = true;
        }
      )
      // Match any fulfilled or rejected action from apiSlice
      .addMatcher(
        (action) => (isFulfilled(action) || isRejected(action)) && isApiSliceAction(action),
        (state, action) => {
          // console.log('API Settled:', action.type); // For debugging
          // Simple approach: Set loading to false when *any* request finishes.
          // Note: If multiple requests are made concurrently, this might set
          // isLoading to false prematurely while other requests are still pending.
          // For more complex scenarios, consider a request counter approach.
          state.isLoading = false;
        }
      );
  },
});

export const { setLoading,setUserCountryCode } = uiSlice.actions;

// Selector to get the loading state
export const selectIsLoading = (state) => state?.ui?.isLoading || false;
export const selectUserCountryCode = (state) => state?.ui?.userCountryCode || 'IN'; 
export default uiSlice.reducer;