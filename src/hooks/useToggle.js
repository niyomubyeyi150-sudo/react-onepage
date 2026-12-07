
import { useState } from "react";

// Custom Hook for switching between true and false
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue((previousValue) => !previousValue);
  }

  return [value, toggle];
}
