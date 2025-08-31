"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Clock, Ticket, Star, Users, Trophy, Filter } from "lucide-react"

const tournaments = [
  {
    id: 1,
    name: "World Championship Finals",
    date: "September 15-20, 2025",
    location: "Arena Central",
    image: "/championship-finals-announcement.png",
    sessions: [
      {
        id: 1,
        name: "Opening Ceremony",
        date: "Sept 15, 2025",
        time: "7:00 PM",
        price: 45,
        available: true,
        round: "Opening",
        seats: 150,
      },
      {
        id: 2,
        name: "Quarter Final A",
        date: "Sept 16, 2025",
        time: "2:00 PM",
        price: 65,
        available: true,
        round: "Quarter Final",
        seats: 89,
      },
      {
        id: 3,
        name: "Quarter Final B",
        date: "Sept 16, 2025",
        time: "6:00 PM",
        price: 65,
        available: true,
        round: "Quarter Final",
        seats: 124,
      },
      {
        id: 4,
        name: "Quarter Final C",
        date: "Sept 17, 2025",
        time: "2:00 PM",
        price: 65,
        available: true,
        round: "Quarter Final",
        seats: 67,
      },
      {
        id: 5,
        name: "Quarter Final D",
        date: "Sept 17, 2025",
        time: "6:00 PM",
        price: 65,
        available: true,
        round: "Quarter Final",
        seats: 98,
      },
      {
        id: 6,
        name: "Semi Final 1",
        date: "Sept 18, 2025",
        time: "4:00 PM",
        price: 85,
        available: true,
        round: "Semi Final",
        seats: 45,
      },
      {
        id: 7,
        name: "Semi Final 2",
        date: "Sept 18, 2025",
        time: "8:00 PM",
        price: 85,
        available: true,
        round: "Semi Final",
        seats: 32,
      },
      {
        id: 8,
        name: "Grand Finals",
        date: "Sept 20, 2025",
        time: "6:00 PM",
        price: 120,
        available: false,
        round: "Final",
        seats: 0,
      },
    ],
  },
  {
    id: 2,
    name: "Spring Invitational",
    date: "October 2-5, 2025",
    location: "Stadium Prime",
    image: "/esports-viewership-statistics.png",
    sessions: [
      {
        id: 9,
        name: "Group Stage Day 1",
        date: "Oct 2, 2025",
        time: "1:00 PM",
        price: 35,
        available: true,
        round: "Group Stage",
        seats: 200,
      },
      {
        id: 10,
        name: "Group Stage Day 2",
        date: "Oct 3, 2025",
        time: "1:00 PM",
        price: 35,
        available: true,
        round: "Group Stage",
        seats: 180,
      },
      {
        id: 11,
        name: "Playoffs Round 1",
        date: "Oct 4, 2025",
        time: "3:00 PM",
        price: 55,
        available: true,
        round: "Playoffs",
        seats: 95,
      },
      {
        id: 12,
        name: "Playoffs Round 2",
        date: "Oct 4, 2025",
        time: "7:00 PM",
        price: 55,
        available: true,
        round: "Playoffs",
        seats: 78,
      },
      {
        id: 13,
        name: "Finals",
        date: "Oct 5, 2025",
        time: "5:00 PM",
        price: 75,
        available: true,
        round: "Final",
        seats: 42,
      },
    ],
  },
  {
    id: 3,
    name: "Elite Championship",
    date: "November 10-12, 2025",
    location: "Grand Arena",
    image: "/valorant-esports-arena.png",
    sessions: [
      {
        id: 14,
        name: "Round of 16 - Session A",
        date: "Nov 10, 2025",
        time: "12:00 PM",
        price: 40,
        available: true,
        round: "Round of 16",
        seats: 156,
      },
      {
        id: 15,
        name: "Round of 16 - Session B",
        date: "Nov 10, 2025",
        time: "4:00 PM",
        price: 40,
        available: true,
        round: "Round of 16",
        seats: 134,
      },
      {
        id: 16,
        name: "Quarter Finals",
        date: "Nov 11, 2025",
        time: "2:00 PM",
        price: 60,
        available: true,
        round: "Quarter Final",
        seats: 87,
      },
      {
        id: 17,
        name: "Semi Finals & Finals",
        date: "Nov 12, 2025",
        time: "3:00 PM",
        price: 90,
        available: true,
        round: "Semi Final",
        seats: 23,
      },
    ],
  },
]

export default function TicketsPage() {
  const [selectedTournament, setSelectedTournament] = useState(tournaments[0])
  const [filterRound, setFilterRound] = useState("all")

  const filteredSessions = selectedTournament.sessions.filter(
    (session) => filterRound === "all" || session.round === filterRound,
  )

  const uniqueRounds = [...new Set(selectedTournament.sessions.map((session) => session.round))]

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Tournament Tickets</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Secure your seats for the most exciting tournaments of the year. Experience the thrill live!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tournament Selection */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-serif font-semibold mb-4">Select Tournament</h2>
            <div className="space-y-4">
              {tournaments.map((tournament) => (
                <Card
                  key={tournament.id}
                  className={`cursor-pointer transition-all ${
                    selectedTournament.id === tournament.id ? "ring-2 ring-accent border-accent" : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedTournament(tournament)}
                >
                  <div className="relative">
                    <img
                      src={tournament.image || "/placeholder.svg"}
                      alt={tournament.name}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                    {selectedTournament.id === tournament.id && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-accent">Selected</Badge>
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{tournament.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {tournament.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {tournament.location}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sessions & Booking */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-2">{selectedTournament.name}</h2>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {selectedTournament.date}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {selectedTournament.location}
                </div>
              </div>
            </div>

            <Tabs defaultValue="sessions" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="sessions">Sessions & Dates</TabsTrigger>
                <TabsTrigger value="packages">Packages</TabsTrigger>
                <TabsTrigger value="info">Venue Info</TabsTrigger>
              </TabsList>

              <TabsContent value="sessions" className="space-y-4 mt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Filter by Round:</span>
                  </div>
                  <Select value={filterRound} onValueChange={setFilterRound}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Rounds</SelectItem>
                      {uniqueRounds.map((round) => (
                        <SelectItem key={round} value={round}>
                          {round}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  {filteredSessions.map((session) => (
                    <Card key={session.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-foreground">{session.name}</h3>
                              <Badge variant="outline">{session.round}</Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {session.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {session.time}
                              </div>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <Badge variant={session.available ? "default" : "secondary"}>
                                {session.available ? "Available" : "Sold Out"}
                              </Badge>
                              {session.available && (
                                <div className="flex items-center gap-1 text-muted-foreground">
                                  <Users className="h-4 w-4" />
                                  <span>{session.seats} seats left</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-foreground mb-2">${session.price}</div>
                            <Button
                              disabled={!session.available}
                              className={session.available ? "bg-accent hover:bg-accent/90" : ""}
                            >
                              <Ticket className="h-4 w-4 mr-2" />
                              {session.available ? "Buy Tickets" : "Sold Out"}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-accent" />
                      Quick Reference - Sessions & Dates
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-3">Session</th>
                            <th className="text-left p-3">Round</th>
                            <th className="text-left p-3">Date</th>
                            <th className="text-left p-3">Time</th>
                            <th className="text-left p-3">Price</th>
                            <th className="text-left p-3">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedTournament.sessions.slice(0, 5).map((session) => (
                            <tr key={session.id} className="border-b hover:bg-muted/50">
                              <td className="p-3 font-medium">{session.name}</td>
                              <td className="p-3">
                                <Badge variant="outline" className="text-xs">
                                  {session.round}
                                </Badge>
                              </td>
                              <td className="p-3">{session.date}</td>
                              <td className="p-3">{session.time}</td>
                              <td className="p-3 font-bold text-accent">${session.price}</td>
                              <td className="p-3">
                                <Badge variant={session.available ? "default" : "secondary"} className="text-xs">
                                  {session.available ? "Available" : "Sold Out"}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="packages" className="space-y-4 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-accent" />
                      VIP Experience Package
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <ul className="space-y-2 text-sm">
                        <li>• Premium seating for all sessions</li>
                        <li>• Meet & greet with players</li>
                        <li>• Exclusive merchandise</li>
                        <li>• Complimentary refreshments</li>
                        <li>• Priority entry</li>
                        <li>• VIP parking pass</li>
                        <li>• Digital photo package</li>
                      </ul>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-2xl font-bold">$299</span>
                        <Button className="bg-accent hover:bg-accent/90">
                          <Ticket className="h-4 w-4 mr-2" />
                          Buy VIP Package
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Weekend Pass</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <ul className="space-y-2 text-sm">
                        <li>• Access to all weekend sessions</li>
                        <li>• Tournament merchandise discount (15%)</li>
                        <li>• Digital program guide</li>
                        <li>• Priority queue for concessions</li>
                      </ul>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-2xl font-bold">$149</span>
                        <Button variant="outline">
                          <Ticket className="h-4 w-4 mr-2" />
                          Buy Weekend Pass
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Student Discount Package</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <ul className="space-y-2 text-sm">
                        <li>• 25% off regular ticket prices</li>
                        <li>• Valid student ID required</li>
                        <li>• Access to student networking area</li>
                        <li>• Career fair entry included</li>
                      </ul>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-2xl font-bold">$89</span>
                        <Button variant="outline">
                          <Ticket className="h-4 w-4 mr-2" />
                          Buy Student Pass
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Group Booking (5+ people)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <ul className="space-y-2 text-sm">
                        <li>• 20% discount for groups of 5 or more</li>
                        <li>• Reserved group seating area</li>
                        <li>• Group photo opportunity</li>
                        <li>• Dedicated group coordinator</li>
                      </ul>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-2xl font-bold">From $52/person</span>
                        <Button variant="outline">
                          <Users className="h-4 w-4 mr-2" />
                          Contact for Group Booking
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="info" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Venue Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Location</h4>
                      <p className="text-sm text-muted-foreground">
                        {selectedTournament.location}
                        <br />
                        123 Tournament Drive
                        <br />
                        Gaming City, GC 12345
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Parking</h4>
                      <p className="text-sm text-muted-foreground">
                        Free parking available on-site with over 500 spaces. Premium parking spots available for VIP
                        ticket holders. Valet parking service available for an additional $15.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Accessibility</h4>
                      <p className="text-sm text-muted-foreground">
                        The venue is fully accessible with wheelchair access, accessible restrooms, reserved seating
                        areas, and assistive listening devices available upon request.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Food & Beverages</h4>
                      <p className="text-sm text-muted-foreground">
                        Multiple food courts and beverage stations available throughout the venue. Options include fast
                        food, healthy choices, and local specialties. VIP areas have premium dining options.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Security & Bag Policy</h4>
                      <p className="text-sm text-muted-foreground">
                        Small bags and backpacks are permitted. All bags subject to search. Prohibited items include
                        outside food/drinks, professional cameras, and recording equipment.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Public Transportation</h4>
                      <p className="text-sm text-muted-foreground">
                        Accessible via Metro Line 3 (Tournament Station) and multiple bus routes. Free shuttle service
                        from downtown hotels available for VIP ticket holders.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
