"use client";

import { useSyncExternalStore } from "react";

// Function to read the current value (Client Side)
const getSnapshot = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

// Function for initial value (Server Side /SSR)
const getServerSnapshot = () => false;

// Function to subscribe to changes
const subscribe = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

// Detects user preference for reduced motion (accessibility) with SSR-safe media query listener
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
