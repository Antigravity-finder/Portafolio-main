"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Music, X, Play, Pause, Volume2, VolumeX, SkipBack, SkipForward } from "lucide-react"

export function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [showPrompt, setShowPrompt] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [frequencies, setFrequencies] = useState<number[]>(Array(32).fill(0))

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => setShowPrompt(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const initAudio = useCallback(() => {
    if (!audioRef.current) {
      // Using blob URL directly for reliable audio loading
      audioRef.current = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/d4vd%20Romantic%20Homicide-x91etR1i315HExg0FVcA43Ou4Y4Kt0.mp3")
      audioRef.current.crossOrigin = "anonymous"
      audioRef.current.volume = volume
      audioRef.current.loop = true
      audioRef.current.preload = "auto"

      audioRef.current.addEventListener("loadedmetadata", () => {
        setDuration(audioRef.current?.duration || 0)
      })

      audioRef.current.addEventListener("timeupdate", () => {
        if (audioRef.current) {
          setCurrentTime(audioRef.current.currentTime)
          setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100)
        }
      })

      audioRef.current.addEventListener("ended", () => {
        setIsPlaying(false)
      })

      audioRef.current.addEventListener("error", (e) => {
        console.log("[v0] Audio error:", e)
      })
    }
  }, [volume])

  const initAnalyser = useCallback(() => {
    if (!audioContextRef.current && audioRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      analyserRef.current = audioContextRef.current.createAnalyser()
      analyserRef.current.fftSize = 64
      sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current)
      sourceRef.current.connect(analyserRef.current)
      analyserRef.current.connect(audioContextRef.current.destination)
    }
  }, [])

  const updateFrequencies = useCallback(() => {
    if (analyserRef.current && isPlaying) {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
      analyserRef.current.getByteFrequencyData(dataArray)
      setFrequencies(Array.from(dataArray).slice(0, 32))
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
          console.log("[v0] Audio play error:", error)
        }
      }
    }
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const rect = e.currentTarget.getBoundingClientRect()
      const percent = (e.clientX - rect.left) / rect.width
      audioRef.current.currentTime = percent * audioRef.current.duration
    }
  }

  const skip = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, Math.min(audioRef.current.duration, audioRef.current.currentTime + seconds))
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  if (!mounted) return null

  return (
    <>
      {/* Initial prompt */}
      {showPrompt && !isOpen && (
        <div
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-bounce"
          onClick={() => {
            setIsOpen(true)
            setShowPrompt(false)
          }}
        >
          <div className="bg-card/90 backdrop-blur-xl border border-border rounded-full px-6 py-3 cursor-pointer hover:bg-secondary/50 transition-all hover:scale-105 flex items-center gap-3 shadow-2xl">
            <Volume2 className="w-5 h-5 text-foreground animate-pulse" />
            <span className="text-sm font-medium text-foreground">Click to vibe with me</span>
            <Music className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      )}

      {/* Floating music button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 p-4 rounded-full transition-all duration-500 ${
          isOpen
            ? "bg-foreground text-background scale-90"
            : "bg-card/90 backdrop-blur-xl border border-border text-foreground hover:scale-110"
        } shadow-2xl`}
        aria-label={isOpen ? "Close player" : "Open player"}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <Music className="w-6 h-6" />
            {isPlaying && (
              <>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-foreground rounded-full animate-ping" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-foreground rounded-full" />
              </>
            )}
          </div>
        )}
      </button>

      {/* Music player modal */}
      <div
        className={`fixed inset-0 z-40 flex items-center justify-center p-4 transition-all duration-500 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

        <div
          className={`relative w-full max-w-md bg-card/95 backdrop-blur-xl border border-border rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
            isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-10"
          }`}
        >
          {/* Visualizer */}
          <div className="h-40 bg-secondary/30 flex items-end justify-center gap-[2px] p-4 overflow-hidden">
            {frequencies.map((freq, i) => (
              <div
                key={i}
                className="w-2 bg-foreground rounded-t transition-all duration-75"
                style={{
                  height: `${Math.max(4, (freq / 255) * 100)}%`,
                  opacity: 0.3 + (freq / 255) * 0.7,
                }}
              />
            ))}
          </div>

          <div className="p-6">
            {/* Track info */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-foreground mb-1">Romantic Homicide</h3>
              <p className="text-muted-foreground text-sm">d4vd</p>
            </div>

            {/* Progress bar */}
            <div className="mb-4">
              <div
                className="h-2 bg-secondary rounded-full cursor-pointer overflow-hidden"
                onClick={handleSeek}
              >
                <div
                  className="h-full bg-foreground rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mb-6">
              <button
                onClick={() => skip(-10)}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Rewind 10 seconds"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="p-4 bg-foreground text-background rounded-full hover:scale-110 transition-transform"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
              </button>

              <button
                onClick={() => skip(10)}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Forward 10 seconds"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-3">
              <button onClick={toggleMute} className="text-muted-foreground hover:text-foreground transition-colors">
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="flex-1 h-1 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:rounded-full"
              />
            </div>

            {/* Quote */}
            <div className="mt-6 text-center p-4 bg-secondary/30 rounded-xl">
              <p className="text-sm text-muted-foreground italic">&quot;This song hits different... one of my favorites.&quot;</p>
              <p className="text-xs text-muted-foreground/60 mt-2">- Ale</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
