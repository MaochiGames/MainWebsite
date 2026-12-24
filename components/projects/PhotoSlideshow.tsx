"use client"

import { useEffect, useState } from "react"

// Each photo holds for 5s, then takes 0.8s to fade into the next one.
const SLOT_MS = 5800

// Fills its parent. A single photo, or a visitor who prefers reduced motion, gets a still picture.
export function PhotoSlideshow({ photos, alt }: { photos: string[]; alt: string }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => setActive((current) => (current + 1) % photos.length), SLOT_MS)
    return () => clearInterval(timer)
  }, [photos.length])

  return (
    <>
      {photos.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={index === active ? alt : ""}
          loading="lazy"
          // The frame is nearly square, so wide pictures are cropped, slightly left of centre to suit editor screenshots.
          className={`absolute inset-0 h-full w-full object-cover object-[20%_50%] transition-opacity duration-[800ms] ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  )
}
