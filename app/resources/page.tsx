"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
    Search,
    Filter,
    Download,
    FileText,
    Headphones,
    BookOpen,
    Video,
    PenTool,
    Zap,
    Clock,
    Eye,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

const resources = [
    {
        id: 1,
        title: "Guía Completa del Emprendedor Moderno",
        description:
            "Manual exhaustivo con estrategias, herramientas y casos de estudio para emprendedores del siglo XXI.",
        type: "pdf",
        category: "Guías",
        duration: "45 min lectura",
        size: "3.2 MB",
        downloads: 1247,
        rating: 4.8,
        thumbnail: "/business-guide-book-cover.png",
        tags: ["Estrategia", "Fundamentos", "Casos de Estudio"],
        isDownloaded: true,
        readProgress: 75,
        lastAccessed: "Hace 2 días",
    },
    {
        id: 2,
        title: "Masterclass: Liderazgo Transformacional",
        description:
            "Video masterclass con expertos internacionales sobre técnicas avanzadas de liderazgo emprendedor.",
        type: "video",
        category: "Videos",
        duration: "2h 15min",
        size: "850 MB",
        downloads: 892,
        rating: 4.9,
        thumbnail: "/leadership-masterclass-video-thumbnail.jpg",
        tags: ["Liderazgo", "Masterclass", "Expertos"],
        isDownloaded: false,
        watchProgress: 0,
        lastAccessed: null,
    },
    {
        id: 3,
        title: "Podcast: Historias de Éxito Emprendedor",
        description:
            "Serie de entrevistas con emprendedores exitosos que comparten sus experiencias y aprendizajes.",
        type: "audio",
        category: "Podcasts",
        duration: "8 episodios",
        size: "120 MB",
        downloads: 2156,
        rating: 4.7,
        thumbnail: "/podcast-microphone-success-stories.jpg",
        tags: ["Inspiración", "Casos Reales", "Entrevistas"],
        isDownloaded: true,
        readProgress: 50,
        lastAccessed: "Hace 1 semana",
    },
    {
        id: 4,
        title: "Plantilla de Plan de Negocios Canvas",
        description:
            "Plantilla interactiva para desarrollar tu modelo de negocio usando la metodología Canvas.",
        type: "template",
        category: "Plantillas",
        duration: "30 min uso",
        size: "2.1 MB",
        downloads: 3421,
        rating: 4.6,
        thumbnail: "/business-canvas-template-design.jpg",
        tags: ["Plantilla", "Plan de Negocios", "Canvas"],
        isDownloaded: true,
        readProgress: 100,
        lastAccessed: "Hace 1 día",
    },
    {
        id: 5,
        title: "Webinar: Innovación y Creatividad Empresarial",
        description:
            "Sesión en vivo sobre técnicas de innovación y desarrollo de la creatividad en el ámbito empresarial.",
        type: "video",
        category: "Webinars",
        duration: "1h 30min",
        size: "420 MB",
        downloads: 756,
        rating: 4.5,
        thumbnail: "/innovation-creativity-webinar-presentation.jpg",
        tags: ["Innovación", "Creatividad", "Webinar"],
        isDownloaded: false,
        watchProgress: 0,
        lastAccessed: null,
    },
    {
        id: 6,
        title: "Relatos Inspiradores: Superando el Fracaso",
        description:
            "Colección de historias reales de emprendedores que transformaron sus fracasos en oportunidades.",
        type: "story",
        category: "Relatos",
        duration: "25 min lectura",
        size: "1.8 MB",
        downloads: 1834,
        rating: 4.9,
        thumbnail: "/inspiring-stories-overcoming-failure-book.jpg",
        tags: ["Inspiración", "Resiliencia", "Motivación"],
        isDownloaded: true,
        readProgress: 90,
        lastAccessed: "Hace 3 días",
    },
];

const categories = [
    "Todos",
    "Guías",
    "Videos",
    "Podcasts",
    "Plantillas",
    "Webinars",
    "Relatos",
];
const resourceTypes = ["Todos", "pdf", "video", "audio", "template", "story"];

export default function ResourcesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Todos");
    const [selectedType, setSelectedType] = useState("Todos");

    const filteredResources = resources.filter((resource) => {
        const matchesSearch =
            resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resource.description
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            resource.tags.some((tag) =>
                tag.toLowerCase().includes(searchTerm.toLowerCase())
            );
        const matchesCategory =
            selectedCategory === "Todos" ||
            resource.category === selectedCategory;
        const matchesType =
            selectedType === "Todos" || resource.type === selectedType;

        return matchesSearch && matchesCategory && matchesType;
    });

    const getResourceIcon = (type: string) => {
        switch (type) {
            case "pdf":
                return FileText;
            case "video":
                return Video;
            case "audio":
                return Headphones;
            case "template":
                return PenTool;
            case "story":
                return BookOpen;
            default:
                return FileText;
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case "pdf":
                return "bg-red-100 text-red-700";
            case "video":
                return "bg-blue-100 text-blue-700";
            case "audio":
                return "bg-green-100 text-green-700";
            case "template":
                return "bg-purple-100 text-purple-700";
            case "story":
                return "bg-orange-100 text-orange-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="py-12 px-4 bg-muted/30">
                <div className="container mx-auto text-center">
                    <h1 className="text-3xl font-bold mb-4">
                        Biblioteca de Recursos Emprendedores
                    </h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                        Accede a una colección curada de materiales educativos:
                        guías, videos, podcasts, plantillas y relatos
                        inspiradores para potenciar tu desarrollo emprendedor.
                    </p>

                    {/* Search and Filters */}
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                <Input
                                    placeholder="Buscar recursos, temas, o palabras clave..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    className="pl-10"
                                />
                            </div>
                            <Button
                                variant="outline"
                                className="md:w-auto bg-transparent"
                            >
                                <Filter className="w-4 h-4 mr-2" />
                                Filtros Avanzados
                            </Button>
                        </div>

                        {/* Category Tabs */}
                        <Tabs
                            value={selectedCategory}
                            onValueChange={setSelectedCategory}
                            className="w-full"
                        >
                            <TabsList className="grid grid-cols-3 md:grid-cols-7 w-full">
                                {categories.map((category) => (
                                    <TabsTrigger
                                        key={category}
                                        value={category}
                                        className="text-xs md:text-sm"
                                    >
                                        {category}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>
                    </div>
                </div>
            </section>

            {/* Resources Grid */}
            <section className="py-12 px-4">
                <div className="container mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">
                                {filteredResources.length} recursos encontrados
                            </h2>
                            <p className="text-muted-foreground">
                                {selectedCategory !== "Todos" &&
                                    `Categoría: ${selectedCategory} • `}
                                Ordenado por popularidad
                            </p>
                        </div>

                        {/* Type Filter */}
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-muted-foreground">
                                Tipo:
                            </span>
                            <select
                                value={selectedType}
                                onChange={(e) =>
                                    setSelectedType(e.target.value)
                                }
                                className="border rounded-md px-3 py-1 text-sm bg-background"
                            >
                                {resourceTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredResources.map((resource) => {
                            const IconComponent = getResourceIcon(
                                resource.type
                            );
                            return (
                                <Card
                                    key={resource.id}
                                    className="group pt-0 hover:shadow-lg transition-all duration-300 overflow-hidden"
                                >
                                    <div className="relative">
                                        <img
                                            src={
                                                resource.thumbnail ||
                                                "/placeholder.svg"
                                            }
                                            alt={resource.title}
                                            className="w-full h-48 object-cover"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <Badge
                                                className={getTypeColor(
                                                    resource.type
                                                )}
                                            >
                                                <IconComponent className="w-3 h-3 mr-1" />
                                                {resource.type.toUpperCase()}
                                            </Badge>
                                        </div>
                                        <div className="absolute top-4 right-4">
                                            <div className="flex items-center space-x-1 bg-black/70 text-white px-2 py-1 rounded text-xs">
                                                <Clock className="w-3 h-3" />
                                                <span>{resource.duration}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                                            {resource.title}
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                                            {resource.description}
                                        </p>

                                        <div className="flex flex-wrap gap-1">
                                            {resource.tags
                                                .slice(0, 3)
                                                .map((tag, index) => (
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
                                                <div className="flex items-center">
                                                    <Download className="w-4 h-4 mr-1" />
                                                    {resource.downloads.toLocaleString()}
                                                </div>
                                                <div className="flex items-center">
                                                    <Zap className="w-4 h-4 mr-1" />
                                                    {resource.rating}
                                                </div>
                                            </div>
                                            <span className="text-xs">
                                                {resource.size}
                                            </span>
                                        </div>

                                        <div className="flex gap-2">
                                            <Button
                                                className="flex-1"
                                                size="sm"
                                            >
                                                <Download className="w-4 h-4 mr-2" />
                                                {resource.isDownloaded
                                                    ? "Descargado"
                                                    : "Descargar"}
                                            </Button>
                                            <Button variant="outline" size="sm">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                        </div>

                                        {resource.isDownloaded &&
                                            ((resource.readProgress &&
                                                resource.readProgress > 0) ||
                                                (resource.watchProgress &&
                                                    resource.watchProgress >
                                                        0)) && (
                                                <div className="mt-3 space-y-2">
                                                    <div className="flex justify-between text-xs text-muted-foreground">
                                                        <span>Progreso</span>
                                                        <span>
                                                            {resource.readProgress ||
                                                                resource.watchProgress}
                                                            %
                                                        </span>
                                                    </div>
                                                    <Progress
                                                        value={
                                                            resource.readProgress ||
                                                            resource.watchProgress
                                                        }
                                                        className="h-1"
                                                    />
                                                    {resource.lastAccessed && (
                                                        <p className="text-xs text-muted-foreground">
                                                            Último acceso:{" "}
                                                            {
                                                                resource.lastAccessed
                                                            }
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    {filteredResources.length === 0 && (
                        <div className="text-center py-12">
                            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-xl font-semibold mb-2">
                                No se encontraron recursos
                            </h3>
                            <p className="text-muted-foreground">
                                Intenta ajustar tus filtros o términos de
                                búsqueda para encontrar el contenido que buscas.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Featured Collections */}
            <section className="py-12 px-4 bg-muted/30">
                <div className="container mx-auto">
                    <h2 className="text-2xl font-bold mb-8 text-center">
                        Colecciones Destacadas
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <Zap className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Inicio Rápido
                                </h3>
                                <p className="text-muted-foreground mb-4">
                                    Recursos esenciales para emprendedores que
                                    están comenzando su journey.
                                </p>
                                <Button variant="outline">Ver Colección</Button>
                            </CardContent>
                        </Card>

                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <BookOpen className="w-8 h-8 text-secondary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Casos de Éxito
                                </h3>
                                <p className="text-muted-foreground mb-4">
                                    Historias inspiradoras y lecciones
                                    aprendidas de emprendedores exitosos.
                                </p>
                                <Button variant="outline">Ver Colección</Button>
                            </CardContent>
                        </Card>

                        <Card className="text-center p-6">
                            <CardContent className="pt-6">
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <PenTool className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Herramientas Prácticas
                                </h3>
                                <p className="text-muted-foreground mb-4">
                                    Plantillas, frameworks y herramientas para
                                    aplicar inmediatamente.
                                </p>
                                <Button variant="outline">Ver Colección</Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
}
