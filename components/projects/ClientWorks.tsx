"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { GameMedia } from "@/components/games/GameMedia"

const projects = [
  {
    file: "Project_Odyssey_Science",
    title: "Odyssey: The Story of Science",
    client: "The Young Socratics",
    work: "Level design / Gameplay mechanics",
    url: "https://store.steampowered.com/app/558110/Odyssey__The_Story_of_Science/",
  },
  {
    file: "Project_OperationSatoshi",
    title: "Operation Satoshi",
    client: "MXS Games",
    work: "Gameplay mechanics / Multiplayer / Level design",
    url: "https://www.metaxseed.io",
  },
  {
    file: "Project_ZedChampions",
    title: "Zed Champions",
    client: "Zed",
    work: "Gameplay mechanics / Level design / UI/UX",
    url: "https://zedchampions.com",
  },
  {
    file: "Project_MyTownWorld",
    title: "My Town World of Games",
    client: "My Town Games Ltd",
    work: "Gameplay mechanics / Level design",
    url: "https://my-town.com/join-the-exciting-3d-world-of-my-town/",
  },
  {
    file: "Project_Tinker",
    title: "Tinker VR",
    client: "Tinker Studio",
    work: "Gameplay mechanics / Multiplayer / Level design",
    url: "https://www.tinkerstudio.io",
  },
  {
    file: "Project_DragonFistVR",
    title: "Dragon Fist VR",
    client: "Ben Olding Games",
    work: "Gameplay mechanics / Multiplayer",
    url: "https://store.steampowered.com/app/1481780/Dragon_Fist_VR_Kung_Fu/",
  },
]

export function ClientWorks() {
  // The videos are large, so each one only loads when a mouse or keyboard user lands on its card.
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="client-works" className="scroll-mt-20 px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1276px]">
        <p className="font-label text-[13px] uppercase text-lime">
          04<span className="mx-6">/</span>For other studios
        </p>
        <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-heading text-[clamp(3.25rem,6.7vw,96px)] uppercase leading-none">Client works</h2>
          <p className="text-paper/70 md:pb-2 lg:text-lg">Games we helped other studios build</p>
        </div>
        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.file}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(project.file)}
              onPointerLeave={() => setHovered(null)}
              onFocus={(event) => event.currentTarget.matches(":focus-visible") && setHovered(project.file)}
              onBlur={() => setHovered(null)}
              className="group relative block aspect-[412/240] overflow-hidden border-b-[3px] border-paper/30 transition-colors hover:border-lime focus-visible:border-lime"
            >
              <GameMedia
                media={{
                  image: `/images/placeholders/${project.file}.webp`,
                  video: { mp4: `/Videos/${project.file}.mp4` },
                }}
                isActive={hovered === project.file}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 via-50% to-transparent" />
              <span className="absolute inset-x-5 bottom-4 block">
                <span className="flex items-center justify-between gap-3 text-xl font-semibold leading-tight">
                  {project.title}
                  <ArrowUpRight size={22} className="shrink-0 text-lime" />
                </span>
                <span className="mt-1 block text-[15px] text-paper/80">{project.client}</span>
                <span className="mt-2 block font-label text-[11px] uppercase text-paper/70">{project.work}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
