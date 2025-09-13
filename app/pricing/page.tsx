"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { ArrowLeft, Check, Star, Users, BookOpen, Award, Zap, Crown, Shield } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: "Básico",
      description: "Perfecto para emprendedores que están comenzando",
      monthlyPrice: 29,
      yearlyPrice: 290,
      icon: BookOpen,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      popular: false,
      features: [
        "Acceso a 5 cursos básicos",
        "Recursos descargables limitados",
        "Comunidad básica",
        "Soporte por email",
        "Certificados de completación",
        "Progreso personal",
      ],
      limitations: ["Sin acceso a cursos premium", "Sin mentoría personalizada", "Sin eventos exclusivos"],
    },
    {
      name: "Pro",
      description: "La opción más popular para emprendedores serios",
      monthlyPrice: 79,
      yearlyPrice: 790,
      icon: Star,
      color: "text-primary",
      bgColor: "bg-primary/10",
      popular: true,
      features: [
        "Acceso completo a todos los cursos",
        "Biblioteca completa de recursos",
        "Comunidad premium con networking",
        "2 sesiones de mentoría al mes",
        "Eventos exclusivos y webinars",
        "Certificados verificados",
        "Analytics de progreso avanzado",
        "Soporte prioritario",
      ],
      limitations: [],
    },
    {
      name: "Enterprise",
      description: "Para organizaciones y equipos grandes",
      monthlyPrice: 199,
      yearlyPrice: 1990,
      icon: Crown,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      popular: false,
      features: [
        "Todo lo incluido en Pro",
        "Mentoría ilimitada",
        "Cursos personalizados",
        "Dashboard de administración",
        "Múltiples usuarios (hasta 50)",
        "Integración con sistemas empresariales",
        "Reportes y analytics empresariales",
        "Soporte dedicado 24/7",
        "Onboarding personalizado",
      ],
      limitations: [],
    },
  ]

  const testimonials = [
    {
      name: "María González",
      role: "Fundadora de TechStart",
      content:
        "Gracias a Emprende tu Vida pude validar mi idea de negocio y conseguir mi primera ronda de inversión. Los cursos son increíblemente prácticos.",
      rating: 5,
      avatar: "/abstract-profile.png",
    },
    {
      name: "Carlos Ruiz",
      role: "CEO de InnovateLab",
      content:
        "La comunidad y las sesiones de mentoría han sido fundamentales para el crecimiento de mi startup. Recomiendo totalmente la plataforma.",
      rating: 5,
      avatar: "/abstract-profile.png",
    },
  ]

  const faqs = [
    {
      question: "¿Puedo cambiar de plan en cualquier momento?",
      answer:
        "Sí, puedes actualizar o degradar tu plan en cualquier momento. Los cambios se reflejarán en tu próximo ciclo de facturación.",
    },
    {
      question: "¿Hay garantía de devolución?",
      answer:
        "Ofrecemos una garantía de devolución de 30 días sin preguntas. Si no estás satisfecho, te devolvemos tu dinero.",
    },
    {
      question: "¿Los certificados tienen validez oficial?",
      answer:
        "Nuestros certificados están respaldados por instituciones reconocidas y son válidos para desarrollo profesional.",
    },
    {
      question: "¿Puedo pausar mi suscripción?",
      answer: "Sí, puedes pausar tu suscripción por hasta 3 meses sin perder tu progreso o contenido descargado.",
    },
  ]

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
                <span className="text-xl font-bold text-foreground">Planes y Precios</span>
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

      {/* Hero Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Elige el plan perfecto para tu crecimiento</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Accede a todo el contenido, herramientas y comunidad que necesitas para hacer realidad tus ideas
            emprendedoras
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm ${!isYearly ? "font-semibold" : "text-muted-foreground"}`}>Mensual</span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={`text-sm ${isYearly ? "font-semibold" : "text-muted-foreground"}`}>Anual</span>
            <Badge className="bg-green-100 text-green-700 ml-2">Ahorra 20%</Badge>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => {
              const IconComponent = plan.icon
              const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice
              const originalPrice = isYearly ? plan.monthlyPrice * 12 : null

              return (
                <Card
                  key={index}
                  className={`relative overflow-hidden ${plan.popular ? "border-primary shadow-lg scale-105" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-2 text-sm font-semibold">
                      Más Popular
                    </div>
                  )}

                  <CardHeader className={plan.popular ? "pt-12" : ""}>
                    <div className={`w-12 h-12 ${plan.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                      <IconComponent className={`w-6 h-6 ${plan.color}`} />
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>

                    <div className="pt-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold">${price}</span>
                        <span className="text-muted-foreground">/{isYearly ? "año" : "mes"}</span>
                      </div>
                      {isYearly && originalPrice && (
                        <p className="text-sm text-muted-foreground">
                          <span className="line-through">${originalPrice}/año</span>
                          <span className="text-green-600 ml-2">Ahorras ${originalPrice - price}</span>
                        </p>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <Button
                      className={`w-full ${plan.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                      variant={plan.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link
                        href={`/checkout?plan=${plan.name.toLowerCase()}&billing=${isYearly ? "yearly" : "monthly"}`}
                      >
                        Comenzar ahora
                      </Link>
                    </Button>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Incluye:</h4>
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {plan.limitations.length > 0 && (
                      <div className="space-y-3 pt-4 border-t">
                        <h4 className="font-semibold text-sm text-muted-foreground">No incluye:</h4>
                        {plan.limitations.map((limitation, limitIndex) => (
                          <div key={limitIndex} className="flex items-start gap-3">
                            <div className="w-4 h-4 border border-muted-foreground rounded-full mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{limitation}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Lo que dicen nuestros emprendedores</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">Preguntas Frecuentes</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div className="space-y-4">
              <Shield className="w-12 h-12 text-green-500 mx-auto" />
              <h3 className="font-semibold">Pago Seguro</h3>
              <p className="text-sm text-muted-foreground">
                Procesamiento seguro con encriptación SSL y protección de datos
              </p>
            </div>
            <div className="space-y-4">
              <Users className="w-12 h-12 text-blue-500 mx-auto" />
              <h3 className="font-semibold">+2,800 Emprendedores</h3>
              <p className="text-sm text-muted-foreground">Únete a nuestra comunidad de emprendedores exitosos</p>
            </div>
            <div className="space-y-4">
              <Award className="w-12 h-12 text-purple-500 mx-auto" />
              <h3 className="font-semibold">Garantía 30 días</h3>
              <p className="text-sm text-muted-foreground">
                Si no estás satisfecho, te devolvemos tu dinero sin preguntas
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
