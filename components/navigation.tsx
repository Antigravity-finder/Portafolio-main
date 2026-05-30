"use client"

import { useState, useEffect } from "react"
import { Menu, X, Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/LanguageContext"

const navItems = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "work", href: "#work" },
  { key: "contact", href: "#contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navItems.map((item) => item.href.slice(1))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en")
  }

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-white/10 bg-background/[0.78] shadow-2xl shadow-black/20 backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <nav className="container mx-auto px-5 py-4 md:px-6">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            className="group flex items-center gap-3 text-sm font-bold uppercase tracking-[0.28em] text-foreground transition-colors hover:text-[#ff2a3c]"
            onClick={() => setMenuOpen(false)}
          >
            <span className="grid size-9 place-items-center rounded-md border border-[#ff2a3c]/35 bg-[#ff2a3c]/10 text-base tracking-normal text-[#ff2a3c] shadow-lg shadow-[#ff2a3c]/10 transition-transform group-hover:scale-105">
              A
            </span>
            <span>Ale</span>
          </a>

          <ul className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xl md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "relative rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors",
                    activeSection === item.href.slice(1)
                      ? "bg-white/10 text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              <Globe className="size-3.5" />
              {language === "en" ? "ES" : "EN"}
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#ff2a3c]/50 bg-[#ff2a3c] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#ff2a3c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#ff4a5a]"
            >
              {t("nav.contact")}
            </a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleLanguage}
              className="grid size-11 place-items-center rounded-md border border-white/10 bg-white/[0.08] text-foreground backdrop-blur"
            >
              <Globe className="size-4" />
              <span className="text-[10px] font-bold uppercase">{language === "en" ? "ES" : "EN"}</span>
            </button>
            <button
              className="grid size-11 place-items-center rounded-md border border-white/10 bg-white/[0.08] text-foreground backdrop-blur"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <div
          className={cn(
            "fixed inset-x-4 top-20 z-50 origin-top overflow-hidden rounded-lg border border-white/10 bg-[#11090a]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 md:hidden",
            menuOpen ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
          )}
        >
          <div className="grid gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "rounded-md px-4 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition-colors",
                  activeSection === item.href.slice(1)
                    ? "bg-white/10 text-foreground"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
