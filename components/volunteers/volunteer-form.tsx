"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, CheckCircle } from "lucide-react"
import { useVolunteers } from "@/hooks/use-volunteers"

const cities = [
  { value: "New York", label: "New York" },
  { value: "Los Angeles", label: "Los Angeles" },
  { value: "Mexico City", label: "Mexico City" },
  { value: "Toronto", label: "Toronto" },
  { value: "Miami", label: "Miami" },
  { value: "Dallas", label: "Dallas" },
]

const missions = [
  { value: "Hospitality", label: "Hospitality" },
  { value: "Security", label: "Security" },
  { value: "Transport", label: "Transport" },
  { value: "Media", label: "Media" },
  { value: "Medical", label: "Medical" },
  { value: "Logistics", label: "Logistics" },
]

const availabilityOptions = [
  { value: "Full-time", label: "Full-time" },
  { value: "Part-time", label: "Part-time" },
  { value: "Weekend", label: "Weekend" },
]

// Validation email
function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Basic international phone validation
function validatePhone(phone: string): boolean {
  const phoneRegex = /^\+?[0-9]{10,15}$/
  const cleaned = phone.replace(/[\s-]/g, "")
  return phoneRegex.test(cleaned)
}

function formatPhone(phone: string): string {
  return phone.replace(/[\s-]/g, "")
}

export function VolunteerForm() {
  const { add } = useVolunteers()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // États du formulaire
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const [nationality, setNationality] = useState("")
  const [city, setCity] = useState("")
  const [mission, setMission] = useState("")
  const [availability, setAvailability] = useState("")
  const [message, setMessage] = useState("")

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!firstName.trim()) newErrors.firstName = "First name is required"
    if (!lastName.trim()) newErrors.lastName = "Last name is required"

    if (!email.trim()) {
      newErrors.email = "Email is required"
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else {
      const formattedPhone = formatPhone(phone)
      if (!validatePhone(formattedPhone)) {
        newErrors.phone = "Please enter a valid phone number"
      }
    }

    if (!birthDate) newErrors.birthDate = "Birth date is required"
    if (!nationality.trim()) newErrors.nationality = "Nationality is required"
    if (!city) newErrors.city = "City is required"
    if (!mission) newErrors.mission = "Mission is required"
    if (!availability) newErrors.availability = "Availability is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Formater le téléphone
      const formattedPhone = formatPhone(phone)

      // Ajouter le bénévole
      add({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: formattedPhone,
        birthDate,
        nationality: nationality.trim(),
        city,
        mission,
        availability,
        message: message.trim() || undefined,
      })

      // Simuler un délai pour l'UX
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setIsSubmitted(true)
    } catch (error) {
      console.error("Error adding volunteer:", error)
      setErrors({ submit: "An error occurred. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="apply" className="py-16 bg-background">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <Card className="text-center py-12 border-2 border-secondary/20">
            <CardContent>
              <div className="mx-auto w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 animate-in fade-in zoom-in duration-300">
                <CheckCircle className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
                ✅ Your application has been sent successfully
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Thank you for your application. Our team will review it and contact you soon.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="apply" className="py-16 bg-background">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-bebas)" }}>
            APPLY NOW
          </h2>
          <p className="text-muted-foreground">Fill out the form below to join our team</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Application Form</CardTitle>
            <CardDescription>All fields with * are required</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">
                    First Name * <span className="text-destructive">{errors.firstName && `(${errors.firstName})`}</span>
                  </Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value)
                      if (errors.firstName) setErrors({ ...errors, firstName: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={errors.firstName ? "border-destructive" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">
                    Last Name * <span className="text-destructive">{errors.lastName && `(${errors.lastName})`}</span>
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value)
                      if (errors.lastName) setErrors({ ...errors, lastName: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={errors.lastName ? "border-destructive" : ""}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">
                  Email * <span className="text-destructive">{errors.email && `(${errors.email})`}</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors({ ...errors, email: "" })
                  }}
                  required
                  disabled={isSubmitting}
                  className={errors.email ? "border-destructive" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone * <span className="text-destructive">{errors.phone && `(${errors.phone})`}</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1234567890"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value)
                    if (errors.phone) setErrors({ ...errors, phone: "" })
                  }}
                  required
                  disabled={isSubmitting}
                  className={errors.phone ? "border-destructive" : ""}
                />
                <p className="text-xs text-muted-foreground">Format: International format preferred</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="birthDate">
                    Birth Date *{" "}
                    <span className="text-destructive">{errors.birthDate && `(${errors.birthDate})`}</span>
                  </Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => {
                      setBirthDate(e.target.value)
                      if (errors.birthDate) setErrors({ ...errors, birthDate: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={errors.birthDate ? "border-destructive" : ""}
                    max={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nationality">
                    Nationality *{" "}
                    <span className="text-destructive">{errors.nationality && `(${errors.nationality})`}</span>
                  </Label>
                  <Input
                    id="nationality"
                    placeholder="American"
                    value={nationality}
                    onChange={(e) => {
                      setNationality(e.target.value)
                      if (errors.nationality) setErrors({ ...errors, nationality: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={errors.nationality ? "border-destructive" : ""}
                  />
                </div>
              </div>

              {/* Preferences */}
              <div className="space-y-2">
                <Label htmlFor="city">
                  City * <span className="text-destructive">{errors.city && `(${errors.city})`}</span>
                </Label>
                <Select value={city} onValueChange={setCity} required disabled={isSubmitting}>
                  <SelectTrigger className={errors.city ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select a city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((cityOption) => (
                      <SelectItem key={cityOption.value} value={cityOption.value}>
                        {cityOption.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mission">
                  Desired Mission *{" "}
                  <span className="text-destructive">{errors.mission && `(${errors.mission})`}</span>
                </Label>
                <Select value={mission} onValueChange={setMission} required disabled={isSubmitting}>
                  <SelectTrigger className={errors.mission ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select a mission" />
                  </SelectTrigger>
                  <SelectContent>
                    {missions.map((missionOption) => (
                      <SelectItem key={missionOption.value} value={missionOption.value}>
                        {missionOption.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="availability">
                  Availability *{" "}
                  <span className="text-destructive">{errors.availability && `(${errors.availability})`}</span>
                </Label>
                <Select value={availability} onValueChange={setAvailability} required disabled={isSubmitting}>
                  <SelectTrigger className={errors.availability ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select your availability" />
                  </SelectTrigger>
                  <SelectContent>
                    {availabilityOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Message optionnel */}
              <div className="space-y-2">
                <Label htmlFor="message">Message (optional)</Label>
                <Textarea
                  id="message"
                  placeholder="Add a message or additional info..."
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              {errors.submit && (
                <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm">{errors.submit}</div>
              )}

              <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
