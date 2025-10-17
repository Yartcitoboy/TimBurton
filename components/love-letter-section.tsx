"use client"

import { Card } from "@/components/ui/card"
import { Heart } from "lucide-react"

export function LoveLetterSection() {
  return (
    <section className="min-h-screen p-6 md:p-12 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center space-y-4 mb-12 animate-fadeIn">
          <Heart className="w-16 h-16 text-primary mx-auto animate-pulse" />
          <h2 className="text-5xl md:text-7xl font-bold text-primary" style={{ fontFamily: "Creepster, cursive" }}>
            Para Mi Niña
          </h2>
        </div>

        <Card className="p-8 md:p-12 bg-card border-primary/30 space-y-6">
          {/* EDITABLE: Aquí puedes escribir tu carta personalizada */}
          <div className="space-y-4 text-foreground leading-relaxed">
            <p className="text-lg">Mi niña querida,</p>

            <p>
              No soy la mejor persona para escribir cartas. Nunca lo he sido. No tengo esa facilidad para hablar de lo que siento sin que mis palabras suenen torpes o mal estructuradas. Pero contigo… las cosas son diferentes.
Así que lo intentaré.
            </p>

            <p>
              He estado pensando mucho en nosotros, en cómo dos personas tan distintas lograron encontrarse en medio del ruido del mundo.
Tú, con tu fuego, tu carácter, esa forma tan tuya de enfrentar lo que duele, como si el dolor fuera un enemigo al que hay que mirar de frente.
Y yo… con mi calma que a veces roza la frialdad, con mis silencios, con mis maneras de cuidar sin hacer ruido.
            </p>

            <p>
              Quizás no soy la persona ideal para empezar algo. No tengo todas las respuestas, ni la forma correcta de expresar lo que siento. A veces me cuesta hablar, y otras tantas me cuesta abrirme. Pero hay algo que sí tengo claro: no quiero desaparecer de tu historia.
            </p>
            
            <p>
              No prometo ser perfecto.
            </p>
            <p>
              Prometo estar.
            </p>
            <p>
              Prometo quedarme cuando el resto se canse, cuando el mundo te dé la espalda, cuando tus propios pensamientos te hagan creer que estás sola.
              Prometo escucharte incluso cuando no digas nada, y abrazarte cuando el orgullo te impida pedirlo.
            </p>

            <p>
              No quiero ser quien te cambie. Quiero ser quien te entienda.
Quien te mire sin intentar apagar tu fuego, sino aprender a no quemarse con él.
Quien vea tus días malos y aun así piense: sí, quiero quedarme.
            </p>

            <p>
              No sé qué será del futuro. Quizás la vida nos haga tomar caminos distintos o quizá terminemos construyendo uno juntos.
Pero si me das la oportunidad, te demostraré que puedo hacerte feliz, no porque te prometa un mundo sin dolor, sino porque estaré allí incluso cuando duela.
            </p>

            <p>
              Eres caos y calma al mismo tiempo.
Eres lo que nunca busqué, pero todo lo que necesitaba.
            </p>

            <p>
              Y aunque no siempre lo diga con palabras bonitas, créeme, Kim:
mi forma de quererte está en las cosas pequeñas, en el silencio que te escucha, en la mirada que se queda, y en las manos que siempre, siempre van a buscar las tuyas.
            </p>

            <p className="text-lg pt-4">
              Con todo mi cariño,
              <br />
              <span className="text-primary font-bold">Tu Precioso</span>
            </p>
          </div>

          <div className="pt-6 border-t border-primary/20">
            <p className="text-sm text-muted-foreground italic text-center">
              "En el mundo de Burton, los inadaptados encuentran su lugar. Tú eres mi lugar, mi hogar, mi todo."
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
