"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import {
  Users,
  BookOpen,
  MessageCircle,
  TrendingUp,
  DollarSign,
  Settings,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Plus,
  Download,
  Upload,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  const overviewStats = {
    totalUsers: 2847,
    activeUsers: 1923,
    totalCourses: 24,
    totalRevenue: 45680,
    newUsersThisMonth: 234,
    courseCompletions: 1456,
    communityPosts: 892,
    supportTickets: 23,
  }

  const recentUsers = [
    {
      id: 1,
      name: "María González",
      email: "maria@email.com",
      joinDate: "2025-01-10",
      status: "active",
      coursesCompleted: 3,
      lastLogin: "Hace 2 horas",
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      email: "carlos@email.com",
      joinDate: "2025-01-08",
      status: "active",
      coursesCompleted: 1,
      lastLogin: "Hace 1 día",
    },
    {
      id: 3,
      name: "Ana López",
      email: "ana@email.com",
      joinDate: "2025-01-05",
      status: "inactive",
      coursesCompleted: 0,
      lastLogin: "Hace 1 semana",
    },
  ]

  const courseStats = [
    {
      id: 1,
      title: "Fundamentos del Emprendimiento",
      enrollments: 456,
      completions: 234,
      rating: 4.8,
      revenue: 12340,
      status: "published",
    },
    {
      id: 2,
      title: "Liderazgo Efectivo",
      enrollments: 389,
      completions: 198,
      rating: 4.7,
      revenue: 10560,
      status: "published",
    },
    {
      id: 3,
      title: "Innovación y Creatividad",
      enrollments: 267,
      completions: 89,
      rating: 4.6,
      revenue: 7230,
      status: "draft",
    },
  ]

  const supportTickets = [
    {
      id: 1,
      user: "María González",
      subject: "Problema con acceso al curso",
      priority: "high",
      status: "open",
      created: "Hace 2 horas",
    },
    {
      id: 2,
      user: "Carlos Ruiz",
      subject: "Solicitud de reembolso",
      priority: "medium",
      status: "in-progress",
      created: "Hace 1 día",
    },
    {
      id: 3,
      user: "Ana López",
      subject: "Pregunta sobre certificados",
      priority: "low",
      status: "resolved",
      created: "Hace 3 días",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700"
      case "medium":
        return "bg-yellow-100 text-yellow-700"
      case "low":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700"
      case "inactive":
        return "bg-gray-100 text-gray-700"
      case "published":
        return "bg-green-100 text-green-700"
      case "draft":
        return "bg-yellow-100 text-yellow-700"
      case "open":
        return "bg-red-100 text-red-700"
      case "in-progress":
        return "bg-yellow-100 text-yellow-700"
      case "resolved":
        return "bg-green-100 text-green-700"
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
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Panel de Administración</span>
            </div>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <Button variant="outline" asChild>
                <Link href="/dashboard">Ver Sitio</Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Usuarios Totales</p>
                  <p className="text-2xl font-bold">{overviewStats.totalUsers.toLocaleString()}</p>
                  <p className="text-xs text-green-600">+{overviewStats.newUsersThisMonth} este mes</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Usuarios Activos</p>
                  <p className="text-2xl font-bold">{overviewStats.activeUsers.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((overviewStats.activeUsers / overviewStats.totalUsers) * 100)}% del total
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Cursos Publicados</p>
                  <p className="text-2xl font-bold">{overviewStats.totalCourses}</p>
                  <p className="text-xs text-muted-foreground">{overviewStats.courseCompletions} completados</p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ingresos Totales</p>
                  <p className="text-2xl font-bold">${overviewStats.totalRevenue.toLocaleString()}</p>
                  <p className="text-xs text-green-600">+12% vs mes anterior</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="users">Usuarios</TabsTrigger>
            <TabsTrigger value="courses">Cursos</TabsTrigger>
            <TabsTrigger value="community">Comunidad</TabsTrigger>
            <TabsTrigger value="support">Soporte</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gestión de Usuarios</CardTitle>
                    <CardDescription>Administra y monitorea la actividad de los usuarios</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Exportar
                    </Button>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Nuevo Usuario
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar usuarios..." className="pl-10" />
                  </div>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtros
                  </Button>
                </div>

                <div className="space-y-4">
                  {recentUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src="/abstract-profile.png" />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{user.name}</h4>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                            <span>Registro: {user.joinDate}</span>
                            <span>Cursos: {user.coursesCompleted}</span>
                            <span>Último acceso: {user.lastLogin}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(user.status)}>
                          {user.status === "active" ? "Activo" : "Inactivo"}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Course Management */}
          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gestión de Cursos</CardTitle>
                    <CardDescription>Administra el contenido educativo de la plataforma</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Importar
                    </Button>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Nuevo Curso
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courseStats.map((course) => (
                    <div key={course.id} className="border rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-semibold">{course.title}</h3>
                            <Badge className={getStatusColor(course.status)}>
                              {course.status === "published" ? "Publicado" : "Borrador"}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Inscripciones</p>
                              <p className="font-semibold">{course.enrollments}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Completados</p>
                              <p className="font-semibold">{course.completions}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Rating</p>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold">{course.rating}</span>
                              </div>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Ingresos</p>
                              <p className="font-semibold">${course.revenue.toLocaleString()}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Tasa de completación</span>
                          <span>{Math.round((course.completions / course.enrollments) * 100)}%</span>
                        </div>
                        <Progress value={(course.completions / course.enrollments) * 100} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Community Management */}
          <TabsContent value="community" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Actividad de la Comunidad</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Posts totales</span>
                    <span className="font-semibold">{overviewStats.communityPosts}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Posts hoy</span>
                    <span className="font-semibold">23</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Usuarios activos</span>
                    <span className="font-semibold">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Posts reportados</span>
                    <span className="font-semibold text-red-600">3</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Moderación</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Revisar contenido reportado (3)
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Gestionar comentarios
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Users className="w-4 h-4 mr-2" />
                    Usuarios suspendidos
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Support Management */}
          <TabsContent value="support" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Tickets de Soporte</CardTitle>
                    <CardDescription>Gestiona las consultas y problemas de los usuarios</CardDescription>
                  </div>
                  <Badge variant="outline">{overviewStats.supportTickets} tickets abiertos</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {supportTickets.map((ticket) => (
                    <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{ticket.subject}</h4>
                          <Badge className={getPriorityColor(ticket.priority)}>
                            {ticket.priority === "high" ? "Alta" : ticket.priority === "medium" ? "Media" : "Baja"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Usuario: {ticket.user}</p>
                        <p className="text-xs text-muted-foreground">{ticket.created}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(ticket.status)}>
                          {ticket.status === "open"
                            ? "Abierto"
                            : ticket.status === "in-progress"
                              ? "En progreso"
                              : "Resuelto"}
                        </Badge>
                        <Button variant="outline" size="sm">
                          Ver Ticket
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-4 text-center">
                  <BarChart3 className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold">89%</div>
                  <div className="text-xs text-muted-foreground">Satisfacción Usuario</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">2.5h</div>
                  <div className="text-xs text-muted-foreground">Tiempo Promedio</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">67%</div>
                  <div className="text-xs text-muted-foreground">Tasa Completación</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">+15%</div>
                  <div className="text-xs text-muted-foreground">Crecimiento Mensual</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Métricas Detalladas</CardTitle>
                <CardDescription>Análisis profundo del rendimiento de la plataforma</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Engagement por Curso</h4>
                    <div className="space-y-3">
                      {courseStats.map((course) => (
                        <div key={course.id} className="flex items-center justify-between">
                          <span className="text-sm">{course.title}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-muted rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${(course.completions / course.enrollments) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground w-12">
                              {Math.round((course.completions / course.enrollments) * 100)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
