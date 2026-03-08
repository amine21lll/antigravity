"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, Ticket } from "lucide-react"
import { CountdownCAN2025 } from "@/components/countdown/countdown-can2025"
import { CANLogo } from "@/components/ui/can-logo"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Background pattern */}
      <div className="absolute inset-0 world-cup-pattern opacity-30" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary to-primary" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-1.5 text-sm text-secondary mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              11 June - 19 July 2026
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight text-balance">
              FIFA WORLD CUP
              <br />
              <span className="text-secondary">2026</span>
              <br />
              <span className="text-3xl text-primary-foreground/90">USA • CANADA • MEXICO</span>
            </h1>

            <p className="mt-6 text-lg text-primary-foreground/80 max-w-xl leading-relaxed">
              Welcome to the official World Cup 2026 platform. Follow matches, reserve tickets, and join our volunteer team.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground gap-2">
                <Link href="/tickets">
                  <Ticket className="h-5 w-5" />
                  Get Tickets
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2 bg-transparent"
              >
                <Link href="/matches">
                  <Calendar className="h-5 w-5" />
                  View Schedule
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-accent">48</div>
                <div className="text-sm text-primary-foreground/60">Teams</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-accent">104</div>
                <div className="text-sm text-primary-foreground/60">Matches</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-accent">16</div>
                <div className="text-sm text-primary-foreground/60">Host Cities</div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-full blur-3xl" />
              <CANLogo variant="icon" theme="dark" className="relative w-full max-w-md lg:max-w-lg drop-shadow-2xl h-64 w-64 md:h-96 md:w-96" />
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <CountdownCAN2025 />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary-foreground/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
