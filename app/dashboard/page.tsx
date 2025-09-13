"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Users, MessageCircle, Trophy, Calendar, TrendingUp, Clock, Target, Award } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function DashboardPage() {
  const user = {
    name: "María González",
    email: "maria@email.com",
    userType: "Estudiante",
    avatar: "/abstract-profile.png",
  }

  const stats = {
    coursesCompleted: 3,
    totalCourses: 12,
    communityPosts: 15,
    mentoringSessions: 2,
    achievements: 8,
  }

  const recentCourses = [
    {
      id: 1,
      title: "Fundamentos del Emprendimiento",
      progress: 85,
      nextLesson: "Validación de Ideas",
      duration: "45 min",
    },
    {
      id: 2,
      title: "Liderazgo Efectivo",
      progress: 60,
      nextLesson: "Comunicación Asertiva",
      duration: "30 min",
    },
    {
      id: 3,
      title: "Innovación y Creatividad",
      progress: 30,
      nextLesson: "Técnicas de Brainstorming",
      duration: "25 min",
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: "Sesión de Mentoría con Carlos R.",
      date: "Hoy, 3:00 PM",
      type: "mentorship",
    },
    {
      id: 2,
      title: "Webinar: Financiamiento para Startups",
      date: "Mañana, 6:00 PM",
      type: "webinar",
    },
    {
      id: 3,
      title: "Networking Virtual",
      date: "Viernes, 7:00 PM",
      type: "networking",
    },
  ]

  const achievements = [
    { name: "Primer Curso Completado", icon: "🎓" },
    { name: "Participación Activa", icon: "💬" },
    { name: "Mentor del Mes", icon: "🌟" },
    { name: "Innovador", icon: "💡" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">¡Hola, {user.name.split(" ")[0]}! 👋</h1>
          <p className="text-muted-foreground">
            Continúa desarrollando tu potencial emprendedor. Tienes {stats.coursesCompleted} cursos completados de{" "}
            {stats.totalCourses}.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{stats.coursesCompleted}</div>
                  <div className="text-xs text-muted-foreground">Cursos completados</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-secondary" />
                <div>
                  <div className="text-2xl font-bold">{stats.communityPosts}</div>
                  <div className="text-xs text-muted-foreground">Posts en comunidad</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">{stats.mentoringSessions}</div>
                  <div className="text-xs text-muted-foreground">Sesiones mentoría</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-secondary" />
                <div>
                  <div className="text-2xl font-bold">{stats.achievements}</div>
                  <div className="text-xs text-muted-foreground">Logros obtenidos</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold">85%</div>
                  <div className="text-xs text-muted-foreground">Progreso general</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Continue Learning */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>Continúa Aprendiendo</span>
                </CardTitle>
                <CardDescription>Retoma donde lo dejaste y sigue avanzando en tu desarrollo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentCourses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold">{course.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">Próxima lección: {course.nextLesson}</p>
                        <div className="flex items-center space-x-2">
                          <Progress value={course.progress} className="flex-1" />
                          <span className="text-sm text-muted-foreground">{course.progress}%</span>
                        </div>
                      </div>
                      <div className="ml-4 text-right">
                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                          <Clock className="w-4 h-4 mr-1" />
                          {course.duration}
                        </div>
                        <Button size="sm" asChild>
                          <Link href={`/courses/${course.id}`}>Continuar</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Button variant="outline" asChild className="w-full bg-transparent">
                    <Link href="/courses">Ver todos los cursos</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>Logros Recientes</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="text-center p-4 border rounded-lg">
                      <div className="text-2xl mb-2">{achievement.icon}</div>
                      <div className="text-sm font-medium">{achievement.name}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Próximos Eventos</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="p-3 border rounded-lg">
                      <h4 className="font-medium text-sm">{event.title}</h4>
                      <p className="text-xs text-muted-foreground">{event.date}</p>
                      <Badge variant="secondary" className="mt-2 text-xs">
                        {event.type === "mentorship" && "Mentoría"}
                        {event.type === "webinar" && "Webinar"}
                        {event.type === "networking" && "Networking"}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                  Ver calendario completo
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/community">
                    <Users className="w-4 h-4 mr-2" />
                    Explorar Comunidad
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/mentorship">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Agendar Mentoría
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/resources">
                    <Target className="w-4 h-4 mr-2" />
                    Descargar Recursos
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Progress Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Tu Progreso</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Cursos completados</span>
                      <span>
                        {stats.coursesCompleted}/{stats.totalCourses}
                      </span>
                    </div>
                    <Progress value={(stats.coursesCompleted / stats.totalCourses) * 100} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Participación comunidad</span>
                      <span>Activa</span>
                    </div>
                    <Progress value={75} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Sesiones mentoría</span>
                      <span>{stats.mentoringSessions}/5</span>
                    </div>
                    <Progress value={(stats.mentoringSessions / 5) * 100} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
