"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Cpu, LockKeyhole, Network, Server } from "lucide-react"

import { useLanguage } from "@/contexts/LanguageContext"

export function AboutSection() {
  const { t } = useLanguage()

  const skills = [
    { name: t("about.toolkit.skills.cyber"), level: 90, icon: LockKeyhole },
    { name: t("about.toolkit.skills.net"), level: 85, icon: Network },
    { name: t("about.toolkit.skills.python"), level: 88, icon: Cpu },
    { name: t("about.toolkit.skills.web"), level: 85, icon: Code2 },
    { name: t("about.toolkit.skills.linux"), level: 82, icon: Server },
  ]

  const stats = [
    { value: "19", label: t("about.stats.age") },
    { value: "2+", label: t("about.stats.coding") },
    { value: "15+", label: t("about.stats.projects") },
    { value: "100%", label: t("about.stats.passion") },
  ]
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        } else {
          setIsVisible(false)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-28 md:py-36">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <span
              className={`section-kicker mb-5 transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              {t("about.kicker")}
            </span>
            <h2
              className={`mb-8 max-w-xl text-4xl font-black leading-tight tracking-normal md:text-6xl transition-all duration-700 delay-100 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              {t("about.title")}
            </h2>
            <div
              className={`space-y-5 text-lg leading-8 text-muted-foreground transition-all duration-700 delay-200 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
              <p>{t("about.p3")}</p>
            </div>

            <div
              className={`mt-10 grid grid-cols-2 gap-3 transition-all duration-700 delay-300 sm:grid-cols-4 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <span className="mb-1 block text-3xl font-black text-foreground md:text-4xl">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`cinematic-panel rounded-lg border border-[#ff2a3c]/20 bg-[#0d0203]/80 p-5 shadow-2xl shadow-[#ff2a3c]/10 backdrop-blur-xl transition-all duration-700 delay-400 md:p-7 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
          >
            <div className="mb-7 flex items-end justify-between gap-5 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#ff2a3c]">{t("about.toolkit.kicker")}</p>
                <h3 className="mt-2 text-2xl font-black text-foreground">{t("about.toolkit.title")}</h3>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-muted-foreground">
                {t("about.toolkit.badge")}
              </span>
            </div>

            <div className="space-y-5">
              {skills.map((skill, i) => (
                <div key={skill.name} className="rounded-lg border border-white/10 bg-black/20 p-4">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-md bg-[#ff2a3c]/10 text-[#ff2a3c]">
                        <skill.icon className="size-4" />
                      </span>
                      <span className="font-semibold text-foreground">{skill.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#5f000b] via-[#ff2a3c] to-white transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${skill.level}%` : "0%",
                        transitionDelay: `${400 + i * 100}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-[#ff2a3c]/25 bg-[#ff2a3c]/[0.08] p-5">
              <blockquote className="text-lg leading-8 text-foreground/[0.85]">
                &ldquo;{t("about.quote")}&rdquo;
              </blockquote>
              <cite className="mt-4 block text-sm font-semibold uppercase tracking-[0.18em] text-[#ff2a3c] not-italic">
                Steve Jobs
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
