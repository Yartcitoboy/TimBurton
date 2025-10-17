"use client";

import { Card } from "@/components/ui/card";
import Image from "next/image";

export function BurtonBioSection() {
  const quotes = [
    "Visions are worth fighting for. Why spend your life making someone else's dreams?",
    "One person's craziness is another person's reality.",
    "Every story has a beginning, a middle, and an end. Not necessarily in that order.",
  ];

  return (
    <section className="min-h-screen p-6 md:p-12 flex items-center">
      <div className="max-w-6xl mx-auto w-full space-y-12">
        <div className="text-center space-y-4 animate-fadeIn">
          <h2
            className="text-5xl md:text-7xl font-bold text-primary"
            style={{ fontFamily: "Creepster, cursive" }}
          >
            Tim Burton
          </h2>
          <p className="text-xl text-muted-foreground">
            El Maestro de lo Extraño y Maravilloso
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Card className="p-6 bg-card border-primary/30 hover:border-primary/60 transition-all">
            <div className="aspect-[3/4] relative mb-4 overflow-hidden rounded-lg">
              <Image
                src="/tim-burton-portrait-black-and-white-gothic-style.jpg"
                alt="Tim Burton"
                fill
                className="object-cover"
              />
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-6 bg-card border-primary/30">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Su Legado
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Timothy Walter Burton, nacido el 25 de agosto de 1958, es un
                director, productor, escritor y artista estadounidense conocido
                por su estilo visual gótico y fantasioso. Sus películas exploran
                temas de inadaptación, soledad y la belleza en lo extraño.
              </p>
            </Card>

            <div className="space-y-4">
              {quotes.map((quote, idx) => (
                <Card
                  key={idx}
                  className="p-4 bg-card/50 border-primary/20 hover:border-primary/40 transition-all"
                >
                  <p className="text-sm italic text-foreground">"{quote}"</p>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "El Extraño Mundo de Jack", year: "1993" },
            { title: "Eduardo Manostijeras", year: "1990" },
            { title: "El Cadáver de la Novia", year: "2005" },
            { title: "Beetlejuice", year: "1988" },
          ].map((film, idx) => (
            <Card
              key={idx}
              className="p-4 bg-card border-primary/30 hover:border-primary/60 transition-all hover:scale-105"
            >
              <h4 className="font-bold text-primary text-sm mb-1">
                {film.title}
              </h4>
              <p className="text-xs text-muted-foreground">{film.year}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
