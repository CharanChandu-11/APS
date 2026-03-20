import { useState, useEffect, useRef } from "react";

/**
 * useInView — fires once when the element enters the viewport.
 * @param {number} threshold — 0 to 1, portion of element visible before triggering
 * @returns {[React.RefObject, boolean]}
 */
export function useInView(threshold = 0.1) { // Lowered threshold slightly for better reliability
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el); // Stop observing once visible to save performance
        }
      },
      { threshold, rootMargin: "50px" } // Added rootMargin to trigger slightly before it hits the viewport
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}