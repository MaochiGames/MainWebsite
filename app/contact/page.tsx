import { ArrowUpRight } from "lucide-react"
import { ContactForm } from "@/components/contact/ContactForm"

export default function ContactPage() {
  return (
    <main className="relative isolate overflow-hidden bg-ink px-5 pb-20 pt-32 font-inter text-paper sm:px-8 md:pt-[190px] lg:px-[82px]">
      {/* The eye from the top of the logo, enlarged and faded into the background */}
      <div
        aria-hidden="true"
        className="absolute left-[-170px] top-[130px] -z-10 aspect-[5/2] w-[800px] overflow-hidden opacity-[0.13] [mask-image:linear-gradient(to_bottom,#000_40%,transparent)] lg:left-[-300px] lg:top-[210px] lg:w-[1400px]"
      >
        <img src="/brand/labrats-logo-white.webp" alt="" className="w-full max-w-none" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-[82px] bottom-0 top-[138px] -z-10 hidden justify-between lg:flex">
        {[0, 1, 2, 3].map((line) => (
          <span key={line} className="w-px bg-paper/[0.07]" />
        ))}
      </div>

      <div className="mx-auto grid max-w-[1276px] items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,51%)] lg:gap-10">
        <div className="lg:pt-2">
          <p className="flex items-center gap-3 font-label text-sm uppercase tracking-[0.04em]">
            <span aria-hidden="true" className="h-[9px] w-[9px] rounded-full bg-lime" />
            Cavite, Philippines
          </p>
          <h1 className="mt-10 font-heading text-[clamp(4.25rem,10vw,144px)] uppercase leading-[0.85] lg:mt-14">
            Got a
            <br />
            project
            <br />
            <span className="text-lime">in mind?</span>
          </h1>
          <p className="mt-8 text-xl tracking-tight sm:text-[22px]">Let&rsquo;s make something cool together.</p>
          <div className="mt-10 max-w-[453px] border-t border-paper/30 pt-8 lg:mt-[72px]">
            <p className="font-label text-xs uppercase tracking-[0.04em] text-paper/60">Email us directly</p>
            <a
              href="mailto:contact@labratzstudios.com"
              className="mt-3 inline-flex max-w-full items-center gap-3 text-[clamp(1.05rem,5vw,1.5rem)] font-semibold tracking-tight transition-colors hover:text-lime sm:gap-5"
            >
              contact@labratzstudios.com
              <ArrowUpRight size={22} className="shrink-0" />
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </main>
  )
}
