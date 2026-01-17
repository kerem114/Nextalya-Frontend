// components/StepCard.jsx
import React from "react";
import useIntersectionAnimation from "@/hooks/useIntersectionAnimation";

export default function StepCard({ number, title, text, image }) {
  const ref = useIntersectionAnimation();

  return (
    <div ref={ref} className="step-card animate-on-scroll">
      <div className="step-number">{number}</div>

      <div className="step-content">
        <h4>{title}</h4>
        <p>{text}</p>
      </div>

      <div className="step-visual">
        <img src={image} alt={title} className="w-100 rounded" loading="lazy" />
      </div>
    </div>
  );
}
