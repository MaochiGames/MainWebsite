import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { GameMedia } from "@/components/games/GameMedia"
import { TrailerPlayer } from "@/components/games/TrailerPlayer"
import { games } from "@/lib/games"

type Props = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const game = games.find(({ slug }) => slug === params.slug)
  return game ? { title: `${game.name} | Labrats Studio`, description: game.description } : {}
}

const buttonClass =
  "mt-12 flex h-14 w-[240px] items-center justify-center gap-3 bg-lime font-action text-lg uppercase text-ink transition-colors [clip-path:polygon(15px_0,100%_0,calc(100%-15px)_100%,0_100%)] hover:bg-paper focus-visible:bg-paper lg:mt-24"

export default function GameDetailPage({ params }: Props) {
  const index = games.findIndex(({ slug }) => slug === params.slug)
  if (index < 0) notFound()
  const game = games[index]
  const next = games[(index + 1) % games.length]

  return (
    <main className="bg-ink px-5 pb-20 pt-28 font-inter text-paper sm:px-8 md:pt-[160px] lg:px-[82px]">
      <div className="mx-auto max-w-[1276px]">
        <Link href="/games" className="inline-flex items-center gap-3 py-1 text-lg transition-colors hover:text-lime">
          <ArrowLeft size={18} /> All games
        </Link>
        <h1 className="mt-10 font-heading text-[clamp(3.5rem,7.6vw,110px)] uppercase leading-[0.9]">{game.name}</h1>

        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,64.3%)_minmax(0,1fr)] lg:gap-11">
          <div className="relative aspect-video self-start overflow-hidden bg-[#bdbdbd]">
            {game.trailerUrl && game.media ? (
              <TrailerPlayer url={game.trailerUrl} title={game.name} poster={game.media.image} />
            ) : (
              game.media && <GameMedia media={game.media} />
            )}
          </div>
          <div className="lg:pt-6">
            <p className="font-label text-sm uppercase tracking-[0.04em] text-lime">{game.status}</p>
            <h2 className="mt-8 text-3xl font-semibold tracking-tight lg:mt-10">{game.genre}</h2>
            <p className="mt-6 max-w-[420px] text-lg leading-relaxed lg:mt-10 lg:text-[21px]">{game.description}</p>
            {game.storeUrl ? (
              <a href={game.storeUrl} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                Get it on Meta <ArrowUpRight size={20} />
              </a>
            ) : (
              <Link href="/contact" className={buttonClass}>
                Contact the team <ArrowUpRight size={20} />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-16 flex justify-end lg:mt-20">
          <Link
            href={`/games/${next.slug}`}
            aria-label={`Next game: ${next.name}`}
            className="inline-flex items-center gap-4 py-1 text-xl transition-colors hover:text-lime"
          >
            Next game <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </main>
  )
}
