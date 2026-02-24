import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "James Banda",
    role: "Maize Exporter, Lilongwe",
    initials: "JB",
    rating: 5,
    text: "Malawi Produce transformed how I source maize for export. The verified sellers and transparent pricing saved me countless hours of negotiation.",
  },
  {
    name: "Grace Phiri",
    role: "Groundnut Farmer, Mzuzu",
    initials: "GP",
    rating: 5,
    text: "As a smallholder farmer, I now reach buyers across the country and beyond. My income has grown 40% since joining the platform.",
  },
  {
    name: "David Chirwa",
    role: "Agribusiness Owner, Blantyre",
    initials: "DC",
    rating: 5,
    text: "The offer system is brilliant. I can negotiate bulk deals directly with farmers and the payment system gives both parties confidence.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Trusted by Traders Across Malawi
          </h2>
          <p className="mt-3 text-muted-foreground text-lg">
            Hear from the farmers and businesses growing with our platform.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-border/60">
              <CardContent className="pt-6">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed mb-6">
                  {`"${t.text}"`}
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 bg-primary text-primary-foreground">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
