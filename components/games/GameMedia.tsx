"use client"

import { useEffect, useRef, useState } from "react"
import type { Media } from "@/lib/games"

// Fills its parent. Shows the image straight away, then fades the video in over it once it is playing.
// The video only loads and plays while it is active and on screen. If there is no video, it cannot play,
// or the visitor prefers reduced motion, the image stays.
export function GameMedia({ media, isActive = true }: { media: Media; isActive?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !isActive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    })
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [isActive])

  return (
    <>
      <img src={media.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {media.video && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setIsPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        >
          {media.video.webm && <source src={media.video.webm} type='video/webm; codecs="av01.0.05M.08"' />}
          {media.video.mp4 && <source src={media.video.mp4} type="video/mp4" />}
        </video>
      )}
    </>
  )
}
