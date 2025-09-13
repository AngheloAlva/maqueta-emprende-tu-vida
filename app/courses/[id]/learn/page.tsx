"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  CheckCircle,
  Lock,
  BookOpen,
  FileText,
  Download,
  MessageCircle,
  Settings,
  Maximize,
  Volume2,
  Zap,
  ArrowLeft,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

export default function LearnPage({ params }: { params: { id: string } }) {
  const [currentLesson, setCurrentLesson] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showNotes, setShowNotes] = useState(false)

  // Mock course data
  const course = {
    id: 1,
    title: "Fundamentos del Emprendimiento",
    totalLessons: 24,
    completedLessons: 3,
  }

  const modules = [
    {
      id: 1,
      title: "Introducción al Emprendimiento",
      lessons: [
        {
          id: 1,
          title: "¿Qué es el emprendimiento?",
          duration: "15:30",
          completed: true,
          type: "video",
          videoUrl: "/placeholder-video.mp4",
          description:
            "En esta lección exploraremos los conceptos fundamentales del emprendimiento y su importancia en la economía actual.",
        },
        {
          id: 2,
          title: "Características del emprendedor",
          duration: "20:45",
          completed: true,
          type: "video",
          videoUrl: "/placeholder-video.mp4",
          description: "Analizaremos las características principales que definen a un emprendedor exitoso.",
        },
        {
          id: 3,
          title: "Ecosistema emprendedor",
          duration: "18:20",
          completed: true,
          type: "video",
          videoUrl: "/placeholder-video.mp4",
          description: "Conoceremos los diferentes actores que conforman el ecosistema emprendedor.",
        },
        {
          id: 4,
          title: "Quiz: Conceptos básicos",
          duration: "10:00",
          completed: false,
          type: "quiz",
          description: "Evaluación de los conceptos aprendidos en este módulo.",
        },
      ],
    },
    {
      id: 2,
      title: "Generación y Validación de Ideas",
      lessons: [
        {
          id: 5,
          title: "Técnicas de generación de ideas",
          duration: "25:15",
          completed: false,
          type: "video",
          videoUrl: "/placeholder-video.mp4",
          description: "Aprenderemos diferentes técnicas para generar ideas de negocio innovadoras.",
        },
        {
          id: 6,
          title: "Análisis de problemas y necesidades",
          duration: "22:30",
          completed: false,
          type: "video",
          videoUrl: "/placeholder-video.mp4",
          description: "Identificaremos problemas reales que pueden convertirse en oportunidades de negocio.",
        },
      ],
    },
  ]

  const currentLessonData = modules.flatMap((module) => module.lessons).find((lesson) => lesson.id === currentLesson)

  const allLessons = modules.flatMap((module) => module.lessons)
  const currentLessonIndex = allLessons.findIndex((lesson) => lesson.id === currentLesson)
  const nextLesson = allLessons[currentLessonIndex + 1]
  const prevLesson = allLessons[currentLessonIndex - 1]

  const progressPercentage = (course.completedLessons / course.totalLessons) * 100

  const handleLessonComplete = () => {
    // Mark current lesson as completed and move to next
    if (nextLesson) {
      setCurrentLesson(nextLesson.id)
    }
  }

  const notes = [
    {
      timestamp: "02:30",
      content: "El emprendimiento es la capacidad de identificar oportunidades y convertirlas en valor.",
    },
    {
      timestamp: "08:15",
      content: "Características clave: innovación, riesgo calculado, perseverancia.",
    },
    {
      timestamp: "12:45",
      content: "El ecosistema incluye: emprendedores, inversionistas, mentores, instituciones.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                href={`/courses/${params.id}`}
                className="flex items-center text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Volver al curso</span>
              </Link>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-sm">{course.title}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <span className="text-muted-foreground">Progreso:</span>
                <span className="font-medium">
                  {course.completedLessons}/{course.totalLessons}
                </span>
                <Progress value={progressPercentage} className="w-20" />
              </div>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar - Course Content */}
        <div className="w-80 border-r bg-card/30 flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-semibold mb-2">Contenido del curso</h2>
            <div className="text-sm text-muted-foreground">
              {course.completedLessons} de {course.totalLessons} lecciones completadas
            </div>
            <Progress value={progressPercentage} className="mt-2" />
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {modules.map((module) => (
                <div key={module.id}>
                  <h3 className="font-medium text-sm mb-2">{module.title}</h3>
                  <div className="space-y-1">
                    {module.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => setCurrentLesson(lesson.id)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${
                          currentLesson === lesson.id ? "bg-primary/10 border-primary" : "hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          {lesson.completed ? (
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          ) : lesson.id <= currentLesson ? (
                            <Play className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                          ) : (
                            <Lock className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">{lesson.title}</div>
                            <div className="text-xs text-muted-foreground flex items-center space-x-2">
                              <span>{lesson.type === "video" ? "Video" : "Quiz"}</span>
                              <span>•</span>
                              <span>{lesson.duration}</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="bg-black relative aspect-video">
            {currentLessonData?.type === "video" ? (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                  </div>
                  <p className="text-lg font-medium">{currentLessonData.title}</p>
                  <p className="text-sm text-white/70 mt-1">{currentLessonData.duration}</p>
                </div>

                {/* Video Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                      disabled={!prevLesson}
                      onClick={() => prevLesson && setCurrentLesson(prevLesson.id)}
                    >
                      <SkipBack className="w-5 h-5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                      disabled={!nextLesson}
                      onClick={() => nextLesson && setCurrentLesson(nextLesson.id)}
                    >
                      <SkipForward className="w-5 h-5" />
                    </Button>

                    <div className="flex-1">
                      <Progress value={45} className="bg-white/20" />
                    </div>

                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                      <Volume2 className="w-5 h-5" />
                    </Button>

                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                      <Maximize className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <div className="text-center">
                  <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{currentLessonData?.title}</h3>
                  <p className="text-muted-foreground">Quiz interactivo</p>
                </div>
              </div>
            )}
          </div>

          {/* Lesson Content */}
          <div className="flex-1 p-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold mb-2">{currentLessonData?.title}</h1>
                  <p className="text-muted-foreground">{currentLessonData?.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => setShowNotes(!showNotes)}>
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Notas
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Recursos
                  </Button>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  {currentLessonData?.type === "video" ? (
                    <Card>
                      <CardHeader>
                        <CardTitle>Transcripción</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4 text-sm">
                          <p>
                            En esta lección vamos a explorar los conceptos fundamentales del emprendimiento. El
                            emprendimiento es mucho más que simplemente iniciar un negocio; es una mentalidad, una forma
                            de ver el mundo y identificar oportunidades donde otros ven problemas.
                          </p>
                          <p>
                            Los emprendedores son personas que tienen la capacidad de identificar necesidades no
                            satisfechas en el mercado y desarrollar soluciones innovadoras para abordarlas. Esto
                            requiere una combinación única de creatividad, determinación y habilidades de ejecución.
                          </p>
                          <p>
                            A lo largo de este curso, aprenderemos sobre las diferentes etapas del proceso emprendedor,
                            desde la generación de ideas hasta la implementación y escalamiento de un negocio exitoso.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card>
                      <CardHeader>
                        <CardTitle>Quiz: Conceptos Básicos</CardTitle>
                        <CardDescription>Evalúa tu comprensión de los conceptos fundamentales</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div>
                            <h4 className="font-medium mb-3">
                              1. ¿Cuál es la definición más completa de emprendimiento?
                            </h4>
                            <div className="space-y-2">
                              {[
                                "Iniciar cualquier tipo de negocio",
                                "La capacidad de identificar oportunidades y convertirlas en valor",
                                "Trabajar por cuenta propia",
                                "Tener una idea innovadora",
                              ].map((option, index) => (
                                <label key={index} className="flex items-center space-x-2 cursor-pointer">
                                  <input type="radio" name="q1" value={index} className="text-primary" />
                                  <span className="text-sm">{option}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <Separator />

                          <div>
                            <h4 className="font-medium mb-3">
                              2. ¿Cuáles son las características principales de un emprendedor?
                            </h4>
                            <div className="space-y-2">
                              {[
                                "Solo la creatividad",
                                "Innovación, riesgo calculado y perseverancia",
                                "Únicamente el capital disponible",
                                "La suerte y los contactos",
                              ].map((option, index) => (
                                <label key={index} className="flex items-center space-x-2 cursor-pointer">
                                  <input type="radio" name="q2" value={index} className="text-primary" />
                                  <span className="text-sm">{option}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex space-x-2">
                          <Button>Enviar respuestas</Button>
                          <Button variant="outline">Revisar más tarde</Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {showNotes && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Mis Notas</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {notes.map((note, index) => (
                            <div key={index} className="p-3 border rounded-lg">
                              <div className="text-xs text-primary font-medium mb-1">{note.timestamp}</div>
                              <div className="text-sm">{note.content}</div>
                            </div>
                          ))}
                        </div>
                        <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                          <FileText className="w-4 h-4 mr-2" />
                          Agregar nota
                        </Button>
                      </CardContent>
                    </Card>
                  )}

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recursos</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <Download className="w-4 h-4 mr-2" />
                          Presentación PDF
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <Download className="w-4 h-4 mr-2" />
                          Plantilla Canvas
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                          <Download className="w-4 h-4 mr-2" />
                          Ejercicios prácticos
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Navegación</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start bg-transparent"
                        disabled={!prevLesson}
                        onClick={() => prevLesson && setCurrentLesson(prevLesson.id)}
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Lección anterior
                      </Button>

                      {currentLessonData?.completed ? (
                        <Button
                          size="sm"
                          className="w-full justify-start"
                          disabled={!nextLesson}
                          onClick={() => nextLesson && setCurrentLesson(nextLesson.id)}
                        >
                          <ArrowRight className="w-4 h-4 mr-2" />
                          Siguiente lección
                        </Button>
                      ) : (
                        <Button size="sm" className="w-full justify-start" onClick={handleLessonComplete}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Marcar como completada
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
