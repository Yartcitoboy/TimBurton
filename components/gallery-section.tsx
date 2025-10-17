"use client"

import { Card } from "@/components/ui/card"
import Image from "next/image"

export function GallerySection() {
  const movies = [
    {
      title: "El Extraño Mundo de Jack",
      year: "1993",
      image: "/GALERIA.jpg",
    },
    {
      title: "Eduardo Manostijeras",
      year: "1990",
      image: "/MANODETIJERA2.jpg",
    },
    {
      title: "El Cadáver de la Novia",
      year: "2005",
      image: "/CADAVER.jpg",
    },
    {
      title: "Beetlejuice",
      year: "1988",
      image: "/BEETLEJUICE.jpg",
    },
    {
      title: "Alicia en el País de las Maravillas",
      year: "2010",
      image: "/ALICIA.jpg",
    },
    {
      title: "Sweeney Todd",
      year: "2007",
      image: "/BARBERO.jpg",
    },
  ]

  return (
    <section className="min-h-screen p-6 md:p-12 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center space-y-4 mb-12 animate-fadeIn">
          <h2 className="text-5xl md:text-7xl font-bold text-primary" style={{ fontFamily: "Creepster, cursive" }}>
            Galería Oscura
          </h2>
          <p className="text-xl text-muted-foreground">Las obras maestras de Burton</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie, idx) => (
            <Card
              key={idx}
              className="overflow-hidden bg-card border-primary/30 hover:border-primary hover:scale-105 transition-all group"
            >
              <div className="aspect-[3/4] relative">
                <Image
                  src={movie.image || "/placeholder.svg"}
                  alt={movie.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-primary text-lg">{movie.title}</h3>
                <p className="text-sm text-muted-foreground">{movie.year}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
