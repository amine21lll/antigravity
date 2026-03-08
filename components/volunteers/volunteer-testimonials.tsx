import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Michael Smith",
    role: "World Cup 1994 Volunteer",
    location: "Los Angeles",
    quote:
      "An unforgettable experience! I met extraordinary people and lived unique moments. I recommend everyone to try the adventure.",
    avatar: "MS",
  },
  {
    name: "Sarah Johnson",
    role: "World Cup 2022 Volunteer",
    location: "New York",
    quote:
      "Volunteering opened professional doors for me. The experience gained and contacts made helped me in my career.",
    avatar: "SJ",
  },
  {
    name: "David Garcia",
    role: "World Cup 2022 Volunteer",
    location: "Miami",
    quote:
      "The atmosphere was incredible. Being part of the organizing team for such a prestigious event is a source of pride.",
    avatar: "DG",
  },
]

export function VolunteerTestimonials() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            TESTIMONIALS
          </h2>
          <p className="text-muted-foreground">What our former volunteers say</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative">
              <CardContent className="pt-8 pb-6">
                <Quote className="absolute top-4 left-4 h-8 w-8 text-primary/20" />
                <p className="text-muted-foreground leading-relaxed mb-6 relative z-10">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={`/.jpg?height=40&width=40&query=${testimonial.name}`} />
                    <AvatarFallback className="bg-primary text-primary-foreground">{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} - {testimonial.location}
                    </div>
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
