
import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  // Read the saved value when the Hook first runs
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);

      return item !== null ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Could not read localStorage:", error);
      return initialValue;
    }
  });

  // Save the value whenever it changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("Could not save to localStorage:", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
