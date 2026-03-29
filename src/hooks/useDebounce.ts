import { useRef, useCallback } from "react";

// TypeScript 6.0: Enhanced generic constraints and better type inference
export const useDebounce = <T extends (...args: unknown[]) => void>() => {
  // TypeScript 6.0: More precise timeout ID typing
  const debounceSeed = useRef<ReturnType<typeof setTimeout> | null>(null);

  // TypeScript 6.0: useCallback for stable reference with improved type inference
  const debounceFunction = useCallback(
    (func: T, timeout = 200) => {
      // Clear previous timeout if it exists
      if (debounceSeed.current !== null) {
        clearTimeout(debounceSeed.current);
        debounceSeed.current = null;
      }

      // Create new timeout with the function call
      debounceSeed.current = setTimeout(() => {
        func();
      }, timeout);
    },
    [], // Empty dependency array for stable reference
  );

  return debounceFunction;
};
