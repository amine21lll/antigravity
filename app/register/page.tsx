import type { Metadata } from "next"
import Link from "next/link"
import { RegisterForm } from "@/components/auth/register-form"
import { CANLogo } from "@/components/ui/can-logo"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Register | World Cup 2026 Hub",
  description: "Create your World Cup 2026 Hub account",
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left side - Image/Branding */}
      <div className="hidden lg:flex relative bg-secondary world-cup-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90" />
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-center">
          <CANLogo variant="icon" theme="dark" className="w-48 h-auto mb-8 drop-shadow-2xl" />
          <h2 className="text-4xl font-bold text-secondary-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            WELCOME TO NORTH AMERICA
          </h2>
          <p className="text-secondary-foreground/80 text-lg max-w-md">
            Host continent of the 2026 FIFA World Cup. Create your account to live the experience.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24 bg-background">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8">
            <Link href="/">
              <CANLogo theme="light" variant="full" />
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-bebas)" }}>
              CREATE AN ACCOUNT
            </h1>
            <p className="mt-2 text-muted-foreground">Join the World Cup 2026 community</p>
          </div>

          <RegisterForm />

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
