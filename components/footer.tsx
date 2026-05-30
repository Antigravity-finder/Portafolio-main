"use client"

import { ArrowUp } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

const links = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "work", href: "#work" },
  { key: "contact", href: "#contact" },
]

export function Footer() {
  const { t } = useLanguage()
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="container mx-auto px-5 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
            <span className="text-sm font-black uppercase tracking-[0.28em] text-foreground">ALE</span>
            <span className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Crafted in Santo Domingo.
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
              >
                {t(`nav.${link.key}`)}
              </a>
            ))}
          </nav>

          <button
            onClick={scrollToTop}
            className="grid size-11 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
            aria-label="Scroll to top"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
