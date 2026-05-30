"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { ArrowUpRight, ChevronDown, Github, Instagram, Linkedin, Music, Pause, Play, ShieldCheck, Sparkles, Terminal, Twitter, Volume2, VolumeX } from "lucide-react"

import { useLanguage } from "@/contexts/LanguageContext"

export function HeroSection() {
  const { t, language } = useLanguage()
  const [mounted, setMounted] = useState(false)
  
  const roles = t("hero.roles") as unknown as string[]
  const proofPoints = [
    { icon: ShieldCheck, label: t("hero.proofPoints.security.label"), value: t("hero.proofPoints.security.value") },
    { icon: Terminal, label: t("hero.proofPoints.builder.label"), value: t("hero.proofPoints.builder.value") },
    { icon: Sparkles, label: t("hero.proofPoints.visual.label"), value: t("hero.proofPoints.visual.value") },
  ]
  
  // Title typing state
  const [greetingText, setGreetingText] = useState("")
  const [nameText, setNameText] = useState("")
  const [isTitleDone, setIsTitleDone] = useState(false)

  // Roles typing state
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [letterIndex, setLetterIndex] = useState(0)
  
  // Audio state
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [showPlayPrompt, setShowPlayPrompt] = useState(true)
  const [frequencies, setFrequencies] = useState<number[]>(Array(24).fill(0))
  
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // 1. Type the main title first
  useEffect(() => {
    if (!mounted) return
    const fullGreeting = t("hero.greeting")
    const fullName = "ALE"
    
    if (greetingText.length < fullGreeting.length) {
      const timeout = setTimeout(() => {
        setGreetingText(fullGreeting.slice(0, greetingText.length + 1))
      }, 70) // Fast typing for greeting
      return () => clearTimeout(timeout)
    } else if (nameText.length < fullName.length) {
      const timeout = setTimeout(() => {
        setNameText(fullName.slice(0, nameText.length + 1))
      }, 150) // Slower typing for name for impact
      return () => clearTimeout(timeout)
    } else if (!isTitleDone) {
      const timeout = setTimeout(() => setIsTitleDone(true), 400) // Pause before showing the rest
      return () => clearTimeout(timeout)
    }
  }, [greetingText, nameText, mounted, isTitleDone])

  // 2. Type the roles only AFTER title is done
  useEffect(() => {
    if (!isTitleDone) return
    
    const currentWord = roles[currentRole]
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (letterIndex < currentWord.length) {
          setDisplayText(currentWord.slice(0, letterIndex + 1))
          setLetterIndex(letterIndex + 1)
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (letterIndex > 0) {
          setDisplayText(currentWord.slice(0, letterIndex - 1))
          setLetterIndex(letterIndex - 1)
        } else {
          setIsDeleting(false)
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [letterIndex, isDeleting, currentRole, isTitleDone, roles])

  useEffect(() => {
    setDisplayText("")
    setLetterIndex(0)
    setIsDeleting(false)
    setGreetingText("")
    setNameText("")
    setIsTitleDone(false)
  }, [language])

  const initAudio = useCallback(() => {
    if (typeof window !== 'undefined' && (window as any).globalAudio && !audioRef.current) {
      audioRef.current = (window as any).globalAudio
      setIsPlaying(!audioRef.current!.paused)
      setShowPlayPrompt(false)
      
      audioRef.current!.addEventListener("timeupdate", () => {
        if (audioRef.current) {
          setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100)
        }
      })
      return
    }
    
    if (!audioRef.current) {
      audioRef.current = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/d4vd%20Romantic%20Homicide-x91etR1i315HExg0FVcA43Ou4Y4Kt0.mp3")
      audioRef.current.crossOrigin = "anonymous"
      audioRef.current.volume = 0.7
      audioRef.current.loop = true
      audioRef.current.preload = "auto"

      audioRef.current.addEventListener("timeupdate", () => {
        if (audioRef.current) {
          setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100)
        }
      })
    }
  }, [])

  const initAnalyser = useCallback(() => {
    if (!audioContextRef.current && audioRef.current) {
      try {
        const win = window as any;
        if (win.globalAudioContext && win.globalAnalyser) {
          audioContextRef.current = win.globalAudioContext;
          analyserRef.current = win.globalAnalyser;
        } else {
          audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
          analyserRef.current = audioContextRef.current.createAnalyser()
          analyserRef.current.fftSize = 64
          sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current)
          sourceRef.current.connect(analyserRef.current)
          analyserRef.current.connect(audioContextRef.current.destination)
          
          win.globalAudioContext = audioContextRef.current;
          win.globalAnalyser = analyserRef.current;
        }
      } catch (e) {
        console.error("Analyser setup error:", e);
      }
    }
  }, [])

  useEffect(() => {
    const checkGlobalAudio = () => {
      if (typeof window !== 'undefined') {
        const globalAudio = (window as any).globalAudio
        if (globalAudio) {
          audioRef.current = globalAudio
          const playing = !globalAudio.paused
          setIsPlaying(playing)
          setShowPlayPrompt(false)
          
          initAnalyser()
          
          if (audioContextRef.current?.state === "suspended" && playing) {
             audioContextRef.current.resume().catch(console.error)
          }
          
          const updateProgress = () => {
            if (audioRef.current && audioRef.current.duration) {
              setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100)
            }
          }
          
          const updatePlayingState = () => {
            if (audioRef.current) {
              setIsPlaying(!audioRef.current.paused)
            }
          }
          
          globalAudio.addEventListener("timeupdate", updateProgress)
          globalAudio.addEventListener("play", updatePlayingState)
          globalAudio.addEventListener("pause", updatePlayingState)
        }
      }
    }
    
    // Check periodically to catch the audio when the user clicks 'Discover'
    const interval = setInterval(() => {
      if (typeof window !== 'undefined' && (window as any).globalAudio) {
        if (!audioRef.current || !analyserRef.current) {
          checkGlobalAudio()
        } else {
          clearInterval(interval)
        }
      }
    }, 500)
    
    return () => clearInterval(interval)
  }, [initAnalyser])

  const updateFrequencies = useCallback(() => {
    if (analyserRef.current && isPlaying) {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
      analyserRef.current.getByteFrequencyData(dataArray)
      setFrequencies(Array.from(dataArray).slice(0, 24))
      animationRef.current = requestAnimationFrame(updateFrequencies)
    }
  }, [isPlaying])

  useEffect(() => {
    if (isPlaying) {
      updateFrequencies()
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, updateFrequencies])

  const togglePlay = async () => {
    initAudio()
    initAnalyser()
    setShowPlayPrompt(false)

    if (audioRef.current) {
      if (audioContextRef.current?.state === "suspended") {
        await audioContextRef.current.resume()
      }

      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        try {
          await audioRef.current.play()
          setIsPlaying(true)
        } catch (error) {
          console.error("Playback failed:", error)
        }
      }
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ]

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="container mx-auto px-5 py-16 md:px-6 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-3xl">
            <div
              className={`mb-6 inline-flex items-center gap-3 rounded-md border border-[#ff2a3c]/30 bg-[#ff2a3c]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#ff6170] backdrop-blur transition-all duration-700 animate-pulse-red ${
                mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <span className="size-2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.75)]" />
              {t("hero.badge")}
            </div>

            <h1
              className={`mb-7 text-[clamp(3.8rem,13vw,10.5rem)] font-black leading-[0.82] tracking-normal transition-all duration-1000 ${
                mounted ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="block min-h-[0.95em] text-[clamp(1.45rem,4vw,3.2rem)] font-light leading-tight text-foreground/[0.65]">
                {greetingText}
                {!isTitleDone && nameText.length === 0 && <span className="ml-1 animate-pulse text-foreground">|</span>}
              </span>
              <span className="animate-text-shimmer block min-h-[0.9em] bg-gradient-to-r from-white via-[#ff2a3c] to-white bg-clip-text text-transparent drop-shadow-[0_0_34px_rgba(255,42,60,0.16)]">
                {nameText}
                {!isTitleDone && nameText.length > 0 && <span className="ml-1 animate-pulse text-foreground">|</span>}
              </span>
            </h1>

            <div className={`transition-all duration-1000 ${isTitleDone ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex min-h-10 items-center rounded-md border border-[#ff2a3c]/40 bg-[#ff2a3c]/12 px-4 text-xs font-bold uppercase tracking-[0.22em] text-[#ff6170]">
                  {displayText}
                  <span className="ml-1 animate-pulse text-foreground">|</span>
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground">
                  {t("hero.location")}
                </span>
              </div>

              <p className="mb-9 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                {t("hero.description")}
              </p>

              <div className="mb-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#work"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#ff2a3c] px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-xl shadow-[#ff2a3c]/20 transition-all hover:-translate-y-1 hover:bg-[#ff4a5a]"
                >
                  {t("hero.btnWork")}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/[0.12] bg-white/[0.04] px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-foreground backdrop-blur transition-all hover:-translate-y-1 hover:bg-white/10"
                >
                  {t("hero.btnContact")}
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {proofPoints.map((item) => (
                  <div key={item.label} className="rounded-lg border border-white/10 bg-black/20 p-4 backdrop-blur">
                    <item.icon className="mb-4 size-5 text-[#ff2a3c]" />
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
                    <p className="mt-1 font-semibold text-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className={`animate-float-soft transition-all duration-1000 ${isTitleDone ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
            <div className="cinematic-panel relative overflow-hidden rounded-lg border border-[#ff2a3c]/20 bg-[#100406]/80 p-5 shadow-2xl shadow-[#ff2a3c]/10 backdrop-blur-xl">
              <div className="red-scanline" />
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#ff2a3c]">{t("hero.nowPlaying.title")}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t("hero.nowPlaying.subtitle")}</p>
                </div>
                <div className="grid size-11 place-items-center rounded-md bg-[#ff2a3c]/14 text-[#ff6170]">
                  <Music className="size-5" />
                </div>
              </div>

              {showPlayPrompt && (
                <button
                  onClick={togglePlay}
                  className="mb-5 flex w-full items-center justify-center gap-2 rounded-md border border-[#ff2a3c]/35 bg-[#ff2a3c]/10 px-4 py-3 text-sm font-semibold text-[#ff9aa4] transition-colors hover:bg-[#ff2a3c]/15"
                >
                  <Music className="size-4" />
                  {t("hero.nowPlaying.prompt")}
                </button>
              )}

              <div className="mb-6 flex h-36 items-end justify-center gap-[5px] rounded-lg border border-white/10 bg-black/[0.28] p-5">
                {frequencies.map((freq, i) => (
                  <div
                    key={i}
                    className="w-2 rounded-sm transition-all duration-75"
                    style={{
                      height: `${Math.max(10, (freq / 255) * 100)}%`,
                      backgroundColor: isPlaying ? `rgba(255, 42, 60, ${0.32 + (freq / 255) * 0.68})` : "rgba(255, 255, 255, 0.16)",
                    }}
                  />
                ))}
              </div>

              <div className="mb-5 flex items-center gap-4">
                <button
                  onClick={togglePlay}
                  className="grid size-12 shrink-0 place-items-center rounded-md bg-[#ff2a3c] text-white transition-transform hover:scale-105"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause className="size-5" /> : <Play className="ml-0.5 size-5" />}
                </button>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-bold text-foreground">Romantic Homicide</p>
                  <p className="truncate text-sm text-muted-foreground">d4vd</p>
                </div>

                <button
                  onClick={toggleMute}
                  className="grid size-10 shrink-0 place-items-center rounded-md border border-white/10 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </button>
              </div>

              <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#ff2a3c] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="grid size-10 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
                      aria-label={social.label}
                    >
                      <social.icon className="size-4" />
                    </a>
                  ))}
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">d4d ale</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <a
        href="#about"
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-all duration-1000 animate-bounce ${isTitleDone ? "opacity-100" : "opacity-0"}`}
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </a>

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(255,42,60,0.05)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
      <div className="absolute left-[8%] top-[18%] -z-10 h-44 w-44 rounded-full border border-[#ff2a3c]/20 bg-[#ff2a3c]/10 blur-3xl animate-float-soft" />
      <div className="absolute right-[12%] top-[14%] -z-10 h-32 w-32 rounded-full border border-white/10 bg-white/5 blur-2xl animate-pulse-red" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
