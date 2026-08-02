"use client";

import { DEFAULT_WATCHES } from "@/lib/seed/default-watches";
import { useEffect, useState } from "react";

const images = DEFAULT_WATCHES.map((w) => ({ src: w.imageUrl, alt: w.name }));

export function HeroImage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div
        className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed"
        style={{ borderColor: "hsl(43 74% 55% / 0.35)", margin: "-16px" }}
      />
      <div
        className="animate-pulse-ring absolute inset-0 rounded-full"
        style={{ boxShadow: "0 0 60px 20px hsl(43 74% 55% / 0.25)", margin: "-8px" }}
      />
      <div
        className="relative h-64 w-64 overflow-hidden rounded-full border-2 sm:h-72 sm:w-72"
        style={{ borderColor: "hsl(43 74% 55% / 0.6)" }}
      >
        {images.map((img, i) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: i === current ? 1 : 0,
              transition: "opacity 0.6s ease-in-out",
            }}
          />
        ))}
      </div>
    </div>
  );
}
