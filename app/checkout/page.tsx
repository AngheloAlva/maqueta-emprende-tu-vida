"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { ArrowLeft, CreditCard, Shield, Check, Lock } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export default function CheckoutPage() {
  const searchParams = useSearchParams()
  const [selectedPlan, setSelectedPlan] = useState("")
  const [billingCycle, setBillingCycle] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const plan = searchParams.get("plan") || "pro"
    const billing = searchParams.get("billing") || "monthly"
    setSelectedPlan(plan)
    setBillingCycle(billing)
  }, [searchParams])

  const planDetails = {
    básico: {
      name: "Plan Básico",
      monthlyPrice: 29,
      yearlyPrice: 290,
      features: [
        "Acceso a 5 cursos básicos",
        "Recursos descargables limitados",
        "Comunidad básica",
        "Soporte por email",
      ],
    },
    pro: {
      name: "Plan Pro",
      monthlyPrice: 79,
      yearlyPrice: 790,
      features: [
        "Acceso completo a todos los cursos",
        "Biblioteca completa de recursos",
        "Comunidad premium",
        "2 sesiones de mentoría al mes",
        "Eventos exclusivos",
      ],
    },
    enterprise: {
      name: "Plan Enterprise",
      monthlyPrice: 199,
      yearlyPrice: 1990,
      features: [
        "Todo lo incluido en Pro",
        "Mentoría ilimitada",
        "Cursos personalizados",
        "Dashboard de administración",
        "Soporte dedicado 24/7",
      ],
    },
  }

  const currentPlan = planDetails[selectedPlan as keyof typeof planDetails] || planDetails.pro
  const price = billingCycle === "yearly" ? currentPlan.yearlyPrice : currentPlan.monthlyPrice
  const originalYearlyPrice = currentPlan.monthlyPrice * 12
  const savings = billingCycle === "yearly" ? originalYearlyPrice - currentPlan.yearlyPrice : 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      // Redirect to success page or dashboard
      window.location.href = "/dashboard?welcome=true"
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/pricing">
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Checkout</span>
              </div>
            </div>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Resumen del Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{currentPlan.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Facturación {billingCycle === "yearly" ? "anual" : "mensual"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${price}</p>
                      {billingCycle === "yearly" && <p className="text-sm text-green-600">Ahorras ${savings}</p>}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Incluye:</h4>
                    {currentPlan.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between font-semibold">
                    <span>Total</span>
                    <span>${price}</span>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="w-4 h-4 text-green-500" />
                      <span>Garantía de devolución de 30 días</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trust Indicators */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Lock className="w-4 h-4" />
                      <span>Pago seguro</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      <span>SSL encriptado</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Form */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Información de Pago</CardTitle>
                  <CardDescription>Completa tus datos para finalizar la suscripción</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Información Personal</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">Nombre</Label>
                          <Input id="firstName" placeholder="Tu nombre" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Apellido</Label>
                          <Input id="lastName" placeholder="Tu apellido" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="tu@email.com" required />
                      </div>
                    </div>

                    <Separator />

                    {/* Payment Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Información de Tarjeta</h3>
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">Vencimiento</Label>
                          <Input id="expiry" placeholder="MM/AA" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvc">CVC</Label>
                          <Input id="cvc" placeholder="123" required />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Billing Address */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Dirección de Facturación</h3>
                      <div className="space-y-2">
                        <Label htmlFor="address">Dirección</Label>
                        <Input id="address" placeholder="Calle y número" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">Ciudad</Label>
                          <Input id="city" placeholder="Tu ciudad" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="postalCode">Código Postal</Label>
                          <Input id="postalCode" placeholder="12345" required />
                        </div>
                      </div>
                    </div>

                    <Button type="submit" className="w-full" disabled={isProcessing}>
                      {isProcessing ? "Procesando pago..." : `Completar pago - $${price}`}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Al completar el pago, aceptas nuestros términos de servicio y política de privacidad. Tu
                      suscripción se renovará automáticamente.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
