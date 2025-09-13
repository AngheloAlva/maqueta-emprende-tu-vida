"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Zap } from "lucide-react";

interface NavbarProps {
    showAuthButtons?: boolean;
}

export function Navbar({ showAuthButtons = false }: NavbarProps) {
    const pathname = usePathname();

    const navItems = [
        { href: "/", label: "Inicio" },
        { href: "/dashboard", label: "Dashboard" },
        { href: "/courses", label: "Cursos" },
        { href: "/community", label: "Comunidad" },
        { href: "/", label: "Mentoría" },
        { href: "/resources", label: "Recursos" },
    ];

    return (
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
                <nav className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Zap className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <span className="text-xl font-bold text-foreground">
                            Emprende tu Vida
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`transition-colors ${
                                    pathname === item.href
                                        ? "text-foreground hover:text-primary"
                                        : "text-muted-foreground hover:text-primary"
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center space-x-2">
                        <ThemeToggle />
                        {showAuthButtons ? (
                            <>
                                <Button variant="outline" asChild>
                                    <Link href="/login">Iniciar Sesión</Link>
                                </Button>
                                <Button asChild>
                                    <Link href="/register">Registrarse</Link>
                                </Button>
                            </>
                        ) : (
                            <Avatar>
                                <AvatarImage
                                    src="/placeholder.svg"
                                    alt="Usuario"
                                />
                                <AvatarFallback>MG</AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
}
