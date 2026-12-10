import { useState, useEffect } from "react";

// Returns `value` only after it has stopped changing for `delay` ms.
export default function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    // cleanup: cancel the previous timer if value changes before delay ends
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
