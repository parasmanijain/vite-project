import { useEffect, useState, useCallback } from "react";
import { useThrottle } from "../hooks/useThrottle";

// TypeScript 6.0: Enhanced interface definition with better type safety
interface WindowSize {
  readonly width: number;
  readonly height: number;
}

// TypeScript 6.0: Enhanced component typing
export const ThrottledResize = (): React.ReactElement => {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // TypeScript 6.0: Enhanced generic type inference for throttle function
  const throttle = useThrottle<() => void>();

  // TypeScript 6.0: useCallback for performance optimization
  const handleResize = useCallback(() => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });
  }, []);

  useEffect(() => {
    const throttledResize = () => throttle(handleResize, 500);

    window.addEventListener("resize", throttledResize);

    // Cleanup function to remove the event listener
    return () => {
      window.removeEventListener("resize", throttledResize);
    };
  }, [throttle, handleResize]);

  return (
    <div>
      <h1>Throttled Window Resize</h1>
      <p>Width: {windowSize.width}px</p>
      <p>Height: {windowSize.height}px</p>
    </div>
  );
};
