"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import { BookOpen, Clock, Users, Star, Play, CheckCircle, Lock, Award, Zap, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [currentProgress, setCurrentProgress] = useState(0)

  // Mock course data - in real app, fetch based on params.id
  const course = {
    id: 1,
    title: "Fundamentos del Emprendimiento",
    description:
      "Aprende los conceptos básicos para iniciar tu propio negocio desde cero. Este curso te proporcionará las herramientas fundamentales para convertir tu idea en una empresa exitosa.",
    longDescription:
      "En este curso completo de fundamentos del emprendimiento, explorarás desde la generación de ideas hasta la implementación de tu modelo de negocio. Aprenderás a validar tu idea, crear un plan de negocios sólido, entender tu mercado objetivo y desarrollar estrategias efectivas para el lanzamiento y crecimiento de tu emprendimiento.",
    instructor: "Dr. Carlos Mendoza",
    instructorBio:
      "Emprendedor serial con más de 15 años de experiencia. Ha fundado 3 startups exitosas y actualmente es mentor en varios programas de aceleración.",
    instructorAvatar: "/placeholder.svg?height=80&width=80",
    category: "Emprendimiento",
    level: "Principiante",
    duration: "8 semanas",
    lessons: 24,
    students: 1250,
    rating: 4.8,
    reviews: 156,
    price: "Gratis",
    image: "/entrepreneurship-course-hero.jpg",
    tags: ["Emprendimiento", "Negocios", "Startup", "Plan de Negocios"],
    learningObjectives: [
      "Identificar y validar oportunidades de negocio",
      "Desarrollar un modelo de negocio viable",
      "Crear un plan de negocios completo",
      "Entender el ecosistema emprendedor",
      "Aplicar metodologías ágiles en emprendimiento",
    ],
    requirements: [
      "Ganas de aprender y emprender",
      "Acceso a internet y computadora",
      "Tiempo dedicado de 3-4 horas por semana",
    ],
  }

  const modules = [
    {
      id: 1,
      title: "Introducción al Emprendimiento",
      lessons: [
        { id: 1, title: "¿Qué es el emprendimiento?", duration: "15 min", completed: true, type: "video" },
        { id: 2, title: "Características del emprendedor", duration: "20 min", completed: true, type: "video" },
        { id: 3, title: "Ecosistema emprendedor", duration: "18 min", completed: false, type: "video" },
        { id: 4, title: "Quiz: Conceptos básicos", duration: "10 min", completed: false, type: "quiz" },
      ],
    },
    {
      id: 2,
      title: "Generación y Validación de Ideas",
      lessons: [
        { id: 5, title: "Técnicas de generación de ideas", duration: "25 min", completed: false, type: "video" },
        { id: 6, title: "Análisis de problemas y necesidades", duration: "22 min", completed: false, type: "video" },
        { id: 7, title: "Validación de hipótesis", duration: "30 min", completed: false, type: "video" },
        {
          id: 8,
          title: "Ejercicio práctico: Tu idea de negocio",
          duration: "45 min",
          completed: false,
          type: "assignment",
        },
      ],
    },
    {
      id: 3,
      title: "Modelo de Negocio",
      lessons: [
        { id: 9, title: "Canvas del modelo de negocio", duration: "35 min", completed: false, type: "video" },
        { id: 10, title: "Propuesta de valor", duration: "28 min", completed: false, type: "video" },
        { id: 11, title: "Segmentación de clientes", duration: "25 min", completed: false, type: "video" },
        { id: 12, title: "Canales de distribución", duration: "20 min", completed: false, type: "video" },
      ],
    },
    {
      id: 4,
      title: "Plan de Negocios",
      lessons: [
        { id: 13, title: "Estructura del plan de negocios", duration: "30 min", completed: false, type: "video" },
        { id: 14, title: "Análisis de mercado", duration: "40 min", completed: false, type: "video" },
        { id: 15, title: "Proyecciones financieras", duration: "45 min", completed: false, type: "video" },
        { id: 16, title: "Presentación del plan", duration: "25 min", completed: false, type: "video" },
      ],
    },
  ]

  const reviews = [
    {
      id: 1,
      user: "Ana García",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
      date: "Hace 2 semanas",
      comment:
        "Excelente curso para comenzar en el mundo del emprendimiento. El Dr. Mendoza explica de manera muy clara y práctica.",
    },
    {
      id: 2,
      user: "Luis Martínez",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
      date: "Hace 1 mes",
      comment: "Me ayudó mucho a estructurar mi idea de negocio. Los ejercicios prácticos son muy útiles.",
    },
    {
      id: 3,
      user: "Carmen López",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4,
      date: "Hace 1 mes",
      comment: "Buen contenido y bien organizado. Recomendado para principiantes.",
    },
  ]

  const completedLessons = modules.reduce(
    (total, module) => total + module.lessons.filter((lesson) => lesson.completed).length,
    0,
  )
  const totalLessons = modules.reduce((total, module) => total + module.lessons.length, 0)
  const progressPercentage = (completedLessons / totalLessons) * 100

  const handleEnroll = () => {
    setIsEnrolled(true)
    setCurrentProgress(progressPercentage)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Emprende tu Vida</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link href="/courses" className="text-foreground hover:text-primary transition-colors">
                Cursos
              </Link>
              <Link href="/community" className="text-muted-foreground hover:text-primary transition-colors">
                Comunidad
              </Link>
              <Link href="/mentorship" className="text-muted-foreground hover:text-primary transition-colors">
                Mentoría
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <Avatar>
                <AvatarImage src="/placeholder.svg" alt="Usuario" />
                <AvatarFallback>MG</AvatarFallback>
              </Avatar>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/courses"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a cursos
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Hero */}
            <div className="mb-8">
              <img
                src={course.image || "/placeholder.svg"}
                alt={course.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />

              <div className="flex flex-wrap gap-2 mb-4">
                {course.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">{course.description}</p>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-6">
                <div className="flex items-center space-x-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.lessons} lecciones</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{course.students} estudiantes</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>
                    {course.rating} ({course.reviews} reseñas)
                  </span>
                </div>
              </div>

              {isEnrolled && (
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Tu progreso</span>
                    <span>{Math.round(progressPercentage)}% completado</span>
                  </div>
                  <Progress value={progressPercentage} />
                </div>
              )}
            </div>

            {/* Course Content Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Descripción</TabsTrigger>
                <TabsTrigger value="curriculum">Contenido</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
                <TabsTrigger value="reviews">Reseñas</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Acerca de este curso</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">{course.longDescription}</p>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Lo que aprenderás:</h4>
                        <ul className="space-y-2">
                          {course.learningObjectives.map((objective, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{objective}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Requisitos:</h4>
                        <ul className="space-y-2">
                          {course.requirements.map((requirement, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <div className="w-2 h-2 bg-muted-foreground rounded-full mt-2 flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{requirement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="curriculum">
                <Card>
                  <CardHeader>
                    <CardTitle>Contenido del curso</CardTitle>
                    <CardDescription>
                      {course.lessons} lecciones • {course.duration} de contenido
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {modules.map((module, moduleIndex) => (
                        <AccordionItem key={module.id} value={`module-${module.id}`}>
                          <AccordionTrigger className="text-left">
                            <div className="flex items-center justify-between w-full mr-4">
                              <span className="font-medium">
                                Módulo {moduleIndex + 1}: {module.title}
                              </span>
                              <span className="text-sm text-muted-foreground">{module.lessons.length} lecciones</span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-2 pl-4">
                              {module.lessons.map((lesson, lessonIndex) => (
                                <div
                                  key={lesson.id}
                                  className="flex items-center justify-between p-3 border rounded-lg"
                                >
                                  <div className="flex items-center space-x-3">
                                    {lesson.completed ? (
                                      <CheckCircle className="w-5 h-5 text-primary" />
                                    ) : isEnrolled ? (
                                      <Play className="w-5 h-5 text-muted-foreground" />
                                    ) : (
                                      <Lock className="w-5 h-5 text-muted-foreground" />
                                    )}
                                    <div>
                                      <div className="font-medium text-sm">{lesson.title}</div>
                                      <div className="text-xs text-muted-foreground">
                                        {lesson.type === "video" && "Video"}
                                        {lesson.type === "quiz" && "Quiz"}
                                        {lesson.type === "assignment" && "Ejercicio"}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-sm text-muted-foreground">{lesson.duration}</div>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="instructor">
                <Card>
                  <CardHeader>
                    <CardTitle>Conoce a tu instructor</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-20 h-20">
                        <AvatarImage src={course.instructorAvatar || "/placeholder.svg"} alt={course.instructor} />
                        <AvatarFallback>
                          {course.instructor
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{course.instructor}</h3>
                        <p className="text-muted-foreground mb-4">{course.instructorBio}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-primary">15+</div>
                            <div className="text-sm text-muted-foreground">Años experiencia</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-primary">3</div>
                            <div className="text-sm text-muted-foreground">Startups fundadas</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-primary">5K+</div>
                            <div className="text-sm text-muted-foreground">Estudiantes</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-primary">4.9</div>
                            <div className="text-sm text-muted-foreground">Rating promedio</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews">
                <Card>
                  <CardHeader>
                    <CardTitle>Reseñas de estudiantes</CardTitle>
                    <CardDescription>
                      {course.rating} estrellas promedio • {course.reviews} reseñas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b pb-6 last:border-b-0">
                          <div className="flex items-start space-x-4">
                            <Avatar>
                              <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.user} />
                              <AvatarFallback>
                                {review.user
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold">{review.user}</h4>
                                <span className="text-sm text-muted-foreground">{review.date}</span>
                              </div>
                              <div className="flex items-center space-x-1 mb-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                                    }`}
                                  />
                                ))}
                              </div>
                              <p className="text-muted-foreground">{review.comment}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enrollment Card */}
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold mb-2">{course.price}</div>
                  {course.price === "Gratis" && <Badge variant="secondary">Acceso completo gratuito</Badge>}
                </div>

                {!isEnrolled ? (
                  <Button onClick={handleEnroll} className="w-full mb-4">
                    {course.price === "Gratis" ? "Inscribirse Gratis" : `Inscribirse por ${course.price}`}
                  </Button>
                ) : (
                  <Button asChild className="w-full mb-4">
                    <Link href={`/courses/${course.id}/learn`}>
                      <Play className="w-4 h-4 mr-2" />
                      Continuar aprendiendo
                    </Link>
                  </Button>
                )}

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Nivel:</span>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Duración:</span>
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Lecciones:</span>
                    <span>{course.lessons}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Estudiantes:</span>
                    <span>{course.students}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Certificado:</span>
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Incluye:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Acceso de por vida</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Certificado de finalización</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Recursos descargables</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Acceso móvil</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Related Courses */}
            <Card>
              <CardHeader>
                <CardTitle>Cursos relacionados</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    title: "Liderazgo Efectivo",
                    instructor: "Ana Rodríguez",
                    rating: 4.9,
                    price: "$49",
                  },
                  {
                    title: "Innovación y Creatividad",
                    instructor: "Roberto Silva",
                    rating: 4.7,
                    price: "$39",
                  },
                ].map((relatedCourse, index) => (
                  <div key={index} className="border rounded-lg p-3">
                    <h4 className="font-medium text-sm mb-1">{relatedCourse.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{relatedCourse.instructor}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">{relatedCourse.rating}</span>
                      </div>
                      <span className="text-sm font-semibold">{relatedCourse.price}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
