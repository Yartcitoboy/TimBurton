"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

interface WelcomeSectionProps {
  onContinue: () => void
}

export function WelcomeSection({ onContinue }: WelcomeSectionProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-primary/30 rounded-full animate-float" />
        <div
          className="absolute bottom-32 right-20 w-24 h-24 border-2 border-primary/20 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 right-10 w-16 h-16 border-2 border-primary/40 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fadeIn relative z-10">
        <h1
          className="text-6xl md:text-8xl font-bold text-primary animate-glow mb-4"
          style={{ fontFamily: "Creepster, cursive" }}
        >
          Bienvenida
        </h1>

        <h2 className="text-3xl md:text-5xl text-foreground mb-6">Mi Preciosa</h2>

        <div className="space-y-4 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          <p className="text-balance">Has entrado a un mundo donde los sueños son oscuros, bellos y extraños…</p>
          <p className="text-balance">
            Un universo creado especialmente para ti, donde la magia de Tim Burton cobra vida.
          </p>
        </div>

        <Button
          onClick={onContinue}
          size="lg"
          className="mt-12 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg group"
        >
          Entrar al Mundo
          <ChevronDown className="ml-2 group-hover:translate-y-1 transition-transform" />
        </Button>
      </div>
    </section>
  )
}
