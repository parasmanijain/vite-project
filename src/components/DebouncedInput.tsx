import { useState, useCallback } from "react";
import type { ChangeEvent } from "react";
import { useDebounce } from "../hooks/useDebounce";

// TypeScript 6.0: Enhanced component typing with better props interface
export const DebouncedInput = (): React.ReactElement => {
  const [value, setValue] = useState<string>("");
  const [debouncedValue, setDebouncedValue] = useState<string>("");

  // TypeScript 6.0: Enhanced generic type inference for debounce function
  const debounce = useDebounce<() => void>();

  // TypeScript 6.0: useCallback for performance optimization with proper typing
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;
      setValue(newValue);

      // Use the debounce function to delay updating the debounced value
      debounce(() => {
        setDebouncedValue(newValue);
      }, 500); // Debounce delay set to 500ms
    },
    [debounce] // Dependency array with debounce function
  );

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Type something..."
        aria-label="Debounced input field"
      />
      <p>Debounced Value: {debouncedValue}</p>
    </div>
  );
};
