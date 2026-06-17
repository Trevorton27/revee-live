"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const IMAGES = [
  "/slides/2019-11-01_17-10-48.jpg",
  "/slides/2019-11-01_17-11-21.jpg",
  "/slides/2019-11-01_17-13-02.jpg",
  "/slides/2019-11-01_17-13-38.jpg",
  "/slides/2019-11-01_19-24-37.jpg",
  "/slides/2019-11-01_19-25-13.jpg",
  "/slides/2019-11-01_19-25-45.jpg",
  "/slides/2019-11-01_19-26-32.jpg",
  "/slides/2019-11-01_19-27-07.jpg",
  "/slides/2019-11-01_19-27-34.jpg",
  "/slides/2019-11-01_17-09-07.jpg",
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + IMAGES.length) % IMAGES.length);
  const next = () => setCurrent((c) => (c + 1) % IMAGES.length);

  return (
    /* 950×950 on desktop, 701×701 tablet, 320×320 mobile — matching Smart Slider dimensions */
    <div className="relative mx-auto overflow-hidden"
      style={{ width: "min(950px, 100%)", aspectRatio: "1 / 1" }}>
      {IMAGES.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`Revee salon photo ${i + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 700px) 320px, (max-width: 1199px) 701px, 950px"
            priority={i === 0}
          />
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 flex items-center justify-center rounded-full z-10 text-2xl leading-none"
        aria-label="Previous"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 flex items-center justify-center rounded-full z-10 text-2xl leading-none"
        aria-label="Next"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === current ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
