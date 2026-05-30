"use client"

import { useEffect, useRef, useState } from "react"
import { Clock, Hammer, Sparkles } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

export function WorkSection() {
  const { t } = useLanguage()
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
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="relative py-28 md:py-36 overflow-hidden">
      <div className="container mx-auto px-5 md:px-6 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
            <div
              className={`inline-flex items-center gap-2 rounded-full border border-[#ff2a3c]/30 bg-[#ff2a3c]/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-[#ff6170] backdrop-blur transition-all duration-700 mb-8 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              <Clock className="size-4 animate-pulse" />
              <span>{t("work.kicker")}</span>
            </div>

            <h2
              className={`text-5xl font-black leading-tight tracking-tight md:text-7xl lg:text-8xl transition-all duration-700 delay-100 mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              {t("work.title")}
            </h2>

            <p
              className={`mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground transition-all duration-700 delay-200 mb-12 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              {t("work.description")}
            </p>

          <div
            className={`mx-auto max-w-lg cinematic-panel relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0204]/80 p-8 shadow-2xl shadow-[#ff2a3c]/5 backdrop-blur-xl transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            {/* Ambient glows */}
            <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-[#ff2a3c]/20 blur-[60px]" />
            <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-white/5 blur-[60px]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(180deg,rgba(255,42,60,0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-50" />
            
            <div className="relative flex flex-col items-center justify-center gap-6">
              <div className="relative flex size-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
                <Hammer className="size-8 text-[#ff2a3c] animate-bounce" style={{ animationDuration: '3s' }} />
                <div className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-lg bg-[#ff2a3c] shadow-lg shadow-[#ff2a3c]/40">
                  <Sparkles className="size-4 text-white" />
                </div>
              </div>
              
              <div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{t("work.card.title")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("work.card.description")}
                </p>
              </div>

              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-gradient-to-r from-[#ff2a3c]/20 via-[#ff2a3c] to-[#ff2a3c]/20 w-1/2 animate-[pulse_2s_ease-in-out_infinite] rounded-full relative">
                  <div className="absolute inset-0 bg-white/20 animate-[translateX_2s_linear_infinite]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background decorations */}
      <div className="absolute left-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2a3c]/5 blur-[120px]" />
    </section>
  )
}

