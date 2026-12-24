export type Media = { image: string; video?: { webm?: string; mp4?: string } }

export type Game = {
  name: string
  // The game's section on the Games page
  slug: string
  genre: string
  status: string
  title: string
  titleClass: string
  description: string
  storeUrl?: string
  trailerUrl?: string
  media?: Media
}

// Shared by the Home, Projects and Games pages. Games without media show a grey placeholder.
export const games: Game[] = [
  {
    name: "Titan Zero Cold War",
    slug: "titan-zero-cold-war",
    genre: "VR Combat",
    status: "Out now on Meta",
    title: "/Games/titles/titan-zero-cold-war.svg",
    titleClass: "w-[727px]",
    description: "Step into the cockpit of a mech and take the fight into virtual reality. Available now on Meta.",
    storeUrl: "https://www.meta.com/en-gb/experiences/titan-zero-cold-war/33326899943574963/",
    trailerUrl: "https://www.youtube.com/embed/AMhcnfOuqow?autoplay=1&rel=0&start=2",
    media: {
      image: "/Games/Game-TitanZeroColdWar_VideoPlaceholder.webp",
      video: { webm: "/Games/TitanZeroClip.webm", mp4: "/Games/TitanZeroClip.mp4" },
    },
  },
  {
    name: "ILAW",
    slug: "ilaw",
    genre: "Psychological Horror",
    status: "Coming soon",
    title: "/Games/titles/ilaw.svg",
    titleClass: "w-[533px]",
    description: "Experience a first-person psychological horror game from Labrats Studio.",
    media: { image: "/Games/Game-Ilaw_VideoPlaceholder.webp" },
  },
  {
    name: "The Last Record",
    slug: "the-last-record",
    genre: "Roguelite Deckbuilder",
    status: "Coming soon",
    title: "/Games/titles/the-last-record.svg",
    titleClass: "w-[568px]",
    description: "Build a deck and restore the records history tried to erase.",
    media: {
      image: "/Games/Game-TheLastRecord_VideoPlaceholder.webp",
      video: { webm: "/Games/The%20Last%20Record%20Clips.webm" },
    },
  },
]
