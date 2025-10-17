"use client"

import { useState } from "react"
import { WelcomeSection } from "@/components/welcome-section"
import { BurtonBioSection } from "@/components/burton-bio-section"
import { LoveLetterSection } from "@/components/love-letter-section"
import { QuizSection } from "@/components/quiz-section"
import { GallerySection } from "@/components/gallery-section"
import { ClosingSection } from "@/components/closing-section"
import { MusicPlayer } from "@/components/music-player"

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0)

  const sections = [
    <WelcomeSection key="welcome" onContinue={() => setCurrentSection(1)} />,
    <BurtonBioSection key="bio" />,
    <LoveLetterSection key="letter" />,
    <QuizSection key="quiz" />,
    <GallerySection key="gallery" />,
    <ClosingSection key="closing" />,
  ]

  return (
    <main className="min-h-screen relative">
      <MusicPlayer />
      {sections[currentSection]}

      {/* Navigation dots */}
      {currentSection > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-50">
          {sections.slice(1).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSection(idx + 1)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSection === idx + 1 ? "bg-primary w-8" : "bg-muted hover:bg-primary/50"
              }`}
              aria-label={`Go to section ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </main>
  )
}
