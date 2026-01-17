// components/FeatureCard.jsx
import React from "react";

import useIntersectionAnimation from "@/hooks/useIntersectionAnimation";

export default function FeatureCard({ icon, title, text }) {
  const ref = useIntersectionAnimation();

  return (
    <div ref={ref} className="feature-card animate-on-scroll">
      <div className="feature-icon">{icon}</div>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
}
