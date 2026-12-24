import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { GameMedia } from "@/components/games/GameMedia"
import { games } from "@/lib/games"

const perforations = "h-3.5 bg-[repeating-linear-gradient(90deg,#090a0a_0_18px,transparent_18px_30px)]"

export function GameplayClips() {
  return (
    <section id="clips" className="scroll-mt-20 overflow-hidden pb-20 pt-16 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-[1276px] px-5 sm:px-8 xl:px-0">
        <p className="font-label text-[13px] uppercase text-lime">
          02<span className="mx-6">/</span>In motion
        </p>
        <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-heading text-[clamp(3.25rem,6.7vw,96px)] uppercase leading-none">Gameplay clips</h2>
          <p className="flex items-center gap-3 text-paper/70 md:pb-2 lg:text-lg">
            Select a title to explore the game <ArrowUpRight size={18} />
          </p>
        </div>
      </div>

      {/* The strip is wider than the page so its tilted ends stay out of view */}
      <div className="relative -left-[5%] mt-[calc(4vw+2rem)] w-[110%] -rotate-[4deg] bg-[#232625] py-2.5">
        <div className={perforations} />
        <div className="flex snap-x gap-2.5 overflow-x-auto px-[6%] py-3 [scrollbar-width:none] md:px-[5%]">
          {games.map((game, index) => (
            <Link
              key={game.name}
              href={`/games/${game.slug}`}
              className="group relative aspect-[463/335] w-[76%] shrink-0 snap-center overflow-hidden bg-[#a8a8a8] md:w-auto md:flex-1"
            >
              {game.media ? (
                <GameMedia media={game.media} />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center font-label text-xs uppercase text-ink">
                  [ Video / Gameplay clip 0{index + 1} ]
                </span>
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 via-50% to-transparent" />
              <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-lg font-semibold lg:inset-x-7 lg:bottom-7 lg:text-2xl">
                {game.name}
                <ArrowUpRight className="shrink-0 text-lime transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <div className={perforations} />
      </div>
    </section>
  )
}
