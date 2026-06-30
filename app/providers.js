// app/providers.jsx (or components/ReduxProvider.jsx)
"use client"; // Mark this component as a Client Component

import React from 'react';
import { Provider } from 'react-redux';
import { store } from './lib/redux/store'; // Adjust path if needed

export function ReduxProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}