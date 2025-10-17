"use client"

import { Heart } from "lucide-react"

export function ClosingSection() {
  return (
    <section className="min-h-screen p-6 md:p-12 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fadeIn">
        <Heart className="w-20 h-20 text-primary mx-auto animate-pulse" />

        <h2
          className="text-5xl md:text-7xl font-bold text-primary animate-glow"
          style={{ fontFamily: "Creepster, cursive" }}
        >
          Fin... o Inicio
        </h2>

        <div className="space-y-6 text-lg md:text-xl text-foreground leading-relaxed max-w-2xl mx-auto">
          <p className="text-balance">Y así termina nuestro recorrido por el mundo de Tim,</p>
          <p className="text-balance text-2xl text-primary font-bold">
            pero la historia de mi princesa y yo apenas comienza.
          </p>
          <p className="text-balance text-muted-foreground">
            Como en las mejores películas de Burton, lo extraño se vuelve hermoso, lo oscuro se vuelve mágico, y el amor
            encuentra su camino en los lugares más inesperados.
          </p>
          <p className="text-balance text-primary pt-8">Te quiero mucho, mi niña. Siempre. ♥</p>
        </div>

        <div className="pt-12">
          <p className="text-sm text-muted-foreground italic">"We're simply meant to be" - Jack & Sally</p>
        </div>
      </div>
    </section>
  )
}
