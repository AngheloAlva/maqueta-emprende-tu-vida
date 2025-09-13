import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Play, FileText, Video, Download, CheckCircle, Heart, PenTool, MessageSquare } from "lucide-react"
import Link from "next/link"
import ThemeToggle from "@/components/ui/theme-toggle" // Import ThemeToggle component

// Mock data for the module
const moduleData = {
  autoconfianza: {
    title: "Autoconfianza",
    description: "Desarrolla una mentalidad sólida y confianza en tus capacidades emprendedoras.",
    progress: 75,
    duration: "4 semanas",
    lessons: 12,
    icon: Heart,
    difficulty: "Principiante",
    color: "bg-pink-100 text-pink-700",
  },
}

const lessons = [
  {
    id: 1,
    title: "Introducción a la Autoconfianza",
    type: "video",
    duration: "15 min",
    completed: true,
    description: "Comprende los fundamentos de la autoconfianza y su importancia en el emprendimiento.",
  },
  {
    id: 2,
    title: "Identificando Creencias Limitantes",
    type: "text",
    duration: "20 min",
    completed: true,
    description: "Aprende a reconocer y superar las creencias que limitan tu potencial.",
  },
  {
    id: 3,
    title: "Ejercicio: Mapa de Fortalezas",
    type: "exercise",
    duration: "30 min",
    completed: true,
    description: "Actividad práctica para identificar y potenciar tus fortalezas personales.",
  },
  {
    id: 4,
    title: "Técnicas de Visualización",
    type: "video",
    duration: "18 min",
    completed: false,
    description: "Domina técnicas de visualización para fortalecer tu confianza.",
  },
  {
    id: 5,
    title: "Relatos Inspiradores: Casos de Éxito",
    type: "story",
    duration: "25 min",
    completed: false,
    description: "Historias reales de emprendedores que superaron sus miedos.",
  },
]

const resources = [
  {
    title: "Guía de Autoconfianza PDF",
    type: "pdf",
    size: "2.5 MB",
    description: "Manual completo con ejercicios y técnicas prácticas.",
  },
  {
    title: "Plantilla de Autoevaluación",
    type: "template",
    size: "1.2 MB",
    description: "Herramienta para medir tu progreso en autoconfianza.",
  },
  {
    title: "Audio de Meditación Guiada",
    type: "audio",
    size: "15.8 MB",
    description: "Sesión de 20 minutos para fortalecer la confianza interior.",
  },
]

export default function ModuleDetailPage({ params }: { params: { id: string } }) {
  const module = moduleData.autoconfianza // In a real app, this would be dynamic based on params.id
  const completedLessons = lessons.filter((l) => l.completed).length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/modules">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${module.color}`}>
                  <Heart className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-foreground">{module.title}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <Button asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Module Progress Header */}
      <section className="py-6 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline">{module.difficulty}</Badge>
                <Badge variant="secondary">{module.duration}</Badge>
              </div>
              <h1 className="text-2xl font-bold mb-2">{module.title}</h1>
              <p className="text-muted-foreground">{module.description}</p>
            </div>
            <div className="flex flex-col items-end space-y-2">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Progreso del módulo</p>
                <p className="text-2xl font-bold">{module.progress}%</p>
              </div>
              <Progress value={module.progress} className="w-32" />
              <p className="text-sm text-muted-foreground">
                {completedLessons}/{lessons.length} lecciones completadas
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Table of Contents */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Contenido del Módulo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      lesson.completed
                        ? "bg-primary/10 text-primary"
                        : lesson.id === 4
                          ? "bg-secondary/10 border border-secondary/20"
                          : "hover:bg-muted"
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {lesson.completed ? (
                        <CheckCircle className="w-4 h-4 text-primary" />
                      ) : lesson.type === "video" ? (
                        <Video className="w-4 h-4" />
                      ) : lesson.type === "exercise" ? (
                        <PenTool className="w-4 h-4" />
                      ) : lesson.type === "story" ? (
                        <MessageSquare className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{lesson.title}</p>
                      <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="lesson" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="lesson">Lección Actual</TabsTrigger>
                <TabsTrigger value="exercise">Ejercicio</TabsTrigger>
                <TabsTrigger value="resources">Recursos</TabsTrigger>
              </TabsList>

              <TabsContent value="lesson" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Técnicas de Visualización</CardTitle>
                      <Badge variant="outline">
                        <Video className="w-3 h-3 mr-1" />
                        Video
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Video Placeholder */}
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Play className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Video: Técnicas de Visualización</p>
                        <p className="text-sm text-muted-foreground">Duración: 18 minutos</p>
                      </div>
                    </div>

                    <Separator />

                    {/* Lesson Content */}
                    <div className="prose prose-gray max-w-none">
                      <h3>Introducción a las Técnicas de Visualización</h3>
                      <p>
                        La visualización es una herramienta poderosa que utilizan los emprendedores exitosos para
                        fortalecer su confianza y clarificar sus objetivos. En esta lección aprenderás:
                      </p>
                      <ul>
                        <li>Los fundamentos científicos de la visualización</li>
                        <li>Técnicas específicas para emprendedores</li>
                        <li>Cómo crear visualizaciones efectivas</li>
                        <li>Ejercicios prácticos para implementar diariamente</li>
                      </ul>

                      <h4>¿Por qué funciona la visualización?</h4>
                      <p>
                        Nuestro cerebro no distingue completamente entre una experiencia real y una vívidamente
                        imaginada. Cuando visualizas el éxito, tu mente subconsciente comienza a trabajar para hacer
                        realidad esa visión, aumentando tu confianza y motivación.
                      </p>
                    </div>

                    <div className="flex justify-between">
                      <Button variant="outline">
                        <ArrowLeft className="w-4 h-4" />
                      </Button>
                      <Button>
                        Marcar como Completada
                        <CheckCircle className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="exercise" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Ejercicio Práctico: Visualización del Éxito</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-secondary/10 p-6 rounded-lg">
                      <h4 className="font-semibold mb-3">Instrucciones del Ejercicio</h4>
                      <ol className="space-y-2 text-sm">
                        <li>1. Encuentra un lugar tranquilo donde no seas interrumpido</li>
                        <li>2. Cierra los ojos y respira profundamente 3 veces</li>
                        <li>3. Visualiza tu proyecto emprendedor ideal en detalle</li>
                        <li>4. Imagina cómo te sientes al alcanzar ese éxito</li>
                        <li>5. Mantén esta visualización por 10 minutos</li>
                        <li>6. Escribe tus reflexiones en el espacio de abajo</li>
                      </ol>
                    </div>

                    <div className="space-y-4">
                      <label className="text-sm font-medium">Reflexiones del ejercicio:</label>
                      <textarea
                        className="w-full h-32 p-3 border rounded-lg resize-none"
                        placeholder="Describe tu experiencia con el ejercicio de visualización..."
                      />
                    </div>

                    <Button className="w-full">Enviar Ejercicio</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="resources" className="space-y-6">
                <div className="grid gap-4">
                  {resources.map((resource, index) => (
                    <Card key={index}>
                      <CardContent className="flex items-center justify-between p-6">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            {resource.type === "pdf" ? (
                              <FileText className="w-6 h-6 text-primary" />
                            ) : resource.type === "template" ? (
                              <PenTool className="w-6 h-6 text-primary" />
                            ) : (
                              <Play className="w-6 h-6 text-primary" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold">{resource.title}</h4>
                            <p className="text-sm text-muted-foreground">{resource.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">{resource.size}</p>
                          </div>
                        </div>
                        <Button size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Descargar
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
