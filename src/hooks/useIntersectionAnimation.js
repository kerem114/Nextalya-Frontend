// hooks/useIntersectionAnimation.js
import { useEffect, useRef } from "react";

export default function useIntersectionAnimation(className = "animated") {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(className);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [className]);

  return ref;
}
