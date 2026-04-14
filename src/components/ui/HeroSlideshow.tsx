"use client";

import React, { useState, useEffect } from "react";
import { Reveal } from "./Reveal";

const images = [
  "https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/hero-home-img-1.webp",
  "https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/hero-home-img-2.webp",
  "https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/hero-home-img-3.webp"
];

export const HeroSlideshow = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slideshow-container">
      {images.map((img, index) => (
        <div
          key={img}
          className={`slideshow-item ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
      <div className="slideshow-overlay" />
    </div>
  );
};
