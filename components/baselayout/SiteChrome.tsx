"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

type SiteChromeProps = {
  children: React.ReactNode
}

const leftLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
]
const rightLinks = [
  { href: "/games", label: "Games" },
  { href: "/contact", label: "Contact" },
]
const allLinks = [...leftLinks, ...rightLinks]
// Pages that open with a full-width hero behind the header
const heroPages = ["/", "/projects", "/games", "/contact"]

function Slashes({ flip = false }: { flip?: boolean }) {
  const colors = ["#858784", "#858784", "#b0ff42"]
  return (
    <svg width="28" height="9" viewBox="0 0 28 9" aria-hidden="true" className="shrink-0">
      {(flip ? [...colors].reverse() : colors).map((color, index) => (
        <path key={index} d="M5 0H10L5 9H0L5 0Z" fill={color} transform={`translate(${index * 9} 0)`} />
      ))}
    </svg>
  )
}

export default function SiteChrome({ children }: SiteChromeProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme")
    const shouldUseDark = storedTheme ? storedTheme === "dark" : true

    document.documentElement.classList.toggle("dark", shouldUseDark)
  }, [])

  // The full-height header only shows at the top of the hero pages. Elsewhere it is compact with a dark background.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => setIsMenuOpen(false), [pathname])

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKey = (event: KeyboardEvent) => event.key === "Escape" && setIsMenuOpen(false)
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [isMenuOpen])

  const isCompact = isScrolled || !(heroPages.includes(pathname) || pathname.startsWith("/games/"))

  const navLink = ({ href, label }: { href: string; label: string }) => {
    const isActive = pathname === href || pathname.startsWith(`${href}/`)
    return (
      <Link
        key={href}
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={`relative flex h-full items-center text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:text-lime ${
          isActive ? "text-lime" : "text-paper"
        }`}
      >
        {label}
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute -inset-x-1 -bottom-[2px] h-1 bg-lime [clip-path:polygon(4px_0,100%_0,calc(100%-4px)_100%,0_100%)]"
          />
        )}
      </Link>
    )
  }

  const lineClass = "h-px flex-1 bg-paper/40"

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header
        className={`fixed top-0 z-50 w-full font-inter text-paper transition-colors duration-300 ${
          isCompact || isMenuOpen ? "bg-ink/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className={`grid grid-cols-[1fr_auto_1fr] px-5 transition-[height] duration-300 sm:px-8 lg:px-[68px] ${
            isCompact ? "h-20" : "h-20 md:h-[126px]"
          }`}
        >
          <div className={`hidden flex-col md:flex ${isCompact ? "pb-2" : "pb-[22px]"}`}>
            <div className="flex flex-1 justify-evenly">{leftLinks.map(navLink)}</div>
            <div className="flex h-0 items-center">
              <span className={lineClass} />
              <Slashes />
            </div>
          </div>

          <Link href="/" className="col-start-2 flex items-center px-6 lg:px-10">
            <img
              src="/brand/labrats-logo-white.webp"
              alt="Labrats Studio home"
              width={640}
              height={919}
              className={`w-auto transition-[height] duration-300 ${isCompact ? "h-16" : "h-16 md:h-[93px]"}`}
            />
          </Link>

          <div className={`hidden flex-col md:flex ${isCompact ? "pb-2" : "pb-[22px]"}`}>
            <div className="flex flex-1 justify-evenly">{rightLinks.map(navLink)}</div>
            <div className="flex h-0 items-center">
              <Slashes flip />
              <span className={lineClass} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="col-start-3 -mr-2 flex h-11 w-11 items-center justify-center self-center justify-self-end hover:text-lime md:hidden"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>

        {isMenuOpen && (
          <div id="mobile-menu" className="border-t border-paper/20 px-5 py-3 sm:px-8 md:hidden">
            {allLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className={`block py-3 font-heading text-3xl uppercase hover:text-lime ${pathname === href ? "text-lime" : ""}`}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {children}

      <footer className="relative bg-ink px-5 font-inter text-paper sm:px-8 lg:px-[70px]">
        <div className="flex flex-col items-center gap-8 border-t border-paper/20 py-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-6">
            <img src="/brand/labrats-logo-white.webp" alt="" width={640} height={919} className="h-[84px] w-auto" />
            <div>
              <p className="text-2xl font-semibold tracking-tight">Labrats Studio</p>
              <p className="mt-1 text-paper/60">Cavite, Philippines</p>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3 sm:gap-x-14">
            {allLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="py-1 hover:text-lime">
                {label}
              </Link>
            ))}
          </nav>
          <a
            href="mailto:contact@labratzstudios.com"
            className="py-1 font-action text-lg text-lime hover:text-paper lg:justify-self-end"
          >
            Email us <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
        <div className="flex flex-col items-center gap-4 border-t border-paper/20 py-7 text-sm text-paper/70 sm:flex-row sm:justify-between">
          <p className="font-label text-xs uppercase">© Labrats Studio</p>
          <div className="flex gap-8 sm:gap-16">
            <Link href="/terms-of-use" className="py-1 hover:text-lime">
              Terms of use
            </Link>
            <Link href="/privacy-policy" className="py-1 hover:text-lime">
              Privacy policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
