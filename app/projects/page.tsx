import { readdirSync } from "node:fs"
import path from "node:path"
import { Caveat } from "next/font/google"
import { ArrowDown } from "lucide-react"
import { AssetExplorer } from "@/components/projects/AssetExplorer"
import { ClientWorks } from "@/components/projects/ClientWorks"
import { GameplayClips } from "@/components/projects/GameplayClips"
import { GameReel } from "@/components/projects/GameReel"
import { PhotoSlideshow } from "@/components/projects/PhotoSlideshow"

const caveat = Caveat({ subsets: ["latin"], weight: "700" })

// Lists the pictures in a folder inside public, in file name order. New ones are picked up on the next build.
function getImages(folder: string) {
  try {
    return readdirSync(path.join(process.cwd(), "public", folder))
      .filter((file) => /\.(webp|png|jpe?g|avif)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
      .map((file) => `/${folder}/${encodeURIComponent(file)}`)
  } catch {
    return []
  }
}

const chapters = [
  { id: "reels", label: "Game reels" },
  { id: "assets", label: "Assets" },
  { id: "clips", label: "Clips" },
  { id: "behind-the-scenes", label: "Behind the scenes" },
  { id: "client-works", label: "Client works" },
]

// A photo with a folder plays every picture in it as a slideshow. Without one, it shows a grey placeholder.
const photos = [
  {
    caption: "In the lab",
    placeholder: "Photo / Development",
    folder: "behind-the-scenes/in-the-lab",
    className: "-rotate-[8deg]",
    shade: "bg-[#c4c4c4]",
  },
  {
    caption: "Playtest day",
    placeholder: "Photo / Playtest",
    folder: "behind-the-scenes/playtest-day",
    className: "-mt-3 ml-auto rotate-[8deg] sm:-ml-14 sm:mt-24",
    shade: "bg-[#a0a0a0]",
    tape: true,
  },
]

export default function ProjectsPage() {
  return (
    <main className="overflow-x-clip bg-ink font-inter text-paper">
      <h1 className="sr-only">Projects</h1>

      <GameReel />

      <nav aria-label="On this page" className="overflow-x-auto bg-[#131615] [scrollbar-width:none]">
        <ul className="mx-auto flex w-max max-w-[1276px] gap-8 px-5 sm:px-8 lg:w-full lg:justify-between xl:px-0">
          {chapters.map(({ id, label }, index) => (
            <li key={id}>
              <a href={`#${id}`} className="flex h-20 items-center gap-4 whitespace-nowrap font-medium transition-colors hover:text-lime lg:h-[103px] lg:text-lg">
                <span className="font-label text-[13px] text-lime">0{index}</span>
                {label}
                <ArrowDown size={18} className="text-paper/60 lg:ml-4" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <AssetExplorer images={{ CombatMech: getImages("AssetExplorer/CombatMech"), EnvironmentArt: getImages("AssetExplorer/EnvironmentArt") }} />
      <GameplayClips />

      <section id="behind-the-scenes" className="scroll-mt-20 overflow-hidden bg-paper px-5 py-16 text-ink sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1276px] gap-14 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-8">
          <div className="lg:pt-8">
            <p className="font-label text-[13px] uppercase">
              03<span className="mx-6">/</span>Studio journal
            </p>
            <h2 className="mt-10 font-heading text-[clamp(3.5rem,7vw,100px)] uppercase leading-[0.92]">
              Behind
              <br />
              the scenes
            </h2>
            <p className="mt-10 max-w-[440px] text-lg leading-relaxed lg:text-xl">
              From the first build to the next playtest, see how the team puts a game together.
            </p>
          </div>
          <div className="mx-auto flex w-full max-w-[780px] flex-col px-3 sm:flex-row sm:px-6 sm:pb-6">
            {photos.map((photo) => (
              <figure
                key={photo.caption}
                className={`relative w-[78%] bg-white p-3.5 text-ink shadow-[0_10px_30px_rgba(9,10,10,0.18)] sm:h-fit sm:w-[56%] sm:shrink-0 lg:p-4 ${photo.className}`}
              >
                {photo.tape && <span aria-hidden="true" className="absolute -top-7 left-[22%] h-11 w-[42%] -rotate-[13deg] bg-lime" />}
                <div className={`relative flex aspect-[401/374] overflow-hidden items-center justify-center font-label text-[11px] uppercase text-ink/70 sm:text-sm ${photo.shade}`}>
                  [ {photo.placeholder} ]
                  {photo.folder && <PhotoSlideshow photos={getImages(photo.folder)} alt={photo.caption} />}
                </div>
                <figcaption className={`${caveat.className} py-5 text-center text-3xl lg:py-7 lg:text-[40px]`}>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ClientWorks />
    </main>
  )
}
