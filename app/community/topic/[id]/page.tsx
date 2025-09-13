import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Heart, Reply, Share, MoreHorizontal, Clock } from "lucide-react"
import Link from "next/link"

export default function TopicDetailPage({ params }: { params: { id: string } }) {
  const topic = {
    id: params.id,
    title: "¿Cómo validar una idea de negocio?",
    content: `Hola comunidad! Tengo una idea para una app que conecta a dueños de mascotas con cuidadores locales. He estado investigando el mercado y creo que hay una oportunidad real, pero no estoy seguro de cómo validar correctamente la idea antes de invertir tiempo y dinero en el desarrollo.

¿Qué métodos han usado ustedes para validar sus ideas de negocio? ¿Cuáles fueron los indicadores más importantes que los convencieron de seguir adelante?

Cualquier consejo o experiencia que puedan compartir sería muy valioso. ¡Gracias!`,
    author: "María González",
    avatar: "/abstract-profile.png",
    category: "Validación",
    createdAt: "Hace 6 horas",
    likes: 45,
    replies: 23,
    isLiked: false,
  }

  const replies = [
    {
      id: 1,
      author: "Carlos Entrepreneur",
      avatar: "/abstract-profile.png",
      content:
        "Excelente pregunta María! Yo validé mi startup usando el método de 'problema-solución fit' primero. Hice más de 50 entrevistas con potenciales usuarios para entender realmente si el problema que creía que existía era real y significativo.",
      createdAt: "Hace 4 horas",
      likes: 12,
      isLiked: true,
    },
    {
      id: 2,
      author: "Ana Startup",
      avatar: "/abstract-profile.png",
      content:
        "Te recomiendo crear un MVP (Minimum Viable Product) muy básico. En mi caso, antes de desarrollar la app completa, creé una landing page explicando el servicio y medí cuántas personas se registraban para una lista de espera. Eso me dio una señal clara de demanda.",
      createdAt: "Hace 3 horas",
      likes: 8,
      isLiked: false,
    },
    {
      id: 3,
      author: "Roberto Mentor",
      avatar: "/abstract-profile.png",
      content:
        "Además de lo que mencionan Carlos y Ana, te sugiero hacer un análisis de competencia profundo. Mira qué están haciendo bien y mal las soluciones existentes. También puedes usar herramientas como Google Trends para ver si hay interés creciente en tu sector.",
      createdAt: "Hace 2 horas",
      likes: 15,
      isLiked: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/community">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <Badge variant="secondary" className="mb-2">
                {topic.category}
              </Badge>
              <h1 className="text-2xl font-bold text-foreground">{topic.title}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Original Post */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={topic.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{topic.author[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{topic.author}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{topic.createdAt}</span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose prose-sm max-w-none">
              {topic.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="text-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className={topic.isLiked ? "text-red-500" : ""}>
                  <Heart className={`w-4 h-4 mr-1 ${topic.isLiked ? "fill-current" : ""}`} />
                  {topic.likes}
                </Button>
                <Button variant="ghost" size="sm">
                  <Reply className="w-4 h-4 mr-1" />
                  {topic.replies}
                </Button>
              </div>
              <Button variant="ghost" size="sm">
                <Share className="w-4 h-4 mr-1" />
                Compartir
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Reply Form */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Agregar Respuesta</h3>
            <div className="space-y-4">
              <Textarea placeholder="Comparte tu experiencia o consejo..." className="min-h-[120px]" />
              <div className="flex justify-end">
                <Button>Publicar Respuesta</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Replies */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold">Respuestas ({replies.length})</h3>

          {replies.map((reply) => (
            <Card key={reply.id}>
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={reply.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{reply.author[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{reply.author}</h4>
                      <span className="text-sm text-muted-foreground">{reply.createdAt}</span>
                    </div>
                  </div>
                </div>

                <div className="ml-13">
                  <p className="text-foreground leading-relaxed mb-4">{reply.content}</p>

                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className={reply.isLiked ? "text-red-500" : ""}>
                      <Heart className={`w-4 h-4 mr-1 ${reply.isLiked ? "fill-current" : ""}`} />
                      {reply.likes}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Reply className="w-4 h-4 mr-1" />
                      Responder
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
