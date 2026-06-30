import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const isMobileWidth = () => {
  // Check if window object is available (prevents SSR errors)
  if (typeof window !== 'undefined') {
    // Common breakpoint for tablets and larger devices
    const mobileBreakpoint = 768;
    return window.innerWidth < mobileBreakpoint;
  }
  // Default to false if window is not available (e.g., during SSR)
  return false;
};

export const isMobileHeight = () => {
  // Check if window object is available (prevents SSR errors)
  if (typeof window !== 'undefined') {
    const mobileBreakpoint = 700;
    return window.innerHeight < mobileBreakpoint;
  }
  // Default to false if window is not available (e.g., during SSR)
  return false;
};