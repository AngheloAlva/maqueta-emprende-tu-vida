import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Play, CheckCircle, Clock, Users, Lightbulb, Target, Zap, Heart, Crown } from "lucide-react"
import Link from "next/link"
import ThemeToggle from "@/components/theme-toggle" // Import ThemeToggle component

const modules = [
  {
    id: "autoconfianza",
    title: "Autoconfianza",
    description: "Desarrolla una mentalidad sólida y confianza en tus capacidades emprendedoras.",
    progress: 75,
    duration: "4 semanas",
    lessons: 12,
    icon: Heart,
    difficulty: "Principiante",
    color: "bg-pink-100 text-pink-700",
    completed: false,
  },
  {
    id: "creatividad",
    title: "Creatividad",
    description: "Desbloquea tu potencial creativo y aprende técnicas de innovación.",
    progress: 100,
    duration: "3 semanas",
    lessons: 10,
    icon: Lightbulb,
    difficulty: "Principiante",
    color: "bg-yellow-100 text-yellow-700",
    completed: true,
  },
  {
    id: "resiliencia",
    title: "Resiliencia",
    description: "Construye la capacidad de superar obstáculos y adaptarte a los cambios.",
    progress: 45,
    duration: "5 semanas",
    lessons: 15,
    icon: Zap,
    difficulty: "Intermedio",
    color: "bg-blue-100 text-blue-700",
    completed: false,
  },
  {
    id: "proactividad",
    title: "Proactividad",
    description: "Aprende a tomar iniciativa y crear oportunidades en lugar de esperarlas.",
    progress: 0,
    duration: "4 semanas",
    lessons: 11,
    icon: Target,
    difficulty: "Intermedio",
    color: "bg-green-100 text-green-700",
    completed: false,
  },
  {
    id: "liderazgo",
    title: "Liderazgo Personal",
    description: "Desarrolla habilidades de liderazgo para inspirar y guiar a otros.",
    progress: 20,
    duration: "6 semanas",
    lessons: 18,
    icon: Crown,
    difficulty: "Avanzado",
    color: "bg-purple-100 text-purple-700",
    completed: false,
  },
  {
    id: "networking",
    title: "Networking Estratégico",
    description: "Construye una red de contactos valiosa para tu desarrollo profesional.",
    progress: 0,
    duration: "3 semanas",
    lessons: 9,
    icon: Users,
    difficulty: "Intermedio",
    color: "bg-indigo-100 text-indigo-700",
    completed: false,
  },
]

export default function ModulesPage() {
  const completedModules = modules.filter((m) => m.completed).length
  const totalProgress = Math.round(modules.reduce((acc, m) => acc + m.progress, 0) / modules.length)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Módulos Formativos</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <Button asChild>
                <Link href="/dashboard">Ver Dashboard</Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Progress Overview */}
      <section className="py-8 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Progreso General</p>
                    <p className="text-2xl font-bold">{totalProgress}%</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <Progress value={totalProgress} className="mt-4" />
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Módulos Completados</p>
                    <p className="text-2xl font-bold">
                      {completedModules}/{modules.length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Tiempo Estimado</p>
                    <p className="text-2xl font-bold">25 sem</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">Árbol de Contenido</h1>
            <p className="text-muted-foreground max-w-2xl">
              Explora nuestros módulos formativos diseñados para desarrollar tu actitud emprendedora paso a paso. Cada
              módulo incluye contenido interactivo, ejercicios prácticos y evaluaciones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const IconComponent = module.icon
              return (
                <Card
                  key={module.id}
                  className="group hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                >
                  {module.completed && (
                    <div className="absolute top-4 right-4 z-10">
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Completado
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${module.color}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {module.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{module.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">{module.description}</p>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progreso</span>
                        <span className="font-medium">{module.progress}%</span>
                      </div>
                      <Progress value={module.progress} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {module.duration}
                      </div>
                      <div className="flex items-center">
                        <Play className="w-4 h-4 mr-1" />
                        {module.lessons} lecciones
                      </div>
                    </div>

                    <Button asChild className="w-full mt-4" variant={module.progress > 0 ? "default" : "outline"}>
                      <Link href={`/modules/${module.id}`}>
                        {module.progress === 0 ? "Comenzar" : module.completed ? "Revisar" : "Continuar"}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">Ruta de Aprendizaje Recomendada</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sigue esta secuencia para obtener el máximo beneficio de tu experiencia de aprendizaje emprendedor.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            {["Autoconfianza", "Creatividad", "Resiliencia", "Proactividad", "Liderazgo Personal"].map(
              (step, index) => (
                <div key={step} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm font-medium mt-2 text-center">{step}</p>
                  </div>
                  {index < 4 && <div className="hidden md:block w-8 h-0.5 bg-border ml-4" />}
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
