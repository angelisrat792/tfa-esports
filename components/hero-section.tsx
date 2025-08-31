"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Calendar, Trophy, Users } from "lucide-react"

const featuredTournaments = [
  {
    id: 1,
    title: "World Championship Finals",
    subtitle: "The ultimate showdown begins",
    date: "March 15-20, 2024",
    location: "Arena Central",
    image: "/esports-tournament-arena-with-purple-lighting.png",
    status: "Live",
  },
  {
    id: 2,
    title: "Spring Invitational",
    subtitle: "Top teams compete for glory",
    date: "April 2-5, 2024",
    location: "Stadium Prime",
    image: "/modern-sports-stadium-with-tournament-setup.png",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Regional Qualifiers",
    subtitle: "Path to the championship",
    date: "March 25-28, 2024",
    location: "Convention Center",
    image: "/gaming-tournament-setup-with-multiple-screens.png",
    status: "Registration Open",
  },
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredTournaments.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const currentTournament = featuredTournaments[currentSlide]

  return (
    <section className="relative h-[600px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${currentTournament.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-4">
            {currentTournament.status}
          </Badge>

          <h1 className="text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4 text-balance">
            {currentTournament.title}
          </h1>

          <p className="text-xl text-muted-foreground mb-6 text-pretty">{currentTournament.subtitle}</p>

          <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {currentTournament.date}
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              {currentTournament.location}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90">
              <Play className="h-4 w-4 mr-2" />
              Watch Live
            </Button>
            <Button variant="outline" size="lg">
              <Users className="h-4 w-4 mr-2" />
              View Brackets
            </Button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {featuredTournaments.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-accent" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  )
}
