"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { GameMedia } from "@/components/games/GameMedia"
import { games } from "@/lib/games"

const fade = "transition-[opacity,visibility] duration-[340ms] ease-out motion-reduce:transition-none"
const circle = "flex h-14 w-14 items-center justify-center rounded-full border border-[#929590] transition-colors"

export function GameReel() {
  const [active, setActive] = useState(0)
  const previous = (active + games.length - 1) % games.length
  const next = (active + 1) % games.length

  // The slanted panels on either side preview the neighbouring games on wide screens.
  const sidePanel = (index: number, side: "left" | "right") => (
    <button
      type="button"
      aria-label={`Show ${games[index].name}`}
      onClick={() => setActive(index)}
      className={`group absolute inset-y-0 hidden w-[19.2%] bg-[#3a3a3a] lg:block ${
        side === "left"
          ? "left-0 [clip-path:polygon(0_0,100%_0,35%_100%,0_100%)]"
          : "right-0 [clip-path:polygon(65%_0,100%_0,100%_100%,0_100%)]"
      }`}
    >
      {games.map(
        (game, i) =>
          game.media && (
            <img
              key={game.name}
              src={game.media.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${fade} ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ),
      )}
      <span className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,10,10,0.85),rgba(9,10,10,0.65)_40%,#090a0a)]" />
      <span
        className={`absolute top-[47%] flex w-[90px] flex-col items-center gap-4 xl:w-[130px] ${side === "left" ? "left-[8%]" : "right-[8%]"}`}
      >
        <span className={`${circle} group-hover:border-lime group-hover:text-lime`}>
          {side === "left" ? <ArrowLeft size={22} /> : <ArrowRight size={22} />}
        </span>
        <span className="text-center text-sm font-semibold leading-tight xl:text-[15px]">{games[index].name}</span>
      </span>
    </button>
  )

  return (
    <section
      id="reels"
      aria-label="Game reels"
      className="relative isolate flex min-h-[max(80svh,600px)] flex-col overflow-hidden px-5 pb-8 pt-28 sm:px-8 md:pt-[150px] lg:min-h-[735px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -z-10 w-full -translate-x-1/2 bg-[#707070] lg:w-[71.1%] lg:[clip-path:polygon(17.6%_0,100%_0,82.4%_100%,0_100%)]"
      >
        {games.map(
          (game, index) =>
            game.media && (
              <div key={game.name} className={`absolute inset-0 ${fade} ${index === active ? "opacity-100" : "opacity-0"}`}>
                <GameMedia media={game.media} isActive={index === active} />
              </div>
            ),
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,10,9,0.87),rgba(9,10,9,0.4)_33%,rgba(9,10,9,0.5)_55%,rgba(9,10,9,0.97)_90%,#090a0a)]" />
      </div>

      {sidePanel(previous, "left")}
      {sidePanel(next, "right")}

      <div className="flex flex-1 flex-col items-center justify-center gap-8 lg:pointer-events-none">
        <div className="grid w-full lg:w-[592px]" aria-live="polite">
          {games.map((game, index) => (
            <div
              key={game.name}
              aria-hidden={index !== active}
              className={`col-start-1 row-start-1 flex flex-col items-center justify-center gap-12 ${fade} ${
                index === active ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="flex h-[clamp(64px,17vw,140px)] w-full items-center justify-center">
                <img src={game.title} alt={game.name} className="h-auto max-h-full max-w-full" />
              </div>
              <Link
                href={`/games/${game.slug}`}
                className="flex h-14 w-[214px] items-center justify-center bg-lime font-action text-base uppercase text-ink transition-colors [clip-path:polygon(15px_0,100%_0,calc(100%-15px)_100%,0_100%)] hover:bg-paper focus-visible:bg-paper lg:pointer-events-auto"
              >
                View game
              </Link>
            </div>
          ))}
        </div>
        <div className="flex gap-4 lg:hidden">
          <button type="button" aria-label="Previous game" onClick={() => setActive(previous)} className={circle}>
            <ArrowLeft size={22} />
          </button>
          <button type="button" aria-label="Next game" onClick={() => setActive(next)} className={circle}>
            <ArrowRight size={22} />
          </button>
        </div>
      </div>

      <div className="relative mx-auto mt-10 grid w-full grid-cols-3 gap-3 sm:gap-5 lg:w-[67.5%]">
        {games.map((game, index) => (
          <button
            key={game.name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={`flex items-baseline gap-2 border-t-[3px] pt-4 text-left transition-colors sm:gap-5 ${
              index === active ? "border-lime text-paper" : "border-paper/30 text-paper/70 hover:border-paper/70 hover:text-paper"
            }`}
          >
            <span className={`hidden font-label text-[13px] sm:inline ${index === active ? "text-lime" : ""}`}>0{index + 1}</span>
            <span className="text-sm font-medium leading-tight sm:text-lg">{game.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
