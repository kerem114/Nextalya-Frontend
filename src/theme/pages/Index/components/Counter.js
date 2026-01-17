// components/Counter.js
import React, { useEffect, useState } from "react";

export default function Counter({ target }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = target / 100;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      setValue(Math.floor(current));
    }, 20);

    return () => clearInterval(timer);
  }, [target]);

  const format = v => {
    if (v >= 1_000_000) return Math.floor(v / 1_000_000) + "M+";
    if (v >= 1_000) return Math.floor(v / 1_000) + "K+";
    return v;
  };

  return <h3 className="stat-number">{format(value)}</h3>;
}
