"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    BookOpen,
    Clock,
    Users,
    Star,
    Search,
    Filter,
    Play,
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function CoursesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedLevel, setSelectedLevel] = useState("all");

    const categories = [
        { value: "all", label: "Todas las categorías" },
        { value: "entrepreneurship", label: "Emprendimiento" },
        { value: "leadership", label: "Liderazgo" },
        { value: "innovation", label: "Innovación" },
        { value: "finance", label: "Finanzas" },
        { value: "marketing", label: "Marketing" },
        { value: "personal-development", label: "Desarrollo Personal" },
    ];

    const levels = [
        { value: "all", label: "Todos los niveles" },
        { value: "beginner", label: "Principiante" },
        { value: "intermediate", label: "Intermedio" },
        { value: "advanced", label: "Avanzado" },
    ];

    const courses = [
        {
            id: 1,
            title: "Fundamentos del Emprendimiento",
            description:
                "Aprende los conceptos básicos para iniciar tu propio negocio desde cero.",
            instructor: "Dr. Carlos Mendoza",
            instructorAvatar: "/placeholder.svg?height=40&width=40",
            category: "entrepreneurship",
            level: "beginner",
            duration: "8 semanas",
            lessons: 24,
            students: 1250,
            rating: 4.8,
            price: "Gratis",
            progress: 85,
            enrolled: true,
            image: "/entrepreneurship-course.png",
            tags: ["Emprendimiento", "Negocios", "Startup"],
        },
        {
            id: 2,
            title: "Liderazgo Efectivo",
            description:
                "Desarrolla habilidades de liderazgo para inspirar y motivar equipos de trabajo.",
            instructor: "Lic. Ana Rodríguez",
            instructorAvatar: "/placeholder.svg?height=40&width=40",
            category: "leadership",
            level: "intermediate",
            duration: "6 semanas",
            lessons: 18,
            students: 890,
            rating: 4.9,
            price: "$49",
            progress: 60,
            enrolled: true,
            image: "/leadership-course.png",
            tags: ["Liderazgo", "Gestión", "Equipos"],
        },
        {
            id: 3,
            title: "Innovación y Creatividad",
            description:
                "Técnicas y metodologías para fomentar la innovación en tu organización.",
            instructor: "Mg. Roberto Silva",
            instructorAvatar: "/placeholder.svg?height=40&width=40",
            category: "innovation",
            level: "intermediate",
            duration: "5 semanas",
            lessons: 15,
            students: 650,
            rating: 4.7,
            price: "$39",
            progress: 30,
            enrolled: true,
            image: "/innovation-creativity-course.jpg",
            tags: ["Innovación", "Creatividad", "Design Thinking"],
        },
        {
            id: 4,
            title: "Finanzas para Emprendedores",
            description:
                "Gestión financiera esencial para el éxito de tu emprendimiento.",
            instructor: "CPA María López",
            instructorAvatar: "/placeholder.svg?height=40&width=40",
            category: "finance",
            level: "beginner",
            duration: "7 semanas",
            lessons: 21,
            students: 1100,
            rating: 4.6,
            price: "$59",
            progress: 0,
            enrolled: false,
            image: "/finance-entrepreneurship-course.jpg",
            tags: ["Finanzas", "Contabilidad", "Inversión"],
        },
        {
            id: 5,
            title: "Marketing Digital Avanzado",
            description:
                "Estrategias avanzadas de marketing digital para hacer crecer tu negocio.",
            instructor: "Esp. David García",
            instructorAvatar: "/placeholder.svg?height=40&width=40",
            category: "marketing",
            level: "advanced",
            duration: "10 semanas",
            lessons: 30,
            students: 750,
            rating: 4.8,
            price: "$79",
            progress: 0,
            enrolled: false,
            image: "/digital-marketing-course.png",
            tags: ["Marketing", "Digital", "Redes Sociales"],
        },
        {
            id: 6,
            title: "Desarrollo Personal y Profesional",
            description:
                "Fortalece tu mindset emprendedor y desarrolla habilidades blandas clave.",
            instructor: "Coach Laura Martín",
            instructorAvatar: "/placeholder.svg?height=40&width=40",
            category: "personal-development",
            level: "beginner",
            duration: "4 semanas",
            lessons: 12,
            students: 980,
            rating: 4.9,
            price: "Gratis",
            progress: 0,
            enrolled: false,
            image: "/personal-development-course.jpg",
            tags: ["Desarrollo Personal", "Mindset", "Soft Skills"],
        },
    ];

    const filteredCourses = courses.filter((course) => {
        const matchesSearch =
            course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory =
            selectedCategory === "all" || course.category === selectedCategory;
        const matchesLevel =
            selectedLevel === "all" || course.level === selectedLevel;

        return matchesSearch && matchesCategory && matchesLevel;
    });

    const enrolledCourses = courses.filter((course) => course.enrolled);
    const availableCourses = courses.filter((course) => !course.enrolled);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="container mx-auto px-4 py-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-foreground mb-2">
                        Catálogo de Cursos
                    </h1>
                    <p className="text-muted-foreground">
                        Descubre y aprende con nuestros cursos diseñados para
                        desarrollar tu potencial emprendedor
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="mb-8 space-y-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Buscar cursos, instructores o temas..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex gap-2">
                            <Select
                                value={selectedCategory}
                                onValueChange={setSelectedCategory}
                            >
                                <SelectTrigger className="w-48">
                                    <Filter className="w-4 h-4 mr-2" />
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem
                                            key={category.value}
                                            value={category.value}
                                        >
                                            {category.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select
                                value={selectedLevel}
                                onValueChange={setSelectedLevel}
                            >
                                <SelectTrigger className="w-40">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {levels.map((level) => (
                                        <SelectItem
                                            key={level.value}
                                            value={level.value}
                                        >
                                            {level.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                {/* My Courses Section */}
                {enrolledCourses.length > 0 && (
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold mb-6">Mis Cursos</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {enrolledCourses.map((course) => (
                                <Card
                                    key={course.id}
                                    className="overflow-hidden hover:shadow-lg transition-shadow"
                                >
                                    <div className="relative">
                                        <img
                                            src={
                                                course.image ||
                                                "/placeholder.svg"
                                            }
                                            alt={course.title}
                                            className="w-full h-48 object-cover"
                                        />
                                        <Badge className="absolute top-2 right-2 bg-primary">
                                            {course.progress}% Completado
                                        </Badge>
                                    </div>

                                    <CardHeader className="pb-2">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <CardTitle className="text-lg line-clamp-2">
                                                    {course.title}
                                                </CardTitle>
                                                <CardDescription className="line-clamp-2 mt-1">
                                                    {course.description}
                                                </CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex items-center space-x-2">
                                            <Avatar className="w-6 h-6">
                                                <AvatarImage
                                                    src={
                                                        course.instructorAvatar ||
                                                        "/placeholder.svg"
                                                    }
                                                    alt={course.instructor}
                                                />
                                                <AvatarFallback>
                                                    {course.instructor
                                                        .split(" ")
                                                        .map((n) => n[0])
                                                        .join("")}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span className="text-sm text-muted-foreground">
                                                {course.instructor}
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span>Progreso</span>
                                                <span>{course.progress}%</span>
                                            </div>
                                            <Progress value={course.progress} />
                                        </div>

                                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                                            <div className="flex items-center space-x-4">
                                                <div className="flex items-center space-x-1">
                                                    <BookOpen className="w-4 h-4" />
                                                    <span>
                                                        {course.lessons}{" "}
                                                        lecciones
                                                    </span>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <Clock className="w-4 h-4" />
                                                    <span>
                                                        {course.duration}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <Button asChild className="w-full">
                                            <Link
                                                href={`/courses/${course.id}`}
                                            >
                                                <Play className="w-4 h-4 mr-2" />
                                                Continuar
                                            </Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}

                {/* Available Courses Section */}
                <div>
                    <h2 className="text-2xl font-bold mb-6">
                        {enrolledCourses.length > 0
                            ? "Cursos Disponibles"
                            : "Todos los Cursos"}
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCourses
                            .filter((course) => !course.enrolled)
                            .map((course) => (
                                <Card
                                    key={course.id}
                                    className="overflow-hidden hover:shadow-lg transition-shadow"
                                >
                                    <div className="relative">
                                        <img
                                            src={
                                                course.image ||
                                                "/placeholder.svg"
                                            }
                                            alt={course.title}
                                            className="w-full h-48 object-cover"
                                        />
                                        <Badge
                                            variant={
                                                course.level === "beginner"
                                                    ? "secondary"
                                                    : course.level ===
                                                      "intermediate"
                                                    ? "default"
                                                    : "destructive"
                                            }
                                            className="absolute top-2 left-2"
                                        >
                                            {course.level === "beginner" &&
                                                "Principiante"}
                                            {course.level === "intermediate" &&
                                                "Intermedio"}
                                            {course.level === "advanced" &&
                                                "Avanzado"}
                                        </Badge>
                                        <Badge className="absolute top-2 right-2 bg-background text-foreground">
                                            {course.price}
                                        </Badge>
                                    </div>
                                    <CardHeader className="pb-2">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <CardTitle className="text-lg line-clamp-2">
                                                    {course.title}
                                                </CardTitle>
                                                <CardDescription className="line-clamp-2 mt-1">
                                                    {course.description}
                                                </CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex items-center space-x-2">
                                            <Avatar className="w-6 h-6">
                                                <AvatarImage
                                                    src={
                                                        course.instructorAvatar ||
                                                        "/placeholder.svg"
                                                    }
                                                    alt={course.instructor}
                                                />
                                                <AvatarFallback>
                                                    {course.instructor
                                                        .split(" ")
                                                        .map((n) => n[0])
                                                        .join("")}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span className="text-sm text-muted-foreground">
                                                {course.instructor}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-1">
                                            {course.tags.map((tag, index) => (
                                                <Badge
                                                    key={index}
                                                    variant="outline"
                                                    className="text-xs"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>

                                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                                            <div className="flex items-center space-x-4">
                                                <div className="flex items-center space-x-1">
                                                    <BookOpen className="w-4 h-4" />
                                                    <span>
                                                        {course.lessons}
                                                    </span>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <Clock className="w-4 h-4" />
                                                    <span>
                                                        {course.duration}
                                                    </span>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <Users className="w-4 h-4" />
                                                    <span>
                                                        {course.students}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                <span>{course.rating}</span>
                                            </div>
                                        </div>

                                        <Button
                                            asChild
                                            className="w-full"
                                            variant={
                                                course.price === "Gratis"
                                                    ? "default"
                                                    : "outline"
                                            }
                                        >
                                            <Link
                                                href={`/courses/${course.id}`}
                                            >
                                                {course.price === "Gratis"
                                                    ? "Inscribirse Gratis"
                                                    : `Inscribirse por ${course.price}`}
                                            </Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                    </div>

                    {filteredCourses.length === 0 && (
                        <div className="text-center py-12">
                            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">
                                No se encontraron cursos
                            </h3>
                            <p className="text-muted-foreground">
                                Intenta ajustar tus filtros o términos de
                                búsqueda
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
