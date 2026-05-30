"use client"

import { useEffect, useRef, useState } from "react"
import { Github, Linkedin, Mail, MapPin, Send, Twitter } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

export function ContactSection() {
  const { t } = useLanguage()

  const contactItems = [
    {
      icon: Mail,
      label: t("contact.items.email"),
      value: "gomezaexander522@gmail.com",
      href: "mailto:gomezaexander522@gmail.com",
    },
    {
      icon: MapPin,
      label: t("contact.items.location"),
      value: "Santo Domingo, Dominican Republic",
      href: "#",
    },
  ]

  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formState)
  }

  return (
    <section id="contact" ref={sectionRef} className="relative py-28 md:py-36">
      <div className="container mx-auto px-5 md:px-6">
        <div className="cinematic-panel overflow-hidden rounded-lg border border-[#ff2a3c]/20 bg-[#090103]/[0.86] shadow-2xl shadow-[#ff2a3c]/10 backdrop-blur-xl">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-white/10 p-6 md:p-9 lg:border-b-0 lg:border-r">
              <span
                className={`section-kicker mb-5 transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                {t("contact.kicker")}
              </span>
              <h2
                className={`mb-6 text-4xl font-black leading-tight tracking-normal md:text-6xl transition-all duration-700 delay-100 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                {t("contact.title")}
              </h2>
              <p
                className={`mb-10 text-lg leading-8 text-muted-foreground transition-all duration-700 delay-200 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                {t("contact.description")}
              </p>

              <div
                className={`mb-10 grid gap-3 transition-all duration-700 delay-300 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 rounded-lg border border-white/10 bg-black/20 p-4 transition-colors hover:bg-white/[0.05]"
                  >
                    <span className="grid size-11 place-items-center rounded-md bg-[#ff2a3c]/10 text-[#ff2a3c]">
                      <item.icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="mt-1 block font-semibold text-foreground">{item.value}</span>
                    </span>
                  </a>
                ))}
              </div>

              <div
                className={`flex items-center gap-3 transition-all duration-700 delay-400 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="grid size-11 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
                    aria-label={social.label}
                  >
                    <social.icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>

            <div
              className={`p-6 transition-all duration-700 delay-300 md:p-9 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-foreground">
                      {t("contact.form.name")}
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-md border border-white/10 bg-black/25 px-4 py-3.5 text-foreground placeholder:text-muted-foreground transition-all focus:border-[#ff2a3c]/60 focus:outline-none focus:ring-2 focus:ring-[#ff2a3c]/20"
                      placeholder={t("contact.form.namePlaceholder")}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-foreground">
                      {t("contact.form.email")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full rounded-md border border-white/10 bg-black/25 px-4 py-3.5 text-foreground placeholder:text-muted-foreground transition-all focus:border-[#ff2a3c]/60 focus:outline-none focus:ring-2 focus:ring-[#ff2a3c]/20"
                      placeholder={t("contact.form.emailPlaceholder")}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-foreground">
                    {t("contact.form.message")}
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    rows={9}
                    className="w-full resize-none rounded-md border border-white/10 bg-black/25 px-4 py-3.5 text-foreground placeholder:text-muted-foreground transition-all focus:border-[#ff2a3c]/60 focus:outline-none focus:ring-2 focus:ring-[#ff2a3c]/20"
                    placeholder={t("contact.form.messagePlaceholder")}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#ff2a3c] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-xl shadow-[#ff2a3c]/20 transition-all hover:-translate-y-1 hover:bg-[#ff4a5a]"
                >
                  {t("contact.form.submit")}
                  <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
