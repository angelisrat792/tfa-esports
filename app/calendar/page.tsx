import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarIcon, Clock, MapPin, Bell } from "lucide-react"

export default function CalendarPage() {
  const events = [
    {
      id: 1,
      title: "Quarter Final: Team Alpha vs Team Beta",
      date: "Sept 10, 2025",
      time: "2:00 PM",
      type: "Match",
      venue: "Arena Stadium",
      status: "upcoming",
    },
    {
      id: 2,
      title: "Ticket Sales Open - Semi Finals",
      date: "Sept 12, 2025",
      time: "9:00 AM",
      type: "Ticket Deadline",
      venue: "Online",
      status: "upcoming",
    },
    {
      id: 3,
      title: "Semi Final: Storm Warriors vs Lightning Bolts",
      date: "Sept 15, 2025",
      time: "6:00 PM",
      type: "Match",
      venue: "Championship Arena",
      status: "upcoming",
    },
    {
      id: 4,
      title: "Player Meet & Greet",
      date: "Sept 18, 2025",
      time: "3:00 PM",
      type: "Event",
      venue: "Fan Zone",
      status: "upcoming",
    },
    {
      id: 5,
      title: "Championship Final",
      date: "Sept 20, 2025",
      time: "7:30 PM",
      type: "Match",
      venue: "Grand Stadium",
      status: "upcoming",
    },
  ]

  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1)
  const eventDays = [10, 12, 15, 18, 20]

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "Match":
        return "bg-accent text-accent-foreground"
      case "Ticket Deadline":
        return "bg-destructive text-destructive-foreground"
      case "Event":
        return "bg-secondary text-secondary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Calendar</h1>
          <p className="text-muted-foreground">Stay on top of all tournament events and important dates</p>
        </div>

        <Tabs defaultValue="calendar" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5" />
                  <span>September 2025</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="p-2 text-center font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {calendarDays.map((day) => (
                    <div
                      key={day}
                      className={`
                        p-3 text-center border rounded-lg cursor-pointer hover:bg-muted transition-colors
                        ${eventDays.includes(day) ? "bg-accent/10 border-accent" : "border-border"}
                      `}
                    >
                      <div className="font-medium">{day}</div>
                      {eventDays.includes(day) && <div className="w-2 h-2 bg-accent rounded-full mx-auto mt-1" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming This Week</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {events.slice(0, 3).map((event) => (
                      <div key={event.id} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{event.title}</h4>
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                            <Clock className="h-3 w-3" />
                            <span>
                              {event.date} at {event.time}
                            </span>
                          </div>
                        </div>
                        <Badge size="sm" className={getEventTypeColor(event.type)}>
                          {event.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Event Legend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-accent rounded" />
                      <span className="text-sm">Tournament Matches</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-destructive rounded" />
                      <span className="text-sm">Ticket Deadlines</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-secondary rounded" />
                      <span className="text-sm">Special Events</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            {events.map((event) => (
              <Card key={event.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold">{event.title}</h3>
                        <Badge className={getEventTypeColor(event.type)}>{event.type}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <CalendarIcon className="h-4 w-4" />
                          <span>{event.date}</span>
                          <Clock className="h-4 w-4 ml-2" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{event.venue}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Bell className="h-4 w-4 mr-1" />
                        Remind Me
                      </Button>
                      {event.type === "Match" && <Button size="sm">View Details</Button>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">Want to sync with your calendar?</p>
              <Button>Export Calendar</Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
