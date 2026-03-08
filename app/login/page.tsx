import type { Metadata } from "next"
import Link from "next/link"
import { LoginForm } from "@/components/auth/login-form"
import { CANLogo } from "@/components/ui/can-logo"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Login | World Cup 2026 Hub",
  description: "Connect to your World Cup 2026 Hub account",
}

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left side - Form */}
      <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24 bg-background">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8">
            <Link href="/">
              <CANLogo theme="light" variant="full" />
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-bebas)" }}>
              LOGIN
            </h1>
            <p className="mt-2 text-muted-foreground">Access your personal World Cup 2026 space</p>
          </div>

          <LoginForm />

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Image/Branding */}
      <div className="hidden lg:flex relative bg-primary world-cup-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/90" />
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-center">
          <CANLogo variant="icon" theme="dark" className="w-64 h-auto mb-8 drop-shadow-2xl" />
          <h2 className="text-4xl font-bold text-primary-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            FIFA WORLD CUP 2026
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-md">
            The biggest football celebration in the world. Join us for a historic event in USA, Canada, and Mexico.
          </p>
          <div className="mt-12 flex gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent" style={{ fontFamily: "var(--font-bebas)" }}>
                24
              </div>
              <div className="text-sm text-primary-foreground/60">Teams</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent" style={{ fontFamily: "var(--font-bebas)" }}>
                104
              </div>
              <div className="text-sm text-primary-foreground/60">Matches</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent" style={{ fontFamily: "var(--font-bebas)" }}>
                16
              </div>
              <div className="text-sm text-primary-foreground/60">Cities</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
