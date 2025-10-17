"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { quizData } from "@/lib/quiz-data"
import Image from "next/image"
import { CheckCircle2, XCircle } from "lucide-react"

export function QuizSection() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const levels = ["facil", "medio", "dificil", "fanatico"]
  const levelNames = {
    facil: "Fácil",
    medio: "Medio",
    dificil: "Difícil",
    fanatico: "Fanático",
  }

  const handleLevelSelect = (level: string) => {
    setSelectedLevel(level)
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setSelectedAnswer(null)
    setShowFeedback(false)
  }

  const handleAnswer = (answerIndex: number) => {
    if (showFeedback) return

    setSelectedAnswer(answerIndex)
    setShowFeedback(true)

    const currentQuiz = quizData[selectedLevel as keyof typeof quizData]
    const isCorrect = answerIndex === currentQuiz.questions[currentQuestion].correctAnswer

    if (isCorrect) {
      setScore(score + 1)
    }

    setTimeout(() => {
      if (currentQuestion < currentQuiz.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowFeedback(false)
      } else {
        setShowResult(true)
      }
    }, 2000)
  }

  const resetQuiz = () => {
    setSelectedLevel(null)
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setSelectedAnswer(null)
    setShowFeedback(false)
  }

  if (!selectedLevel) {
    return (
      <section className="min-h-screen p-6 md:p-12 flex items-center">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center space-y-4 mb-12 animate-fadeIn">
            <h2 className="text-5xl md:text-7xl font-bold text-primary" style={{ fontFamily: "Creepster, cursive" }}>
              El Quiz de Tim
            </h2>
            <p className="text-xl text-muted-foreground">¿Cuánto sabes sobre el mundo de Burton?</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {levels.map((level) => (
              <Card
                key={level}
                className="p-8 bg-card border-primary/30 hover:border-primary hover:scale-105 transition-all cursor-pointer"
                onClick={() => handleLevelSelect(level)}
              >
                <h3 className="text-3xl font-bold text-primary mb-2">{levelNames[level as keyof typeof levelNames]}</h3>
                <p className="text-muted-foreground">5 preguntas</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const currentQuiz = quizData[selectedLevel as keyof typeof quizData]

  if (showResult) {
    return (
      <section className="min-h-screen p-6 md:p-12 flex items-center">
        <div className="max-w-4xl mx-auto w-full text-center space-y-8">
          <h2 className="text-5xl md:text-7xl font-bold text-primary" style={{ fontFamily: "Creepster, cursive" }}>
            ¡Completado!
          </h2>

          <Card className="p-8 bg-card border-primary/30">
            <p className="text-4xl font-bold text-foreground mb-4">
              {score} / {currentQuiz.questions.length}
            </p>
            <p className="text-xl text-muted-foreground mb-8">{currentQuiz.completionMessage}</p>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => handleLevelSelect(selectedLevel)} variant="outline">
                Reintentar
              </Button>
              <Button onClick={resetQuiz} className="bg-primary hover:bg-primary/90">
                Elegir Otro Nivel
              </Button>
            </div>
          </Card>
        </div>
      </section>
    )
  }

  const question = currentQuiz.questions[currentQuestion]

  return (
    <section className="min-h-screen p-6 md:p-12 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="mb-8 flex justify-between items-center">
          <Button onClick={resetQuiz} variant="outline" size="sm">
            ← Volver
          </Button>
          <p className="text-muted-foreground">
            Pregunta {currentQuestion + 1} de {currentQuiz.questions.length}
          </p>
        </div>

        <Card className="p-8 bg-card border-primary/30 space-y-6">
          <div className="aspect-video relative rounded-lg overflow-hidden mb-6">
            <Image src={question.image || "/placeholder.svg"} alt="Question reference" fill className="object-cover" />
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-6">{question.question}</h3>

          <div className="space-y-3">
            {question.answers.map((answer, idx) => (
              <Button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={showFeedback}
                className={`w-full justify-start text-left h-auto py-4 px-6 ${
                  showFeedback
                    ? idx === question.correctAnswer
                      ? "bg-green-600 hover:bg-green-600"
                      : idx === selectedAnswer
                        ? "bg-red-600 hover:bg-red-600"
                        : "bg-secondary"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
                variant="secondary"
              >
                <span className="flex items-center gap-3 w-full">
                  {answer}
                  {showFeedback && idx === question.correctAnswer && <CheckCircle2 className="ml-auto w-5 h-5" />}
                  {showFeedback && idx === selectedAnswer && idx !== question.correctAnswer && (
                    <XCircle className="ml-auto w-5 h-5" />
                  )}
                </span>
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
