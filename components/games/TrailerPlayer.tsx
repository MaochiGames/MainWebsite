"use client"

import { useState } from "react"
import { Play } from "lucide-react"

// Shows a poster with a play button. YouTube only loads once the visitor presses play.
export function TrailerPlayer({ url, title, poster }: { url: string; title: string; poster: string }) {
  const [isPlaying, setIsPlaying] = useState(false)

  if (isPlaying) {
    return (
      <iframe
        src={url}
        title={`${title} trailer`}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    )
  }

  return (
    <button
      type="button"
      aria-label={`Play the ${title} trailer`}
      onClick={() => setIsPlaying(true)}
      className="group absolute inset-0 flex items-center justify-center"
    >
      <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute inset-0 bg-ink/30 transition-colors group-hover:bg-ink/10" />
      <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-lime text-ink transition-transform group-hover:scale-110 motion-reduce:transition-none sm:h-24 sm:w-24">
        <Play size={34} className="ml-1 fill-current" />
      </span>
    </button>
  )
}
