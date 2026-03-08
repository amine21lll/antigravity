import { cn } from "@/lib/utils"

interface CANLogoProps {
  className?: string
  variant?: "full" | "icon" | "text"
  theme?: "light" | "dark"
}

export function CANLogo({ className, variant = "full", theme = "dark" }: CANLogoProps) {
  const primaryColor = theme === "dark" ? "#FFFFFF" : "#0A3161" // World Cup Blue
  const secondaryColor = "#B31942" // World Cup Red
  const accentColor = "#FFFFFF"

  if (variant === "icon") {
    return (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={cn("h-10 w-10", className)}>
        {/* Globe shape */}
        <circle cx="30" cy="30" r="20" fill="none" stroke={primaryColor} strokeWidth="4" />
        <path d="M30 10 A10 20 0 0 0 30 50 A10 20 0 0 0 30 10 M10 30 H50" stroke={primaryColor} strokeWidth="2" />
        <circle cx="30" cy="30" r="3" fill={secondaryColor} />
      </svg>
    )
  }

  if (variant === "text") {
    return (
      <div className={cn("flex flex-col", className)}>
        <span
          className="text-2xl font-bold tracking-tight leading-none"
          style={{ color: primaryColor, fontFamily: "var(--font-bebas)" }}
        >
          WORLD CUP 2026
        </span>
        <span className="text-xs tracking-widest uppercase" style={{ color: secondaryColor }}>
          USA • Canada • Mexico
        </span>
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-12">
        {/* Globe shape */}
        <circle cx="30" cy="30" r="20" fill="none" stroke={primaryColor} strokeWidth="4" />
        <path d="M30 10 A10 20 0 0 0 30 50 A10 20 0 0 0 30 10 M10 30 H50" stroke={primaryColor} strokeWidth="2" />
        <circle cx="30" cy="30" r="3" fill={secondaryColor} />
      </svg>
      <div className="flex flex-col">
        <span
          className="text-2xl font-bold tracking-tight leading-none"
          style={{ color: primaryColor, fontFamily: "var(--font-bebas)" }}
        >
          FIFA WORLD CUP 2026
        </span>
        <span className="text-xs tracking-widest uppercase" style={{ color: secondaryColor }}>
          North America Hub
        </span>
      </div>
    </div>
  )
}
