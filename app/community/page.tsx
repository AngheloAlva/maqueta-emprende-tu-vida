import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    MessageCircle,
    Users,
    TrendingUp,
    Clock,
    Heart,
    Reply,
    Search,
    Filter,
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function CommunityPage() {
    const forumTopics = [
        {
            id: 1,
            title: "¿Cómo validar una idea de negocio?",
            author: "María González",
            avatar: "/abstract-profile.png",
            category: "Validación",
            replies: 23,
            likes: 45,
            lastActivity: "2 horas",
            isHot: true,
        },
        {
            id: 2,
            title: "Experiencias con inversores ángeles",
            author: "Carlos Ruiz",
            avatar: "/abstract-profile.png",
            category: "Financiamiento",
            replies: 18,
            likes: 32,
            lastActivity: "4 horas",
            isHot: false,
        },
        {
            id: 3,
            title: "Marketing digital para startups con poco presupuesto",
            author: "Ana López",
            avatar: "/abstract-profile.png",
            category: "Marketing",
            replies: 41,
            likes: 67,
            lastActivity: "1 día",
            isHot: true,
        },
    ];

    const mentors = [
        {
            id: 1,
            name: "Dr. Roberto Martínez",
            expertise: "Estrategia Empresarial",
            experience: "15 años",
            rating: 4.9,
            sessions: 150,
            price: "$50/hora",
            avatar: "/abstract-profile.png",
            available: true,
        },
        {
            id: 2,
            name: "Sofía Hernández",
            expertise: "Marketing Digital",
            experience: "8 años",
            rating: 4.8,
            sessions: 89,
            price: "$40/hora",
            avatar: "/abstract-profile.png",
            available: false,
        },
        {
            id: 3,
            name: "Miguel Torres",
            expertise: "Finanzas y Contabilidad",
            experience: "12 años",
            rating: 4.9,
            sessions: 203,
            price: "$45/hora",
            avatar: "/abstract-profile.png",
            available: true,
        },
    ];

    const networkingEvents = [
        {
            id: 1,
            title: "Networking Virtual: Emprendedores Tech",
            date: "15 Enero 2025",
            time: "19:00 - 21:00",
            attendees: 45,
            type: "Virtual",
            category: "Tecnología",
        },
        {
            id: 2,
            title: "Pitch Night: Presenta tu Startup",
            date: "22 Enero 2025",
            time: "18:30 - 20:30",
            attendees: 32,
            type: "Presencial",
            category: "Pitch",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            {/* Header */}

            <div className="border-b bg-card">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-foreground">
                                Comunidad
                            </h1>
                            <p className="text-muted-foreground mt-2">
                                Conecta, aprende y crece junto a otros
                                emprendedores
                            </p>
                        </div>
                        <Button className="bg-primary hover:bg-primary/90">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Nuevo Post
                        </Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <Tabs defaultValue="forum" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="forum">
                            Foro de Discusión
                        </TabsTrigger>
                        <TabsTrigger value="mentorship">Mentorías</TabsTrigger>
                        <TabsTrigger value="networking">Networking</TabsTrigger>
                    </TabsList>

                    {/* Forum Tab */}
                    <TabsContent value="forum" className="space-y-6">
                        {/* Search and Filters */}
                        <div className="flex gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Buscar en el foro..."
                                    className="pl-10"
                                />
                            </div>
                            <Button variant="outline">
                                <Filter className="w-4 h-4 mr-2" />
                                Filtros
                            </Button>
                        </div>

                        {/* Forum Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <MessageCircle className="h-5 w-5 text-primary" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Posts Totales
                                            </p>
                                            <p className="text-2xl font-bold">
                                                1,247
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <Users className="h-5 w-5 text-secondary" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Miembros Activos
                                            </p>
                                            <p className="text-2xl font-bold">
                                                892
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <TrendingUp className="h-5 w-5 text-green-500" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Posts Hoy
                                            </p>
                                            <p className="text-2xl font-bold">
                                                23
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <Clock className="h-5 w-5 text-orange-500" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">
                                                Respuestas Hoy
                                            </p>
                                            <p className="text-2xl font-bold">
                                                67
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Forum Topics */}
                        <div className="space-y-4">
                            {forumTopics.map((topic) => (
                                <Card
                                    key={topic.id}
                                    className="hover:shadow-md transition-shadow"
                                >
                                    <CardContent className="p-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    {topic.isHot && (
                                                        <Badge
                                                            variant="destructive"
                                                            className="text-xs"
                                                        >
                                                            🔥 Hot
                                                        </Badge>
                                                    )}
                                                    <Badge variant="secondary">
                                                        {topic.category}
                                                    </Badge>
                                                </div>
                                                <Link
                                                    href={`/community/topic/${topic.id}`}
                                                >
                                                    <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                                                        {topic.title}
                                                    </h3>
                                                </Link>
                                                <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-2">
                                                        <Avatar className="w-6 h-6">
                                                            <AvatarImage
                                                                src={
                                                                    topic.avatar ||
                                                                    "/placeholder.svg"
                                                                }
                                                            />
                                                            <AvatarFallback>
                                                                {
                                                                    topic
                                                                        .author[0]
                                                                }
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <span>
                                                            {topic.author}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Reply className="w-4 h-4" />
                                                        <span>
                                                            {topic.replies}{" "}
                                                            respuestas
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Heart className="w-4 h-4" />
                                                        <span>
                                                            {topic.likes} likes
                                                        </span>
                                                    </div>
                                                    <span>
                                                        Hace{" "}
                                                        {topic.lastActivity}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    {/* Mentorship Tab */}
                    <TabsContent value="mentorship" className="space-y-6">
                        <div className="text-center py-6">
                            <h2 className="text-2xl font-bold mb-2">
                                Encuentra tu Mentor Ideal
                            </h2>
                            <p className="text-muted-foreground">
                                Conecta con expertos que te ayudarán a acelerar
                                tu crecimiento empresarial
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {mentors.map((mentor) => (
                                <Card
                                    key={mentor.id}
                                    className="hover:shadow-lg transition-shadow"
                                >
                                    <CardHeader className="text-center">
                                        <Avatar className="w-20 h-20 mx-auto mb-4">
                                            <AvatarImage
                                                src={
                                                    mentor.avatar ||
                                                    "/placeholder.svg"
                                                }
                                            />
                                            <AvatarFallback>
                                                {mentor.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <CardTitle className="text-lg">
                                            {mentor.name}
                                        </CardTitle>
                                        <CardDescription>
                                            {mentor.expertise}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                Experiencia:
                                            </span>
                                            <span className="font-medium">
                                                {mentor.experience}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                Rating:
                                            </span>
                                            <span className="font-medium">
                                                ⭐ {mentor.rating}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                Sesiones:
                                            </span>
                                            <span className="font-medium">
                                                {mentor.sessions}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                Precio:
                                            </span>
                                            <span className="font-medium text-primary">
                                                {mentor.price}
                                            </span>
                                        </div>
                                        <Button
                                            className="w-full"
                                            disabled={!mentor.available}
                                            variant={
                                                mentor.available
                                                    ? "default"
                                                    : "secondary"
                                            }
                                        >
                                            {mentor.available
                                                ? "Agendar Sesión"
                                                : "No Disponible"}
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    {/* Networking Tab */}
                    <TabsContent value="networking" className="space-y-6">
                        <div className="text-center py-6">
                            <h2 className="text-2xl font-bold mb-2">
                                Eventos de Networking
                            </h2>
                            <p className="text-muted-foreground">
                                Participa en eventos exclusivos para
                                emprendedores y expande tu red de contactos
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {networkingEvents.map((event) => (
                                <Card
                                    key={event.id}
                                    className="hover:shadow-lg transition-shadow"
                                >
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <CardTitle className="text-lg">
                                                    {event.title}
                                                </CardTitle>
                                                <CardDescription className="mt-2">
                                                    {event.date} • {event.time}
                                                </CardDescription>
                                            </div>
                                            <Badge
                                                variant={
                                                    event.type === "Virtual"
                                                        ? "secondary"
                                                        : "default"
                                                }
                                            >
                                                {event.type}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                Categoría:
                                            </span>
                                            <span className="font-medium">
                                                {event.category}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                Asistentes:
                                            </span>
                                            <span className="font-medium">
                                                {event.attendees} registrados
                                            </span>
                                        </div>
                                        <Button className="w-full">
                                            Registrarse Gratis
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
                            <CardContent className="p-6 text-center">
                                <h3 className="text-xl font-bold mb-2">
                                    ¿Quieres organizar un evento?
                                </h3>
                                <p className="text-muted-foreground mb-4">
                                    Crea tu propio evento de networking y
                                    conecta con la comunidad
                                </p>
                                <Button variant="outline">Crear Evento</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
