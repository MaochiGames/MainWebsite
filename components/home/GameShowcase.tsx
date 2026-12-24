"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { GameMedia } from "@/components/games/GameMedia"
import { games, type Media } from "@/lib/games"

const arrowClass =
  "flex h-12 w-12 items-center justify-center rounded-full border border-[#929590] text-paper transition-colors hover:border-lime hover:text-lime lg:absolute lg:top-1/2 lg:h-14 lg:w-14 lg:-translate-y-1/2"

function HeroMedia({ media, isActive }: { media: Media; isActive: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 -z-10 transition-opacity duration-[340ms] ease-out motion-reduce:transition-none ${
        isActive ? "opacity-100" : "opacity-0"
      }`}
    >
      <GameMedia media={media} isActive={isActive} />
      {/* Keeps the menu, title and tabs readable over bright footage */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,10,10,0.8),rgba(9,10,10,0.5)_30%,rgba(9,10,10,0.5)_60%,#090a0a)]" />
    </div>
  )
}

export function GameShowcase() {
  const [active, setActive] = useState(0)
  const step = (by: number) => setActive((current) => (current + by + games.length) % games.length)

  return (
    <section
      id="home"
      aria-label="Featured games"
      className="relative isolate flex min-h-[max(100svh,640px)] flex-col bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,#707070_0%,#3a3a3a_45%,#090a0a_100%)] px-5 pb-10 pt-28 sm:px-8 md:pt-[150px] lg:px-[68px] lg:pb-12"
    >
      {games.map(
        (game, index) => game.media && <HeroMedia key={game.name} media={game.media} isActive={index === active} />,
      )}

      <div className="relative flex flex-1 flex-col items-center justify-center gap-8">
        <div className="grid w-full" aria-live="polite">
          {games.map((game, index) => (
            <div
              key={game.name}
              aria-hidden={index !== active}
              className={`col-start-1 row-start-1 flex flex-col items-center justify-center text-center transition-[opacity,visibility] duration-[340ms] ease-out motion-reduce:transition-none ${
                index === active ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <p className="font-label text-xs uppercase tracking-[0.08em] text-lime sm:text-sm">
                {game.status}
                <span className="mx-3 sm:mx-8">/</span>
                {game.genre}
              </p>
              <div className="my-10 flex h-[clamp(64px,18vw,150px)] w-full items-center justify-center sm:my-14">
                <img
                  src={game.title}
                  alt={game.name}
                  className={`${game.titleClass} h-auto max-h-full max-w-full lg:max-w-[70%]`}
                />
              </div>
              <Link
                href={`/games/${game.slug}`}
                className="flex h-14 w-[230px] items-center justify-center bg-lime font-action text-base uppercase text-ink transition-colors [clip-path:polygon(15px_0,100%_0,calc(100%-15px)_100%,0_100%)] hover:bg-paper focus-visible:bg-paper"
              >
                Discover game
              </Link>
              {!game.media && (
                <p className="mt-10 font-label text-xs uppercase text-paper/60 sm:text-sm">
                  [ Video / Gameplay 0{index + 1} ]
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-4 lg:contents">
          <button type="button" aria-label="Previous game" onClick={() => step(-1)} className={`${arrowClass} lg:left-0`}>
            <ArrowLeft size={22} />
          </button>
          <button type="button" aria-label="Next game" onClick={() => step(1)} className={`${arrowClass} lg:right-0`}>
            <ArrowRight size={22} />
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
        {games.map((game, index) => {
          const isActive = index === active
          return (
            <button
              key={game.name}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              className={`flex items-start gap-3 border-b-[3px] pb-4 text-left transition-colors lg:items-center lg:gap-6 ${
                isActive ? "border-lime text-paper" : "border-paper/30 text-paper/70 hover:border-paper/70 hover:text-paper"
              }`}
            >
              <span
                aria-hidden="true"
                className={`hidden h-16 w-[113px] shrink-0 items-center justify-center font-label text-base text-ink/70 lg:flex ${
                  isActive ? "border border-lime bg-[#cfcfcf]" : "bg-[#858585]"
                }`}
              >
                0{index + 1}
              </span>
              <span className="min-w-0">
                <span className={`hidden font-label text-xs uppercase sm:block lg:text-[13px] ${isActive ? "text-lime" : ""}`}>
                  {isActive ? "Now showing" : game.genre}
                </span>
                <span className="block text-sm font-semibold leading-tight tracking-tight sm:mt-1 sm:text-lg xl:text-2xl">
                  {game.name}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
