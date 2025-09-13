"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Star, Send, MessageSquare, ThumbsUp, ThumbsDown, CheckCircle } from "lucide-react"
import Link from "next/link"
import ThemeToggle from "@/components/ui/theme-toggle" // Import ThemeToggle component

export default function FeedbackPage() {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    moduleRating: "",
    contentQuality: "",
    difficulty: "",
    recommendation: "",
    improvements: [] as string[],
    comments: "",
    email: "",
  })

  const handleStarClick = (starValue: number) => {
    setRating(starValue)
  }

  const handleImprovementChange = (improvement: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        improvements: [...prev.improvements, improvement],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        improvements: prev.improvements.filter((item) => item !== improvement),
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the feedback to your backend
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8 pb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">¡Gracias por tu feedback!</h2>
            <p className="text-muted-foreground mb-6">
              Tu opinión es muy valiosa para nosotros y nos ayuda a mejorar continuamente la plataforma.
            </p>
            <div className="space-y-3">
              <Button asChild className="w-full">
                <Link href="/modules">Continuar Aprendiendo</Link>
              </Button>
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/dashboard">Ver Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/modules/autoconfianza">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Feedback del Módulo</span>
              </div>
            </div>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {/* Feedback Form */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-4">Comparte tu experiencia</h1>
            <p className="text-muted-foreground">
              Tu feedback nos ayuda a mejorar el contenido y la experiencia de aprendizaje para todos los usuarios.
            </p>
            <Badge variant="secondary" className="mt-4">
              Módulo: Autoconfianza
            </Badge>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Overall Rating */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2 text-primary" />
                  Calificación General
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">¿Cómo calificarías tu experiencia general con este módulo?</p>
                <div className="flex items-center space-x-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleStarClick(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-colors"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoverRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="text-sm text-muted-foreground">
                    {rating === 1 && "Muy insatisfecho"}
                    {rating === 2 && "Insatisfecho"}
                    {rating === 3 && "Neutral"}
                    {rating === 4 && "Satisfecho"}
                    {rating === 5 && "Muy satisfecho"}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Content Quality */}
            <Card>
              <CardHeader>
                <CardTitle>Calidad del Contenido</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">¿Qué te pareció la calidad del contenido del módulo?</p>
                <RadioGroup
                  value={formData.contentQuality}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, contentQuality: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="excelente" id="excelente" />
                    <Label htmlFor="excelente">Excelente - Muy útil y bien estructurado</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bueno" id="bueno" />
                    <Label htmlFor="bueno">Bueno - Útil con algunas mejoras posibles</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="regular" id="regular" />
                    <Label htmlFor="regular">Regular - Necesita mejoras significativas</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="malo" id="malo" />
                    <Label htmlFor="malo">Malo - No cumplió mis expectativas</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Difficulty Level */}
            <Card>
              <CardHeader>
                <CardTitle>Nivel de Dificultad</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">¿Cómo encontraste el nivel de dificultad del módulo?</p>
                <RadioGroup
                  value={formData.difficulty}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, difficulty: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="muy-facil" id="muy-facil" />
                    <Label htmlFor="muy-facil">Muy fácil</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="facil" id="facil" />
                    <Label htmlFor="facil">Fácil</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="adecuado" id="adecuado" />
                    <Label htmlFor="adecuado">Adecuado</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dificil" id="dificil" />
                    <Label htmlFor="dificil">Difícil</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="muy-dificil" id="muy-dificil" />
                    <Label htmlFor="muy-dificil">Muy difícil</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Recommendation */}
            <Card>
              <CardHeader>
                <CardTitle>Recomendación</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">¿Recomendarías este módulo a otros emprendedores?</p>
                <RadioGroup
                  value={formData.recommendation}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, recommendation: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="definitivamente" id="definitivamente" />
                    <Label htmlFor="definitivamente" className="flex items-center">
                      <ThumbsUp className="w-4 h-4 mr-2 text-green-600" />
                      Definitivamente sí
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="probablemente" id="probablemente" />
                    <Label htmlFor="probablemente">Probablemente sí</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="tal-vez" id="tal-vez" />
                    <Label htmlFor="tal-vez">Tal vez</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="probablemente-no" id="probablemente-no" />
                    <Label htmlFor="probablemente-no">Probablemente no</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="definitivamente-no" id="definitivamente-no" />
                    <Label htmlFor="definitivamente-no" className="flex items-center">
                      <ThumbsDown className="w-4 h-4 mr-2 text-red-600" />
                      Definitivamente no
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Improvements */}
            <Card>
              <CardHeader>
                <CardTitle>Áreas de Mejora</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  ¿Qué aspectos crees que podrían mejorarse? (Selecciona todas las que apliquen)
                </p>
                <div className="space-y-3">
                  {[
                    "Más ejemplos prácticos",
                    "Videos más cortos",
                    "Ejercicios más desafiantes",
                    "Mejor navegación",
                    "Más recursos descargables",
                    "Contenido más actualizado",
                    "Mejor diseño visual",
                    "Más interactividad",
                  ].map((improvement) => (
                    <div key={improvement} className="flex items-center space-x-2">
                      <Checkbox
                        id={improvement}
                        checked={formData.improvements.includes(improvement)}
                        onCheckedChange={(checked) => handleImprovementChange(improvement, checked as boolean)}
                      />
                      <Label htmlFor={improvement}>{improvement}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Comments */}
            <Card>
              <CardHeader>
                <CardTitle>Comentarios Adicionales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Comparte cualquier comentario adicional, sugerencia o experiencia específica:
                </p>
                <Textarea
                  placeholder="Escribe tus comentarios aquí..."
                  value={formData.comments}
                  onChange={(e) => setFormData((prev) => ({ ...prev, comments: e.target.value }))}
                  className="min-h-[120px]"
                />
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Información de Contacto (Opcional)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Si deseas que te contactemos para seguimiento o tienes preguntas específicas:
                </p>
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                />
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-center">
              <Button type="submit" size="lg" className="px-8">
                <Send className="w-4 h-4 mr-2" />
                Enviar Feedback
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
