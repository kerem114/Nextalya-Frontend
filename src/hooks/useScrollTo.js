import { useCallback } from "react";

const useScrollTo = (yOffset = 0) => {
  const scrollTo = useCallback(
    id => e => {
      e.preventDefault();

      const element = document.querySelector(id);
      if (!element) return;

      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
    },
    [yOffset]
  );

  return scrollTo;
};

export default useScrollTo;
