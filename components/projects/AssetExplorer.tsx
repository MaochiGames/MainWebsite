"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react"
import { games } from "@/lib/games"

export type AssetFolder = "CombatMech" | "EnvironmentArt"

// Assets with a folder show a random picture from public/AssetExplorer/<folder>, passed in by the page.
// "contain" fits a wide picture inside the circle; the others fill it.
const assets: { name: string; game: string; folder?: AssetFolder; image?: string; contain?: boolean }[] = [
  { name: "Combat mech", game: "Titan Zero Cold War", folder: "CombatMech", contain: true },
  { name: "Environment art", game: "ILAW", folder: "EnvironmentArt" },
  { name: "Card designs", game: "The Last Record", image: "/projects/card-art.webp" },
]

// Each asset holds for 7.4s, then takes 0.6s to fade to the next one.
const SLOT_MS = 8000
const fade = "transition-[opacity,visibility] duration-[600ms] ease-in-out motion-reduce:transition-none"
const button = "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-lime hover:text-ink"

// A random index that is never the same as the current one, unless there is only one to pick from.
const pickOther = (current: number, count: number) =>
  count < 2 ? 0 : (current + 1 + Math.floor(Math.random() * (count - 1))) % count

export function AssetExplorer({ images }: { images: Record<AssetFolder, string[]> }) {
  const [active, setActive] = useState(0)
  const [picks, setPicks] = useState<Record<AssetFolder, number>>({ CombatMech: 0, EnvironmentArt: 0 })
  const [isPaused, setIsPaused] = useState(false)
  const step = (by: number) => {
    const next = (active + by + assets.length) % assets.length
    const folder = assets[next].folder
    if (folder) setPicks((current) => ({ ...current, [folder]: pickOther(current[folder], images[folder].length) }))
    setActive(next)
  }

  // The first pick happens in the browser, so the server and browser start from the same picture.
  useEffect(() => {
    const random = (folder: AssetFolder) => Math.floor(Math.random() * Math.max(images[folder].length, 1))
    setPicks({ CombatMech: random("CombatMech"), EnvironmentArt: random("EnvironmentArt") })
  }, [images])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsPaused(true)
  }, [])

  // Restarts on every change, so a click always gives the new asset its full time.
  useEffect(() => {
    if (isPaused) return
    const timer = setTimeout(() => step(1), SLOT_MS)
    return () => clearTimeout(timer)
  }, [active, isPaused])

  return (
    <section id="assets" className="scroll-mt-20 overflow-hidden bg-paper px-5 py-16 text-ink sm:px-8 lg:px-[82px] lg:py-7">
      <div className="mx-auto grid max-w-[1276px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_55%]">
        <div>
          <p className="font-label text-[13px] uppercase">
            01<span className="mx-6">/</span>Game assets
          </p>
          <h2 className="mt-8 font-heading text-[clamp(3.5rem,7.5vw,112px)] uppercase leading-[0.88]">
            Asset
            <br />
            Explorer
          </h2>
          <div className="mt-10 grid lg:mt-14">
            {assets.map((asset, index) => (
              <div
                key={asset.name}
                aria-hidden={index !== active}
                className={`col-start-1 row-start-1 ${fade} ${index === active ? "visible opacity-100" : "invisible opacity-0"}`}
              >
                <p className="font-label text-[13px]">
                  0{index + 1}
                  <span className="mx-6">/</span>0{assets.length}
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight lg:text-4xl">{asset.name}</h3>
                <Link href={`/games/${games.find(({ name }) => name === asset.game)?.slug}`} className="mt-3 inline-flex items-center gap-3 text-lg font-medium underline-offset-4 hover:underline">
                  {asset.game} <ArrowUpRight size={18} />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-10 flex gap-4 lg:mt-14">
            <button type="button" aria-label="Previous asset" onClick={() => step(-1)} className={button}>
              <ArrowLeft size={22} />
            </button>
            <button type="button" aria-label="Next asset" onClick={() => step(1)} className={button}>
              <ArrowRight size={22} />
            </button>
            <button
              type="button"
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setIsPaused((paused) => !paused)}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink/40 transition-colors hover:border-ink"
            >
              {isPaused ? <Play size={20} /> : <Pause size={20} />}
            </button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[714px]">
          <img src="/projects/dial-scale.svg" alt="" className="absolute inset-0 h-full w-full" />
          <img src="/projects/dial-rotor.svg" alt="" className="dial-rotor absolute left-[4.6%] top-[4.6%] h-[90.8%] w-[90.8%]" />
          <div className="absolute inset-[10.9%] overflow-hidden rounded-full bg-[#c4c4c4]">
            {assets.map((asset, index) => (
              <div
                key={asset.name}
                aria-hidden={index !== active}
                className={`absolute inset-0 flex items-center justify-center ${fade} ${
                  index === active ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                {asset.folder && images[asset.folder].length > 0 ? (
                  // #222 continues the background of the mech pictures, which don't fill the circle.
                  <div className="relative h-full w-full bg-[#222]">
                    {images[asset.folder].map((src, i) => {
                      const isPicked = i === picks[asset.folder!]
                      return (
                        <img
                          key={src}
                          src={src}
                          alt={isPicked ? `${asset.name} from ${asset.game}` : ""}
                          loading="lazy"
                          className={`absolute ${
                            asset.contain
                              ? "left-[-5%] top-1/2 w-[108%] max-w-none -translate-y-1/2"
                              : "inset-0 h-full w-full object-cover"
                          } ${isPicked ? "" : "invisible"}`}
                        />
                      )
                    })}
                  </div>
                ) : asset.image ? (
                  <img src={asset.image} alt={`${asset.name} from ${asset.game}`} className="h-full w-full object-cover" />
                ) : (
                  <span className="font-label text-xs uppercase sm:text-base">[ {asset.name} ]</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
