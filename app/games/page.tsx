import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { GameMedia } from "@/components/games/GameMedia"
import { TrailerButton } from "@/components/games/TrailerButton"
import { PartnerMarquee } from "@/components/home/PartnerMarquee"
import { games } from "@/lib/games"

const [titanZero, ilaw, lastRecord] = games

const chapters = [...games.map(({ slug, name }) => ({ id: slug, label: name })), { id: "partners", label: "Partners" }]

const sectionClass =
  "relative isolate flex scroll-mt-20 items-center overflow-hidden px-5 py-20 sm:px-8 lg:min-h-[752px] lg:px-[82px] lg:py-0"
const gridClass = "mx-auto grid w-full max-w-[1276px] items-center gap-14"
const labelClass = "font-label text-[13px] uppercase tracking-[0.04em] text-lime"
const copyClass = "max-w-[440px] text-lg leading-relaxed lg:text-xl"
const buttonClass =
  "flex h-14 w-[216px] items-center justify-center gap-3 bg-lime font-action text-base uppercase text-ink transition-colors [clip-path:polygon(15px_0,100%_0,calc(100%-15px)_100%,0_100%)] hover:bg-paper focus-visible:bg-paper"

const Slash = () => <span className="mx-4 sm:mx-7">/</span>

const cards = [
  { file: "card-I", alt: "Surface Cleaning card", className: "left-0 top-[13%] -rotate-[15deg]" },
  { file: "card-III", alt: "Absorbent Pad card", className: "right-0 top-[13%] rotate-[15deg]" },
  { file: "card-II", alt: "Stabilizing Weights card", className: "left-1/2 top-0 -translate-x-1/2" },
]

export default function GamesPage() {
  return (
    <main className="overflow-x-clip bg-ink font-inter text-paper">
      <div className="px-5 pb-12 pt-28 sm:px-8 md:pt-[170px] lg:px-[70px] lg:pb-16">
        <div className="mx-auto flex max-w-[1300px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <h1 className="font-heading text-[clamp(3.75rem,6.7vw,96px)] uppercase leading-none">Our games</h1>
          <nav aria-label="On this page">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:gap-10 lg:gap-14">
              {chapters.map(({ id, label }, index) => (
                <li key={id}>
                  <a href={`#${id}`} className="block py-1 transition-colors hover:text-lime">
                    <span className="block font-label text-[13px] text-lime">0{index + 1}</span>
                    <span className="mt-1 flex items-center gap-3 font-medium lg:text-lg">
                      {label} <ArrowDown size={16} className="shrink-0" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <section id={titanZero.slug} className={sectionClass}>
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {titanZero.media && <GameMedia media={titanZero.media} />}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,10,10,0.94)_20%,rgba(9,10,10,0.6)_75%,rgba(9,10,10,0.8))]" />
          <div className="absolute inset-y-0 right-0 w-full bg-[linear-gradient(rgba(245,245,241,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(245,245,241,0.075)_1px,transparent_1px)] bg-[length:64px_64px] lg:w-[57.5%]" />
        </div>
        <div className={`${gridClass} lg:grid-cols-[minmax(0,1fr)_minmax(0,49%)]`}>
          <div>
            <p className={labelClass}>
              01
              <Slash />
              VR combat<span className="mx-4 sm:mx-7">•</span>Out now
            </p>
            <h2 className="mt-10">
              <img src={titanZero.title} alt={titanZero.name} className="h-auto w-full max-w-[555px]" />
            </h2>
            <p className={`${copyClass} mt-10`}>
              Step into the cockpit of a combat mech in virtual reality. Available now on Meta.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href={`/games/${titanZero.slug}`} className={buttonClass}>
                Game details <ArrowUpRight size={18} />
              </Link>
              {titanZero.trailerUrl && <TrailerButton url={titanZero.trailerUrl} title={titanZero.name} />}
            </div>
          </div>
          <div className="relative mx-auto flex aspect-[565/540] w-full max-w-[565px] items-center justify-center">
            {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map(
              (corner) => (
                <span key={corner} aria-hidden="true" className={`absolute h-8 w-8 border-lime ${corner}`} />
              ),
            )}
            <img src="/games-page/mech.webp" alt="Destructor, a combat mech from Titan Zero Cold War" loading="lazy" className="h-auto max-h-[94%] w-full object-contain" />
          </div>
        </div>
      </section>

      <section
        id={ilaw.slug}
        className={`${sectionClass} bg-[radial-gradient(ellipse_55%_75%_at_25%_35%,#3a3a3a,#131414_75%,#0c0d0d)] !pb-0 lg:items-stretch`}
      >
        <div className={`${gridClass} lg:grid-cols-[minmax(0,650px)_minmax(0,1fr)] lg:gap-10`}>
          <div className="lg:order-2 lg:pl-4">
            <p className={labelClass}>
              02
              <Slash />
              Psychological horror
            </p>
            <h2 className="mt-12">
              <img src={ilaw.title} alt={ilaw.name} className="h-auto w-[78%] max-w-[420px]" />
            </h2>
            <p className={`${copyClass} mt-14`}>
              A first-person psychological horror game.
              <br />
              Coming soon.
            </p>
            <Link href={`/games/${ilaw.slug}`} className={`${buttonClass} mt-10`}>
              Game details <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* An open door: the key art shows through the doorway and its light falls across the floor */}
          <div className="relative mx-auto aspect-[650/652] w-full max-w-[650px] self-end">
            <div className="absolute left-[31.5%] top-0 h-[70.3%] w-[37%] overflow-hidden shadow-[0_0_90px_rgba(120,160,210,0.25)]">
              <img
                src={ilaw.media?.image}
                alt="A figure floating above a yard at night"
                loading="lazy"
                className="h-full w-full object-cover object-[45%_50%] brightness-125"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[29.8%] w-full bg-[linear-gradient(#5d6f85,#0c0d0d)] [clip-path:polygon(31.5%_0,68.5%_0,100%_100%,0_100%)]"
            />
            <div
              aria-hidden="true"
              className="absolute left-[29.8%] top-0 h-[70.3%] w-[10.5%] bg-[#141415] [clip-path:polygon(0_0,100%_6.3%,100%_93.9%,0_100%)]"
            >
              <span className="absolute right-[15%] top-[52%] h-[7px] w-[7px] rounded-full bg-[#b9b9b9]" />
            </div>
          </div>
        </div>
      </section>

      <section id={lastRecord.slug} className={sectionClass}>
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {lastRecord.media && <GameMedia media={lastRecord.media} />}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,10,10,0.95)_20%,rgba(9,10,10,0.72)_70%,rgba(9,10,10,0.85))]" />
        </div>
        <div className={`${gridClass} lg:grid-cols-[minmax(0,1fr)_minmax(0,58%)] lg:gap-6`}>
          <div>
            <p className={labelClass}>
              03
              <Slash />
              Roguelite deckbuilder
            </p>
            <h2 className="mt-10">
              <img src={lastRecord.title} alt={lastRecord.name} className="h-auto w-full max-w-[485px]" />
            </h2>
            <p className={`${copyClass} mt-12`}>
              Build a deck and restore the records history tried to erase. Coming soon.
            </p>
            <Link href={`/games/${lastRecord.slug}`} className={`${buttonClass} mt-10`}>
              Game details <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="relative mx-auto aspect-[760/530] w-[92%] max-w-[740px]">
            {cards.map((card) => (
              <img
                key={card.file}
                src={`/games-page/${card.file}.webp`}
                alt={card.alt}
                loading="lazy"
                className={`absolute w-[38%] drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)] ${card.className}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="partners" aria-label="Partners" className="scroll-mt-20 bg-white">
        <PartnerMarquee tilted={false} />
      </section>
    </main>
  )
}
