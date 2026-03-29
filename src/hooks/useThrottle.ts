import { useRef, useCallback } from "react";

// TypeScript 6.0: Enhanced generic constraints for better type safety
export const useThrottle = <T extends (...args: unknown[]) => void>() => {
  // TypeScript 6.0: More precise timeout ID typing
  const throttleSeed = useRef<ReturnType<typeof setTimeout> | null>(null);

  // TypeScript 6.0: useCallback for stable reference with improved type inference
  const throttleFunction = useCallback(
    (func: T, delay = 200) => {
      if (throttleSeed.current === null) {
        // Call the callback immediately for the first time
        func();
        throttleSeed.current = setTimeout(() => {
          throttleSeed.current = null;
        }, delay);
      }
    },
    [], // Empty dependency array for stable reference
  );

  return throttleFunction;
};
