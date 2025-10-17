"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX } from "lucide-react"

export function MusicPlayer() {
  const [isMuted, setIsMuted] = useState(true)

  return (
    <div className="fixed top-6 right-6 z-50">
      <Button
        onClick={() => setIsMuted(!isMuted)}
        size="icon"
        variant="outline"
        className="bg-card/80 backdrop-blur-sm border-primary/30 hover:border-primary"
      >
        {isMuted ? <VolumeX className="w-5 h-5 text-muted-foreground" /> : <Volume2 className="w-5 h-5 text-primary" />}
      </Button>

      {/* Aquí puedes agregar un elemento <audio> con música ambiental */}
      {/* <audio src="/tu-musica.mp3" loop autoPlay muted={isMuted} /> */}
    </div>
  )
}
