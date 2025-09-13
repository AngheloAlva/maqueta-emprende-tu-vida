import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    ArrowRight,
    Lightbulb,
    Target,
    Users,
    Zap,
    Trophy,
    Star,
    BookOpen,
    Award,
    MessageCircle,
    TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Unified Navbar */}
            <Navbar showAuthButtons={true} />

            {/* Hero Section */}
            <section className="py-20 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
                <div className="container mx-auto text-center max-w-4xl relative">
                    <Badge variant="secondary" className="mb-6">
                        🚀 Plataforma Educativa Emprendedora
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
                        Desarrolla tu{" "}
                        <span className="text-primary">
                            actitud emprendedora
                        </span>{" "}
                        para la vida
                    </h1>
                    <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
                        Descubre tu potencial emprendedor a través de cursos
                        interactivos, comunidad activa, mentoría personalizada y
                        herramientas prácticas diseñadas para estudiantes,
                        profesionales y empresas.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Button size="lg" asChild className="text-lg px-8">
                            <Link href="/courses">
                                Comienza tu camino
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 bg-transparent"
                        >
                            Ver demo gratuito
                        </Button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">
                                10K+
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Estudiantes activos
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">
                                50+
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Cursos disponibles
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">
                                200+
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Mentores expertos
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-primary">
                                95%
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Satisfacción
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Overview */}
            <section className="py-16 px-4 bg-muted/30">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">
                            Todo lo que necesitas para emprender
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Una plataforma integral que combina educación,
                            comunidad, mentoría y recursos para tu crecimiento
                            emprendedor.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            <CardContent className="pt-6">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <BookOpen className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Cursos Interactivos
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    Módulos gamificados con ejercicios prácticos
                                    y evaluaciones personalizadas.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            <CardContent className="pt-6">
                                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <Users className="w-6 h-6 text-secondary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Comunidad Activa
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    Conecta con emprendedores, comparte
                                    experiencias y colabora en proyectos.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            <CardContent className="pt-6">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <MessageCircle className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Mentoría 1:1
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    Sesiones personalizadas con mentores
                                    expertos en tu área de interés.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            <CardContent className="pt-6">
                                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <TrendingUp className="w-6 h-6 text-secondary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Seguimiento
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    Dashboard personalizado para monitorear tu
                                    progreso y logros.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-16 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">
                            ¿Por qué elegir nuestra plataforma?
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Una experiencia de aprendizaje completa que combina
                            teoría, práctica y gamificación para maximizar tu
                            desarrollo emprendedor.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="p-6">
                            <CardContent className="pt-6">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <Target className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Aprendizaje Personalizado
                                </h3>
                                <p className="text-muted-foreground">
                                    Módulos adaptativos que se ajustan a tu
                                    ritmo y estilo de aprendizaje para maximizar
                                    tu progreso.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="p-6">
                            <CardContent className="pt-6">
                                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                                    <Trophy className="w-6 h-6 text-secondary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Gamificación
                                </h3>
                                <p className="text-muted-foreground">
                                    Insignias, logros y recompensas que
                                    mantienen tu motivación alta durante todo el
                                    proceso de aprendizaje.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="p-6">
                            <CardContent className="pt-6">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <Award className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">
                                    Certificaciones
                                </h3>
                                <p className="text-muted-foreground">
                                    Obtén certificados reconocidos que validen
                                    tus habilidades emprendedoras ante
                                    empleadores.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="py-16 px-4 bg-muted/30">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">
                            Habilidades que desarrollarás
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Nuestros cursos están diseñados para fortalecer las
                            competencias clave del emprendimiento moderno.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                        {[
                            {
                                icon: Lightbulb,
                                name: "Creatividad e Innovación",
                                color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
                            },
                            {
                                icon: Zap,
                                name: "Resiliencia",
                                color: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
                            },
                            {
                                icon: Users,
                                name: "Liderazgo",
                                color: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
                            },
                            {
                                icon: Target,
                                name: "Pensamiento Crítico",
                                color: "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400",
                            },
                            {
                                icon: TrendingUp,
                                name: "Adaptabilidad",
                                color: "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400",
                            },
                        ].map((skill, index) => (
                            <Card
                                key={index}
                                className="text-center p-6 hover:shadow-lg transition-shadow"
                            >
                                <CardContent className="pt-6">
                                    <div
                                        className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${skill.color}`}
                                    >
                                        <skill.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="font-semibold text-sm">
                                        {skill.name}
                                    </h3>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">
                            Lo que dicen nuestros usuarios
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                quote: "Esta plataforma transformó mi manera de ver los desafíos. Ahora tengo las herramientas para convertir ideas en realidad.",
                                author: "María González",
                                role: "Estudiante de Administración",
                            },
                            {
                                quote: "Los módulos de liderazgo me ayudaron a desarrollar confianza para liderar proyectos en mi empresa.",
                                author: "Carlos Rodríguez",
                                role: "Gerente de Proyectos",
                            },
                            {
                                quote: "La gamificación hace que el aprendizaje sea adictivo. He completado todos los módulos en tiempo récord.",
                                author: "Ana Martínez",
                                role: "Emprendedora",
                            },
                        ].map((testimonial, index) => (
                            <Card key={index} className="p-6">
                                <CardContent className="pt-6">
                                    <div className="flex mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-4 h-4 fill-yellow-400 text-yellow-400"
                                            />
                                        ))}
                                    </div>
                                    <blockquote className="text-muted-foreground mb-4 italic">
                                        "{testimonial.quote}"
                                    </blockquote>
                                    <div>
                                        <div className="font-semibold">
                                            {testimonial.author}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {testimonial.role}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        ¿Listo para emprender tu transformación?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                        Únete a miles de personas que ya están desarrollando su
                        potencial emprendedor con nuestra plataforma.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" asChild className="text-lg px-8">
                            <Link href="/register">
                                Comenzar ahora gratis
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            asChild
                            className="text-lg px-8 bg-transparent"
                        >
                            <Link href="/contact">Hablar con un asesor</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t bg-muted/30 py-12 px-4">
                <div className="container mx-auto">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                    <Zap className="w-5 h-5 text-primary-foreground" />
                                </div>
                                <span className="text-xl font-bold">
                                    Emprende tu Vida
                                </span>
                            </div>
                            <p className="text-muted-foreground">
                                Desarrollando el futuro emprendedor, una persona
                                a la vez.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Plataforma</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>
                                    <Link
                                        href="/courses"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Cursos
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/community"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Comunidad
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Mentoría
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/resources"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Recursos
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Soporte</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>
                                    <Link
                                        href="/"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Centro de Ayuda
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Contacto
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/"
                                        className="hover:text-primary transition-colors"
                                    >
                                        FAQ
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>
                                    <Link
                                        href="/"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Privacidad
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/"
                                        className="hover:text-primary transition-colors"
                                    >
                                        Términos
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
                        <p>
                            &copy; 2025 Emprende tu Vida. Todos los derechos
                            reservados.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
