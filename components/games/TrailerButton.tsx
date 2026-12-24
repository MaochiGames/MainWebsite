"use client"

import { useEffect, useRef, useState } from "react"
import { Play, X } from "lucide-react"

// Opens a YouTube trailer over the page. The player only loads while the window is open.
export function TrailerButton({ url, title }: { url: string; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    dialogRef.current?.showModal()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [isOpen])

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex h-14 items-center gap-3 px-3 font-action text-base uppercase transition-colors hover:text-lime"
      >
        <Play size={18} className="text-lime" /> Watch trailer
      </button>
      {isOpen && (
        <dialog
          ref={dialogRef}
          aria-label={`${title} trailer`}
          onClose={() => setIsOpen(false)}
          onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
          className="m-auto w-[min(92vw,calc(80vh*16/9))] max-w-none bg-transparent text-paper backdrop:bg-ink/90"
        >
          <button
            type="button"
            aria-label="Close trailer"
            onClick={() => dialogRef.current?.close()}
            className="mb-3 ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-paper/50 transition-colors hover:border-lime hover:text-lime"
          >
            <X size={22} />
          </button>
          <iframe
            src={url}
            title={`${title} trailer`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full bg-black"
          />
        </dialog>
      )}
    </>
  )
}
