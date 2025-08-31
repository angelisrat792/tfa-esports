import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trophy, Users, Calendar, Gamepad2 } from "lucide-react"

export default function GamesPage() {
  const games = [
    {
      id: 1,
      name: "Football",
      description: "The world's most popular sport with thrilling tournaments",
      image: "/vibrant-football-stadium.png",
      tournaments: ["World Cup", "Premier League", "Champions League"],
      activePlayers: "2.5M",
      upcomingMatches: 12,
      category: "Sports",
    },
    {
      id: 2,
      name: "Cricket",
      description: "Strategic gameplay with exciting T20 and ODI formats",
      image: "/cricket-stadium.png",
      tournaments: ["World Cup", "T20 League", "Test Championship"],
      activePlayers: "1.8M",
      upcomingMatches: 8,
      category: "Sports",
    },
    {
      id: 3,
      name: "Basketball",
      description: "Fast-paced action with professional leagues worldwide",
      image: "/outdoor-basketball-court.png",
      tournaments: ["NBA Championship", "EuroLeague", "FIBA World Cup"],
      activePlayers: "1.2M",
      upcomingMatches: 15,
      category: "Sports",
    },
    {
      id: 4,
      name: "Valorant",
      description: "Tactical FPS with competitive esports scene",
      image: "/valorant-esports-arena.png",
      tournaments: ["Valorant Cup", "Champions Tour", "Masters"],
      activePlayers: "850K",
      upcomingMatches: 6,
      category: "Esports",
    },
    {
      id: 5,
      name: "League of Legends",
      description: "MOBA with the biggest esports tournaments",
      image: "/league-of-legends-championship.png",
      tournaments: ["LoL Championship", "World Championship", "MSI"],
      activePlayers: "1.5M",
      upcomingMatches: 10,
      category: "Esports",
    },
    {
      id: 6,
      name: "CS2",
      description: "Counter-Strike 2 with intense competitive matches",
      image: "/counter-strike-tournament.png",
      tournaments: ["Major Championships", "ESL Pro League", "BLAST Premier"],
      activePlayers: "650K",
      upcomingMatches: 4,
      category: "Esports",
    },
  ]

  const categories = ["All", "Sports", "Esports"]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Games</h1>
          <p className="text-muted-foreground">Explore different games and their tournaments</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <Button key={category} variant={category === "All" ? "default" : "outline"} size="sm">
              {category}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Card key={game.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative">
                <img src={game.image || "/placeholder.svg"} alt={game.name} className="w-full h-full object-cover" />
                <Badge className="absolute top-2 right-2" variant="secondary">
                  {game.category}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Gamepad2 className="h-5 w-5 text-accent" />
                  <span>{game.name}</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">{game.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{game.activePlayers} players</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{game.upcomingMatches} matches</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Active Tournaments:</h4>
                    <div className="flex flex-wrap gap-1">
                      {game.tournaments.map((tournament, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tournament}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button className="flex-1" size="sm">
                      View Tournaments
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trophy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Don't see your game?</h2>
          <p className="text-muted-foreground mb-6">
            We're constantly adding new games and tournaments. Request your favorite game to be featured.
          </p>
          <Button>Request New Game</Button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
