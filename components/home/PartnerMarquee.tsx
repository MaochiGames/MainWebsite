const partners = [
  { name: "Alphack Studios" },
  { name: "Clique Games", logo: "/Partners/Partners_CliqueGames.png" },
  { name: "My Town World", logo: "/Partners/Partners_MyTownGames.png" },
  { name: "The Young Socratics", logo: "/Partners/Partners_TheYoungSocratics.png" },
  { name: "MXS Games", logo: "/Partners/Partners_metaXseed.png" },
  { name: "Tinker Studio", logo: "/Partners/Partners_Tinker.png" },
]

// The track holds four copies of the list and slides by half its width, so the loop has no visible jump.
export function PartnerMarquee({ tilted = true }: { tilted?: boolean }) {
  return (
    <div
      className={`overflow-hidden bg-white py-8 lg:py-14 ${
        tilted ? "relative left-1/2 w-[110%] -translate-x-1/2 -rotate-[3.2deg]" : ""
      }`}
    >
      <div className="partner-track flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {partners.map((partner) => (
              <li key={partner.name} className="mx-5 flex h-20 w-40 items-center justify-center lg:mx-9 lg:h-[110px] lg:w-[220px]">
                {partner.logo ? (
                  <img src={partner.logo} alt={partner.name} className="h-full w-full object-contain grayscale" />
                ) : (
                  <span className="text-center font-heading text-2xl uppercase leading-none text-ink lg:text-[34px]">
                    {partner.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
