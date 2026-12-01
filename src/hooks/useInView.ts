import { useEffect, useRef, useState } from "react";

/**
 * Tells us when an element has scrolled into view.
 * Returns a ref to attach to the element and a boolean that flips to true once
 * it is visible. It only fires once, so animations do not replay on scroll back up.
 */
export function useInView<ElementType extends HTMLElement>() {
  const elementRef = useRef<ElementType>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { elementRef, isInView };
}
