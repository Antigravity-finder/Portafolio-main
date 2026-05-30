"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Heart } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

interface IntroOverlayProps {
  onEnter: () => void
}

interface FloatingPetal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  rotation: number
}

export function IntroOverlay({ onEnter }: IntroOverlayProps) {
  const { t, language, setLanguage } = useLanguage()
  const [isVisible, setIsVisible] = useState(true)
  const [isExiting, setIsExiting] = useState(false)
  const [petals, setPetals] = useState<FloatingPetal[]>([])
  const [showText, setShowText] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Generate big realistic petals only on client
    const newPetals: FloatingPetal[] = []
    for (let i = 0; i < 25; i++) {
      newPetals.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 8 + Math.random() * 6,
        size: 40 + Math.random() * 50, // Much bigger petals
        rotation: Math.random() * 360,
      })
    }
    setPetals(newPetals)
    
    // Slow reveal for sad atmosphere
    const timer1 = setTimeout(() => setShowText(true), 800)
    const timer2 = setTimeout(() => setShowButton(true), 2000)
    
    // Preload audio
    audioRef.current = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/d4vd%20Romantic%20Homicide-x91etR1i315HExg0FVcA43Ou4Y4Kt0.mp3")
    audioRef.current.crossOrigin = "anonymous"
    audioRef.current.volume = 0.7
    audioRef.current.loop = true
    audioRef.current.preload = "auto"
    
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const handleEnter = useCallback(async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play()
        ;(window as Window & { globalAudio?: HTMLAudioElement }).globalAudio = audioRef.current
      } catch (e) {
        console.log("Autoplay blocked:", e)
      }
    }

    setIsExiting(true)
    setTimeout(() => {
      setIsVisible(false)
      onEnter()
    }, 1200)
  }, [onEnter])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-all duration-1200 ${
        isExiting ? "opacity-0 scale-105 blur-sm" : "opacity-100 scale-100"
      }`}
      style={{ backgroundColor: "#0a0a0a" }}
    >
      {/* Big falling rose petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute animate-fall-slow"
            style={{
              left: `${petal.left}%`,
              top: "-100px",
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`,
            }}
          >
            {/* Realistic SVG rose petal */}
            <svg
              width={petal.size}
              height={petal.size * 1.3}
              viewBox="0 0 50 65"
              className="animate-sway-slow drop-shadow-lg"
              style={{
                animationDelay: `${petal.delay * 0.5}s`,
                transform: `rotate(${petal.rotation}deg)`,
                filter: "drop-shadow(0 4px 12px rgba(180, 30, 30, 0.5))",
              }}
            >
              <defs>
                <linearGradient id={`petalGrad${petal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c41e3a" />
                  <stop offset="50%" stopColor="#8b1a1a" />
                  <stop offset="100%" stopColor="#5c1515" />
                </linearGradient>
              </defs>
              <path
                d="M25 0 C35 10, 50 25, 45 45 C42 55, 35 65, 25 65 C15 65, 8 55, 5 45 C0 25, 15 10, 25 0"
                fill={`url(#petalGrad${petal.id})`}
                opacity="0.95"
              />
              {/* Petal vein */}
              <path
                d="M25 5 Q25 35, 25 60"
                stroke="#3d0a0a"
                strokeWidth="0.5"
                fill="none"
                opacity="0.4"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Dark gray atmospheric background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#1a1a1a]/60 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#151515]/50 blur-[180px]" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-[#121212]/40 blur-[120px]" />
      </div>

      {/* Vignette effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(10,10,10,0.3) 50%, rgba(10,10,10,0.85) 100%)"
        }}
      />

      {/* Language Toggle */}
      <div className={`absolute top-8 right-8 md:top-12 md:right-12 z-50 flex items-center gap-4 transition-all duration-1000 ${showText ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <button 
          onClick={(e) => { e.stopPropagation(); setLanguage('en'); }}
          className={`text-xs font-bold uppercase tracking-[0.2em] transition-all ${language === 'en' ? 'text-[#ff2a3c] drop-shadow-[0_0_8px_rgba(255,42,60,0.5)]' : 'text-white/30 hover:text-white/70'}`}
        >
          EN
        </button>
        <span className="text-white/10 text-xs">|</span>
        <button 
          onClick={(e) => { e.stopPropagation(); setLanguage('es'); }}
          className={`text-xs font-bold uppercase tracking-[0.2em] transition-all ${language === 'es' ? 'text-[#ff2a3c] drop-shadow-[0_0_8px_rgba(255,42,60,0.5)]' : 'text-white/30 hover:text-white/70'}`}
        >
          ES
        </button>
      </div>

      {/* Content */}
      <div className="relative text-center px-6">
        <div className={`transition-all duration-[2000ms] ease-out ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <button
            onClick={handleEnter}
            className="group relative text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight text-white/80 hover:text-white transition-all duration-700 cursor-pointer bg-transparent border-none outline-none"
          >
            {t("intro.entering")}
            <span className="absolute -bottom-4 left-0 w-0 h-[1px] bg-[#8b1a1a] group-hover:w-full transition-all duration-1000 ease-in-out" />
          </button>
          
          <p className={`mt-12 text-xs uppercase text-white/30 tracking-[0.3em] font-light transition-all duration-1000 delay-500 ${showButton ? "opacity-100" : "opacity-0"}`}>
            {t("intro.click")}
          </p>
        </div>
      </div>

      {/* CSS Animation keyframes */}
      <style jsx>{`
        @keyframes fall-slow {
          0% {
            transform: translateY(-100px) rotate(0deg) scale(1);
            opacity: 0;
          }
          5% {
            opacity: 0.9;
          }
          95% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(110vh) rotate(180deg) scale(0.9);
            opacity: 0;
          }
        }
        @keyframes sway-slow {
          0%, 100% {
            transform: translateX(-20px) rotate(-15deg);
          }
          50% {
            transform: translateX(20px) rotate(15deg);
          }
        }
        .animate-fall-slow {
          animation: fall-slow linear infinite;
        }
        .animate-sway-slow {
          animation: sway-slow ease-in-out infinite 4s;
        }
      `}</style>
    </div>
  )
}

declare global {
  interface Window {
    globalAudio?: HTMLAudioElement
  }
}
