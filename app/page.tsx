"use client"

import dynamic from "next/dynamic"
import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { WorkSection } from "@/components/work-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { IntroOverlay } from "@/components/intro-overlay"

const FallingPetals = dynamic(
  () => import("@/components/falling-petals").then((mod) => mod.FallingPetals),
  { 
    ssr: false,
    loading: () => null
  }
)

export default function PortfolioPage() {
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    // Evitar que el navegador restaure la posición de scroll anterior al recargar
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual"
    }
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      {/* Petals always visible in background */}
      <FallingPetals />
      
      {/* Intro overlay */}
      {!hasEntered && <IntroOverlay onEnter={() => setHasEntered(true)} />}
      
      {/* Main content - fades in after entering */}
      <main className={`relative min-h-screen overflow-x-hidden bg-transparent text-foreground transition-opacity duration-1000 ${hasEntered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <Navigation />
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}
