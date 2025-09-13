"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  ArrowLeft,
  BookOpen,
  Trophy,
  Target,
  Clock,
  Award,
  Zap,
  Users,
  Download,
  Eye,
  CheckCircle,
  Star,
  BarChart3,
} from "lucide-react"
import Link from "next/link"

export default function ProgressPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  const overallStats = {
    coursesCompleted: 3,
    totalCourses: 12,
    completionRate: 25,
    totalHours: 45,
    streak: 12,
    rank: 156,
    totalUsers: 2847,
  }

  const courseProgress = [
    {
      id: 1,
      title: "Fundamentos del Emprendimiento",
      category: "Básico",
      progress: 100,
      completedLessons: 8,
      totalLessons: 8,
      timeSpent: "12h 30m",
      lastAccessed: "Completado",
      certificate: true,
      rating: 4.8,
    },
    {
      id: 2,
      title: "Liderazgo Efectivo",
      category: "Intermedio",
      progress: 75,
      completedLessons: 6,
      totalLessons: 8,
      timeSpent: "9h 15m",
      lastAccessed: "Hace 2 días",
      certificate: false,
      rating: null,
    },
    {
      id: 3,
      title: "Innovación y Creatividad",
      category: "Avanzado",
      progress: 40,
      completedLessons: 3,
      totalLessons: 10,
      timeSpent: "4h 45m",
      lastAccessed: "Hace 1 semana",
      certificate: false,
      rating: null,
    },
  ]

  const skillsProgress = [
    { skill: "Liderazgo", level: 85, category: "Habilidades Blandas" },
    { skill: "Creatividad", level: 70, category: "Innovación" },
    { skill: "Comunicación", level: 90, category: "Habilidades Blandas" },
    { skill: "Análisis Financiero", level: 45, category: "Técnicas" },
    { skill: "Marketing Digital", level: 60, category: "Técnicas" },
    { skill: "Gestión de Equipos", level: 75, category: "Liderazgo" },
  ]

  const achievements = [
    {
      id: 1,
      name: "Primer Curso Completado",
      description: "Completaste tu primer curso en la plataforma",
      icon: "🎓",
      earned: true,
      date: "15 Dic 2024",
      rarity: "Común",
    },
    {
      id: 2,
      name: "Racha de 7 días",
      description: "Mantuviste una racha de aprendizaje de 7 días consecutivos",
      icon: "🔥",
      earned: true,
      date: "20 Dic 2024",
      rarity: "Poco común",
    },
    {
      id: 3,
      name: "Mentor Activo",
      description: "Participaste en 5 sesiones de mentoría",
      icon: "🌟",
      earned: true,
      date: "28 Dic 2024",
      rarity: "Raro",
    },
    {
      id: 4,
      name: "Innovador",
      description: "Completaste todos los cursos de innovación",
      icon: "💡",
      earned: false,
      date: null,
      rarity: "Épico",
    },
  ]

  const weeklyActivity = [
    { day: "Lun", hours: 2.5, completed: true },
    { day: "Mar", hours: 1.8, completed: true },
    { day: "Mié", hours: 3.2, completed: true },
    { day: "Jue", hours: 0, completed: false },
    { day: "Vie", hours: 2.1, completed: true },
    { day: "Sáb", hours: 1.5, completed: true },
    { day: "Dom", hours: 0.8, completed: true },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Común":
        return "bg-gray-100 text-gray-700"
      case "Poco común":
        return "bg-green-100 text-green-700"
      case "Raro":
        return "bg-blue-100 text-blue-700"
      case "Épico":
        return "bg-purple-100 text-purple-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Mi Progreso</span>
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

      <div className="container mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpen className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">{overallStats.coursesCompleted}</div>
              <div className="text-xs text-muted-foreground">Cursos Completados</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="w-6 h-6 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold">{overallStats.completionRate}%</div>
              <div className="text-xs text-muted-foreground">Tasa Completación</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">{overallStats.totalHours}h</div>
              <div className="text-xs text-muted-foreground">Horas Totales</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Zap className="w-6 h-6 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">{overallStats.streak}</div>
              <div className="text-xs text-muted-foreground">Días Consecutivos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">#{overallStats.rank}</div>
              <div className="text-xs text-muted-foreground">Ranking Global</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">{overallStats.totalUsers.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Usuarios Totales</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Award className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">{achievements.filter((a) => a.earned).length}</div>
              <div className="text-xs text-muted-foreground">Logros Obtenidos</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="courses" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="courses">Cursos</TabsTrigger>
            <TabsTrigger value="skills">Habilidades</TabsTrigger>
            <TabsTrigger value="achievements">Logros</TabsTrigger>
            <TabsTrigger value="activity">Actividad</TabsTrigger>
          </TabsList>

          {/* Courses Progress */}
          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Progreso de Cursos</CardTitle>
                <CardDescription>Seguimiento detallado de tu avance en cada curso</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {courseProgress.map((course) => (
                    <div key={course.id} className="border rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-semibold">{course.title}</h3>
                            <Badge variant="outline">{course.category}</Badge>
                            {course.certificate && (
                              <Badge className="bg-green-100 text-green-700">
                                <Award className="w-3 h-3 mr-1" />
                                Certificado
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                            <span>
                              {course.completedLessons}/{course.totalLessons} lecciones
                            </span>
                            <span>{course.timeSpent} invertidas</span>
                            <span>Último acceso: {course.lastAccessed}</span>
                          </div>
                        </div>
                        {course.rating && (
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{course.rating}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progreso del curso</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button size="sm" disabled={course.progress === 100}>
                          {course.progress === 100 ? "Completado" : "Continuar"}
                        </Button>
                        {course.certificate && (
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Certificado
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Ver Detalles
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Progress */}
          <TabsContent value="skills" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Desarrollo de Habilidades</CardTitle>
                <CardDescription>Tu progreso en las diferentes competencias emprendedoras</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {skillsProgress.map((skill, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-medium">{skill.skill}</h4>
                          <p className="text-sm text-muted-foreground">{skill.category}</p>
                        </div>
                        <Badge variant="outline">{skill.level}%</Badge>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements */}
          <TabsContent value="achievements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Logros y Reconocimientos</CardTitle>
                <CardDescription>Celebra tus hitos y descubre nuevos desafíos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`border rounded-lg p-4 ${achievement.earned ? "bg-card" : "bg-muted/30 opacity-60"}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{achievement.name}</h4>
                            <Badge className={getRarityColor(achievement.rarity)}>{achievement.rarity}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                          {achievement.earned ? (
                            <div className="flex items-center gap-1 text-sm text-green-600">
                              <CheckCircle className="w-4 h-4" />
                              <span>Obtenido el {achievement.date}</span>
                            </div>
                          ) : (
                            <div className="text-sm text-muted-foreground">🔒 Por desbloquear</div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity */}
          <TabsContent value="activity" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Actividad Semanal</CardTitle>
                  <CardDescription>Tu dedicación durante los últimos 7 días</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {weeklyActivity.map((day, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${day.completed ? "bg-green-500" : "bg-gray-300"}`} />
                          <span className="font-medium">{day.day}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all"
                              style={{ width: `${Math.min((day.hours / 4) * 100, 100)}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground w-12">{day.hours}h</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Estadísticas del Mes</CardTitle>
                  <CardDescription>Resumen de tu actividad en enero 2025</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Días activos</span>
                    <span className="font-semibold">18/31</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Horas totales</span>
                    <span className="font-semibold">32.5h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Lecciones completadas</span>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Recursos descargados</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Posts en comunidad</span>
                    <span className="font-semibold">8</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
