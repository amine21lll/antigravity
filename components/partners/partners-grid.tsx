"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Partner {
  id: string
  name: string
  description: string
  logo: string
  href?: string
}

const partners: Partner[] = [
  {
    id: "adidas",
    name: "Adidas",
    description: "Official Sponsor",
    logo: "/placeholder-logo.svg",
  },
  {
    id: "coca-cola",
    name: "Coca-Cola",
    description: "Official Sponsor",
    logo: "/placeholder-logo.svg",
  },
  {
    id: "visa",
    name: "Visa",
    description: "Official Payment Services",
    logo: "/placeholder-logo.svg",
  },
  {
    id: "hyundai",
    name: "Hyundai",
    description: "Official Automotive Partner",
    logo: "/placeholder-logo.svg",
  },
  {
    id: "qatar-airways",
    name: "Qatar Airways",
    description: "Official Airline",
    logo: "/placeholder-logo.svg",
  },
  {
    id: "mcdonalds",
    name: "McDonald's",
    description: "Official Restaurant",
    logo: "/placeholder-logo.svg",
  },
  {
    id: "budweiser",
    name: "Budweiser",
    description: "Official Beer",
    logo: "/placeholder-logo.svg",
  },
  {
    id: "vivo",
    name: "Vivo",
    description: "Official Smartphone",
    logo: "/placeholder-logo.svg",
  },
]

export function PartnersGrid() {
  return (
    <section className="py-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            🏆 Official Partners & Sponsors
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our partners who make this great celebration of football possible
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {partners.map((partner) => {
            const content = (
              <Card className="group relative flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-muted/50 p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 border-2 border-transparent hover:border-primary/20">
                <div className="relative w-full h-24 sm:h-32 mb-4 flex items-center justify-center">
                  <Image
                    src={partner.logo}
                    alt={`Logo ${partner.name} - ${partner.description}`}
                    fill
                    className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300 group-hover:scale-110"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="text-center mt-auto">
                  <h3 className="text-sm font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{partner.description}</p>
                </div>
              </Card>
            )

            if (partner.href) {
              return (
                <a
                  key={partner.id}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
                >
                  {content}
                </a>
              )
            }

            return <div key={partner.id}>{content}</div>
          })}
        </div>
      </div>
    </section>
  )
}

