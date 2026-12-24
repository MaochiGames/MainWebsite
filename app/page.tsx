import { GameShowcase } from "@/components/home/GameShowcase"
import { PartnerMarquee } from "@/components/home/PartnerMarquee"

export default function HomePage() {
  return (
    <main className="overflow-x-clip bg-ink font-inter text-paper">
      <h1 className="sr-only">Labrats Studio</h1>

      <GameShowcase />

      {/* Angled paper panel: story, mission and vision, partners */}
      <div className="bg-paper pb-[calc(5.7vw+2rem)] pt-[calc(6.6vw+3rem)] text-ink [clip-path:polygon(0_6.6vw,100%_0,100%_calc(100%-5.7vw),0_100%)] lg:pt-[calc(6.6vw+2.5rem)]">
        <div className="mx-auto max-w-[1256px] px-5 sm:px-8 xl:px-0">
          <section id="our-company" className="grid items-center gap-10 pb-16 md:grid-cols-2 lg:pb-[76px]">
            <img
              src="/brand/labrats-logo-black.webp"
              alt="Labrats Studio logo"
              width={640}
              height={919}
              className="mx-auto h-auto w-40 sm:w-48 lg:w-[245px]"
            />
            <div>
              <p className="font-label text-[13px] uppercase">
                01<span className="mx-6">/</span>Our story
              </p>
              <h2 className="mt-4 font-heading text-[clamp(3rem,6vw,84px)] uppercase leading-none">Labrats Studio</h2>
              <p className="mt-8 max-w-[600px] text-lg leading-relaxed lg:text-[21px] lg:leading-8">
                Founded in Cavite, Philippines, Labrats Studio began with a shared love of games and grew into a team of
                indie and AAA developers. Today we make original games and collaborate
                with other studios on 3D worlds and VR experiences.
              </p>
            </div>
          </section>

          <section id="vision-mission" className="grid gap-12 border-t border-ink/30 pt-10 md:grid-cols-2 md:gap-10 lg:gap-[116px]">
            <div>
              <h2 className="font-heading text-[clamp(2.5rem,4vw,56px)] uppercase leading-tight">Our mission</h2>
              <p className="mt-5 text-lg leading-[1.6]">
                We turn our love of play into games that invite people around the world to explore, experiment and
                connect.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-[clamp(2.5rem,4vw,56px)] uppercase leading-tight">Our vision</h2>
              <p className="mt-5 text-lg leading-[1.6]">
                A game can bring people together across borders. We want the worlds we build to stay with players long
                after they leave them.
              </p>
            </div>
          </section>
        </div>

        <section id="we-worked-with" aria-label="Clients and partners" className="mt-[calc(3vw+3rem)] pb-[3vw]">
          <PartnerMarquee />
        </section>
      </div>

      <section id="our-team" className="scroll-mt-16 px-5 py-20 text-center sm:px-8 lg:pb-[120px] lg:pt-16">
        <h2 className="font-heading text-[clamp(3.5rem,7vw,96px)] uppercase leading-tight">Our team</h2>
        <p className="mx-auto mt-8 max-w-[876px] text-lg leading-relaxed sm:text-xl lg:mt-12 lg:text-2xl lg:leading-9">
          We&rsquo;re developers, designers and artists based in Cavite, Philippines. Some of us came from AAA studios,
          others from indie teams. We work together from the first prototype to the final playtest, building our own
          games and collaborating with other studios.
        </p>
      </section>
    </main>
  )
}
